// APEX GRID - YEREL PILOT FOTOGRAFLARI

(function () {

    if (!window.apexDriverMedia) return;

    const previousGetPhoto =
        window.apexDriverMedia.getPhoto;

    const directory = new URL(
        "../img/drivers/",
        document.currentScript.src
    );

    const manifestUrl = new URL(
        "manifest.json",
        directory
    );

    const manifestPromise = fetch(manifestUrl)
        .then(response => response.ok ? response.json() : {})
        .catch(() => ({}));

    window.apexDriverMedia.getPhoto = async function (driverName) {

        const manifest = await manifestPromise;

        const item = manifest[driverName];

        if (item && item.filename) {

            return {
                src: new URL(item.filename, directory).href,
                filePage: item.filePage,
                article: item.filePage,
                author: item.author,
                license: item.license
            };

        }

        // Yerel fotoğraf yoksa Wikipedia yöntemini kullan.

        return previousGetPhoto(driverName);

    };

})();