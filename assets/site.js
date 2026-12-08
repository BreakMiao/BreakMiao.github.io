(function () {
  "use strict";

  var languages = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || "en"];
  var selected = String(languages[0] || "en").toLowerCase();
  var target = "en";

  if (selected.indexOf("zh") === 0) {
    target = /(?:hant|tw|hk|mo)/.test(selected) ? "zh-Hant" : "zh-Hans";
  }

  window.location.replace("./" + target + "/");
}());
