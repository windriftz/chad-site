wd.home = (function () {
    let images = null
    let prevRand = -1;

    async function rollCoverImage(isFirstLoading) {
        const coverImg = document.querySelector("#cover-img");
        const title = document.querySelector("#cover-img-title");
        const readMore = document.querySelector("#cover-img-read-more-link");

        if (!images) {
            const response = await fetch("/assets/data/images.json");
            const json = await response.json();
            images = json;
        }

        if (images.length == 0) {
            readMore.classList.add("hidden");
            return;
        }

        if(!isFirstLoading && coverImg.getAttribute("data-status").includes("loading")) {
          return;
        }

        let attempt = 0;
        let rand = 0;
        while (attempt < 10) {
            rand = Math.floor(Math.random() * images.length)
            if (rand != prevRand)
                break;
            attempt++;
        }

        const image = images[rand]
        coverImg.setAttribute("src", image.url)
        coverImg.setAttribute("data-status", isFirstLoading ? "first-loading" : "loading")
        try {
            await coverImg.decode();
            coverImg.setAttribute("data-status", "load")
        } catch (err) {
            coverImg.setAttribute("data-status", "error")
        }
        title.setHTMLUnsafe(image.title ?? image.alt)
        readMore.classList.remove("hidden");
        readMore.setAttribute("href", image.page_url)
        prevRand = rand;
    }

    rollCoverImage(true)

    return {
        rollCoverImage,
    }
})();