window.wd = {};

wd.common = (function () {
    const updateDarkModeCallbacks = [];
    const msgBoxMap = new Map();

    function getSavedDarkMode() {
        const value = window.localStorage.getItem("darkMode");
        if (value === "true") {
            return true;
        }
        if (value === "false") {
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

    function getRandomHex(length) {
        const randBytes = new Uint8Array(Math.ceil(length / 2));
        crypto.getRandomValues(randBytes);
        const randHex = Array.from(randBytes, (byte) => byte.toString(16).padStart(2, '0')).join('').slice(0, length);
        return randHex;
    }

    // TODO: supports more gimmick: severity, buttons
    function spawnMsgBox(title, text, onClose) {
        const popups = document.querySelector("#popups");
        if (!popups) {
            return;
        }
        const id = getRandomHex(10);
        const holderId = `msgbox-holder-${id}`;
        const closeBtnClass = `msgbox-close-btn-${id}`;
        const titleBarBtnClass = `msgbox-title-bar-btn-${id}`
        const tpl = document.createElement("template");
        tpl.innerHTML = `
<div id="${holderId}" class="msgbox-holder">
    <div class="msgbox window">
        <div class="title-bar">
            <div class="title-bar-text">${title}</div>
            <div class="title-bar-controls">
                <button class="${closeBtnClass} ${titleBarBtnClass}" aria-label="Close"></button>
            </div>
        </div>
        <div class="window-body">
            <div class="content">
                <div class="icon">
                    <img src="/assets/img/stolen/win-msg-info.png">
                </div>
                <div class="text">${text}</div>
            </div>
            <div class="buttons">
                <button class="${closeBtnClass}">OK</button>
            </div>
        </div>
    </div>
</div>`
        const el = tpl.content.cloneNode(true);
        const holder = el.querySelector(".msgbox-holder");
        const msgBox = el.querySelector(".msgbox");
        const titleBar = el.querySelector(".title-bar");
        const titleBarBtns = el.querySelectorAll(`.${titleBarBtnClass}`);
        const closeBtns = el.querySelectorAll(`.${closeBtnClass}`);

        // msgbox closure dragging state
        let offsetX = 0;
        let offsetY = 0;
        let isDown = false;

        const onPointerMove = function (e) {
            if (isDown) {
                msgBox.style.left = `${e.clientX + offsetX}px`;
                msgBox.style.top = `${e.clientY + offsetY}px`;
                msgBox.style.width = "max-content"; // prevent msgbox to squeeze at the bottom right
            }
        }
        const onPointerUp = function (e) {
            isDown = false;
            removeEventListener("pointermove", onPointerMove);
            removeEventListener("pointerup", onPointerUp);
        }
        titleBar.addEventListener("pointerdown", function (e) {
            e.preventDefault(); // prevent dragging underneath text behavior
            const rect = msgBox.getBoundingClientRect();
            offsetX = rect.left - e.clientX;
            offsetY = rect.top - e.clientY;
            isDown = true;
            addEventListener("pointermove", onPointerMove)
            addEventListener("pointerup", onPointerUp);
        });

        for (const btn of closeBtns) {
            btn.addEventListener("click", function () {
                removeEventListener("pointermove", onPointerMove);
                removeEventListener("pointerup", onPointerUp);
                holder.remove();
                onClose?.();
                msgBoxMap.delete(id);
            })
        }
        for (const btn of titleBarBtns) {
            // prevent dragging from touching title buttons
            btn.addEventListener("pointerdown", function (e) { e.stopPropagation(); })
        }
        popups.appendChild(el);
        msgBoxMap.set(id, {onClose})
    }

    function clearPopups() {
        const popups = document.querySelector("#popups");
        if (!popups) {
            return;
        }
        popups.replaceChildren();
        for(const [id, msgBox] of msgBoxMap) {
            msgBox.onClose?.();
        }
        msgBoxMap.clear();
    }

    document.addEventListener("DOMContentLoaded", refreshDarkMode); // invoke again after content load to update switch text
    refreshDarkMode(); // immediately invoke this function to prevent background flicking effect

    document.addEventListener("DOMContentLoaded", updateAboutLinks);

    return {
        toggleDarkMode,
        registerUpdateDarkModeCallback,
        spawnMsgBox,
        clearPopups,
    }
})();

