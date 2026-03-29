/**
 * markmap
 */

(function () {
  const langId = "markmap";

  let num = 0;
  let markmapSvg = [];
  const transformer = new markmap.Transformer();

  function normalizeNode(node) {
    if (!node.children) node.children = [];
    node.children.forEach(normalizeNode);
    return node;
  }

  function renderCode(code) {
    const { root: data } = transformer.transform(code);
    let currentNum = num;
    markmapSvg.push(function () {
      let elem = document.getElementById("markmap-svg-" + currentNum);
      elem.style.width = "100%";
      elem.style.height = "400px";
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        elem.classList.add("markmap-dark");
      }
      const mm = new markmap.Markmap(elem, null);
      if (data) {
        mm.setData(normalizeNode(data));
        mm.fit();
      }
    });
    return `<svg class="markmap" id="markmap-svg-${num++}"></svg>`;
  }

  function hack(hook, vm) {
    hook.beforeEach(function (html) {
      num = 0;
      markmapSvg = [];
      return html;
    });
    hook.doneEach(function () {
      markmapSvg.forEach((fn) => fn());
    });
  }

  function install() {
    docsifyRender.code[langId] = renderCode;
    docsifyPlugins.push(hack);
  }

  install();
})();
