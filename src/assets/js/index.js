wd.home = (function () {
    let images = null
    let prevRand = -1;

    async function rollCoverImage() {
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
        title.setHTMLUnsafe(image.title ?? image.alt)
        readMore.classList.remove("hidden");
        readMore.setAttribute("href", image.page_url)
        prevRand = rand;
    }

    rollCoverImage();

    return {
        rollCoverImage,
    }
})();