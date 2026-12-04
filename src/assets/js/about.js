wd.about = (function () {
    let isShowingMinecraftMsgBox = false;

    function updateBackLink() {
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
    }

    function showMinecraftMsgBox() {
        if(isShowingMinecraftMsgBox) {
            return;
        }
        wd.common.spawnMsgBox("This Is Awesome", "YESS! Maybe I should host Minecraft server again.", function () {
            isShowingMinecraftMsgBox = false;
        });
        isShowingMinecraftMsgBox = true;
    }

    updateBackLink();

    return {
        showMinecraftMsgBox,
    }
})();