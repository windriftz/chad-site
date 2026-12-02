wd.notFound = (function () {
    document.querySelector("#requested-link").setAttribute("href", window.location.href);
    return {}
})();