wd.about = (function () {
    const backLink = document.querySelector("#back-link");
    const backLinkText = document.querySelector("#back-link-text");
    if (!(backLink && backLinkText)) {
        return;
    }
    const params = new URLSearchParams(window.location.search);
    const backToPath = params.get('back');
    if (!backToPath) {
        return;
    }
    backLink.setAttribute("href", backToPath);
    backLinkText.setHTMLUnsafe("back to previous page");


    return {}
})();