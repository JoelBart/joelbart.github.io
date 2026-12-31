if (window.location.protocol === "file:") {
  for (const link of document.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href");
    if (/^(?![a-z]+:|\/\/)[^?#]+\/(?:#.*)?$/i.test(href)) {
      link.setAttribute("href", href.replace(/\/(?=#|$)/, "/index.html"));
    }
  }
}
