wd.post = (function () {
    wd.common.registerUpdateDarkModeCallback(function (darkMode) {
        const codeDark = document.querySelector("#code-dark");
        const codeLight = document.querySelector("#code-light");
        if (!(codeDark && codeLight)) {
            return;
        }
        codeDark.disabled = !darkMode;
        codeLight.disabled = darkMode;
    })

    return {}
})();
