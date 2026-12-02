window.wd = {};

wd.common = (function () {
    const updateDarkModeCallbacks = [];

    function getSavedDarkMode() {
        const value = window.localStorage.getItem("darkMode");
        if (value == "true") {
            return true;
        }
        if (value == "false") {
            return false;
        }
        // if no local storage saved, use system one
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function updateDarkMode(darkMode) {
        const darkModeSwitchTexts = document.querySelectorAll(".dark-mode-switch-text");
        const docElement = document.documentElement;
        if (darkMode) {
            docElement.classList.add("dark-mode");
            for (const el of darkModeSwitchTexts) {
                el.setHTMLUnsafe("light");
            }
        } else {
            docElement.classList.remove("dark-mode");
            for (const el of darkModeSwitchTexts) {
                el.setHTMLUnsafe("dark");
            }
        }
        for (const cb of updateDarkModeCallbacks) {
            cb(darkMode);
        }
    }

    function registerUpdateDarkModeCallback(callback) {
        updateDarkModeCallbacks.push(callback);
    }

    function toggleDarkMode() {
        const prevDarkMode = getSavedDarkMode();
        const darkMode = !prevDarkMode;
        window.localStorage.setItem("darkMode", darkMode);
        updateDarkMode(darkMode);
    }

    function refreshDarkMode() {
        const darkMode = getSavedDarkMode();
        updateDarkMode(darkMode);
    }

    function updateAboutLinks() {
        // do nothing if it is homepage
        if (window.location.pathname == "/") {
            return;
        }
        const links = document.querySelectorAll(".about-link");
        const encodedBackPath = encodeURIComponent(window.location.pathname + window.location.search);
        for (const link of links) {
            link.setAttribute("href", `/about?back=${encodedBackPath}`);
        }
    }

    document.addEventListener("DOMContentLoaded", refreshDarkMode); // invoke again after content load to update switch text
    refreshDarkMode(); // immediately invoke this function to prevent background flicking effect

    document.addEventListener("DOMContentLoaded", updateAboutLinks);

    return {
        toggleDarkMode,
        registerUpdateDarkModeCallback,
    }
})();

