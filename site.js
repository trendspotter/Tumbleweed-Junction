// Fills the page from versions.js: the newest map on top, all versions on the
// timeline. No cookies, no tracking, no requests to other sites.
(function () {
  "use strict";
  var versions = window.TUMBLEWEED_VERSIONS || [];
  var root = document.documentElement;
  var lang = root.lang === "cs" ? "cs" : "en";
  var base = root.getAttribute("data-base") || "";
  var words = {
    en: { download: "Download the map", version: "version", technique: "New technique", data: "OSM data" },
    cs: { download: "Stáhnout mapu", version: "verze", technique: "Nová technika", data: "Data OSM" },
  }[lang];

  function folder(v) {
    return base + "versions/" + v.version + "/";
  }
  function pdf(v) {
    return folder(v) + "tumbleweed-junction-" + v.version + ".pdf";
  }
  // The OpenStreetMap data of a version (shared from version 0.2 on).
  function data(v) {
    return folder(v) + "tumbleweed-junction-" + v.version + ".osm.pbf";
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  var latest = versions[versions.length - 1];
  if (latest) {
    var hero = document.getElementById("hero-image");
    if (hero) {
      hero.src = folder(latest) + "preview.jpg";
      hero.parentNode.href = pdf(latest);
    }
    var button = document.getElementById("download");
    if (button) {
      button.href = pdf(latest);
      button.textContent = words.download + " · PDF · " + words.version + " " + latest.version;
    }
    var dataLine = document.getElementById("data-download");
    var dataLink = document.getElementById("data-link");
    if (latest.data && dataLine && dataLink) {
      dataLink.href = data(latest);
      dataLink.setAttribute("download", "");
      dataLine.hidden = false;
    }
  }

  var list = document.getElementById("timeline");
  if (!list) return;
  versions
    .slice()
    .reverse()
    .forEach(function (v) {
      var item = el("li", "version");
      var link = el("a", "thumb");
      link.href = pdf(v);
      var img = el("img");
      img.src = folder(v) + "thumb.jpg";
      img.alt = "Tumbleweed Junction " + v.version;
      img.loading = "lazy";
      link.appendChild(img);
      item.appendChild(link);
      var text = el("div", "text");
      text.appendChild(el("h3", null, v.version + " – " + v.title[lang]));
      text.appendChild(el("p", "date", v.date));
      text.appendChild(el("p", "technique", words.technique + ": " + v.technique[lang]));
      text.appendChild(el("p", null, v.note[lang]));
      var get = el("a", "small-button", "PDF " + v.version);
      get.href = pdf(v);
      text.appendChild(get);
      if (v.data) {
        var osm = el("a", "small-button", words.data + " " + v.version);
        osm.href = data(v);
        osm.setAttribute("download", "");
        text.appendChild(document.createTextNode(" "));
        text.appendChild(osm);
      }
      item.appendChild(text);
      list.appendChild(item);
    });
})();
