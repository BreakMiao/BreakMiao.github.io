(function () {
  "use strict";

  var parameters = new URLSearchParams(window.location.search);
  var requested = String(parameters.get("lang") || "").toLowerCase();
  var languages = requested
    ? [requested]
    : (Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"]);
  var selected = String(languages[0] || "en").toLowerCase();
  var target = "en";

  if (selected.indexOf("zh") === 0) {
    target = /(?:hant|tw|hk|mo)/.test(selected) ? "zh-Hant" : "zh-Hans";
  }

  var documentName = document.documentElement.dataset.legalDocument;
  if (documentName !== "privacy" && documentName !== "terms" && documentName !== "support") {
    return;
  }

  window.location.replace("../" + target + "/" + documentName + "/");
}());
