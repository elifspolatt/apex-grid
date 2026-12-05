// APEX GRID - PILOT FOTOGRAFLARI VE BIYOGRAFILER

(function () {

    // =====================================
    // DOGRU WIKIPEDIA SAYFALARI
    // =====================================

    const driverArticles = {

        "George Russell": "George Russell (racing driver)",
        "Kimi Antonelli": "Andrea Kimi Antonelli",

        "Charles Leclerc": "Charles Leclerc",
        "Lewis Hamilton": "Lewis Hamilton",

        "Max Verstappen": "Max Verstappen",
        "Isack Hadjar": "Isack Hadjar",

        "Lando Norris": "Lando Norris",
        "Oscar Piastri": "Oscar Piastri",

        "Liam Lawson": "Liam Lawson",
        "Arvid Lindblad": "Arvid Lindblad",

        "Pierre Gasly": "Pierre Gasly",
        "Franco Colapinto": "Franco Colapinto",

        "Oliver Bearman": "Oliver Bearman",
        "Rafael Camara": "Rafael Câmara",

        "Nico Hulkenberg": "Nico Hülkenberg",
        "Gabriel Bortoleto": "Gabriel Bortoleto",

        "Carlos Sainz": "Carlos Sainz Jr.",
        "Alexander Albon": "Alexander Albon",

        "Fernando Alonso": "Fernando Alonso",
        "Lance Stroll": "Lance Stroll",

        "Sergio Perez": "Sergio Pérez",
        "Valtteri Bottas": "Valtteri Bottas"

    };


    // =====================================
    // 22 PILOTUN TURKCE BIYOGRAFILERI
    // =====================================

    const driverBiographies = {

        "George Russell":
            "George Russell, Birleşik Krallık'tan bir Formula 1 pilotudur. " +
            "2019 yılında Williams ile Formula 1 kariyerine başlamıştır. " +
            "2022 yılında Mercedes takımına katılmış ve aynı yıl " +
            "ilk Grand Prix zaferini elde etmiştir.",

        "Kimi Antonelli":
            "Andrea Kimi Antonelli, İtalyan yarış pilotudur. " +
            "Mercedes'in genç pilot programında yetişmiştir. " +
            "Alt kategorilerdeki başarılı performanslarının ardından " +
            "2025 yılında Formula 1'e yükselmiştir.",

        "Charles Leclerc":
            "Charles Leclerc, Monakolu Formula 1 pilotudur. " +
            "2018 yılında Formula 1'e katılmış, 2019 yılında " +
            "Ferrari takımına geçmiştir. Özellikle sıralama " +
            "turlarındaki performansı ve yarış hızıyla tanınır.",

        "Lewis Hamilton":
            "Lewis Hamilton, Birleşik Krallık'tan yedi kez " +
            "Formula 1 Dünya Şampiyonu olmuş bir yarış pilotudur. " +
            "2007 yılında McLaren ile Formula 1'e başlamıştır. " +
            "Uzun yıllar Mercedes adına yarışmış, 2025 yılında " +
            "Ferrari takımına katılmıştır.",

        "Max Verstappen":
            "Max Verstappen, Hollandalı Formula 1 pilotudur. " +
            "2015 yılında henüz 17 yaşındayken Formula 1'e " +
            "katılmıştır. Red Bull Racing ile 2021, 2022, " +
            "2023 ve 2024 yıllarında dünya şampiyonluğu kazanmıştır.",

        "Isack Hadjar":
            "Isack Hadjar, Fransız yarış pilotudur. " +
            "Formula 1 öncesinde çeşitli genç yarış serilerinde " +
            "mücadele etmiştir. 2025 yılında Racing Bulls ile " +
            "Formula 1'e yükselmiş, ardından Red Bull Racing " +
            "takımında yarışmaya başlamıştır.",

        "Lando Norris":
            "Lando Norris, Birleşik Krallık'tan Formula 1 pilotudur. " +
            "2019 yılında McLaren ile Formula 1 kariyerine " +
            "başlamıştır. Yarış hızı, istikrarlı performansı " +
            "ve mücadeleci sürüş tarzıyla tanınır.",

        "Oscar Piastri":
            "Oscar Piastri, Avustralyalı Formula 1 pilotudur. " +
            "Formula 3 ve Formula 2 şampiyonluklarının ardından " +
            "2023 yılında McLaren ile Formula 1'e katılmıştır. " +
            "Genç yaşta gösterdiği performanslarla dikkat çekmiştir.",

        "Liam Lawson":
            "Liam Lawson, Yeni Zelandalı yarış pilotudur. " +
            "Red Bull genç pilot programında yetişmiştir. " +
            "2023 yılında Formula 1'de ilk yarışına çıkmış " +
            "ve Racing Bulls takımında mücadele etmiştir.",

        "Arvid Lindblad":
            "Arvid Lindblad, Birleşik Krallık'tan genç yarış pilotudur. " +
            "Red Bull genç pilot programında yer almıştır. " +
            "Formula yarışlarının alt kategorilerindeki " +
            "performanslarının ardından 2026 yılında " +
            "Formula 1'e yükselmiştir.",

        "Pierre Gasly":
            "Pierre Gasly, Fransız Formula 1 pilotudur. " +
            "2017 yılında Formula 1'e katılmıştır. " +
            "2020 İtalya Grand Prix yarışını kazanarak " +
            "kariyerinin ilk Formula 1 zaferini elde etmiştir. " +
            "Alpine takımında yarışmaktadır.",

        "Franco Colapinto":
            "Franco Colapinto, Arjantinli yarış pilotudur. " +
            "Genç yarış serilerinde gösterdiği performansların " +
            "ardından 2024 yılında Williams ile Formula 1'e " +
            "katılmıştır. Daha sonra Alpine takımında yarışmıştır.",

        "Oliver Bearman":
            "Oliver Bearman, Birleşik Krallık'tan yarış pilotudur. " +
            "Ferrari genç pilot akademisinde yetişmiştir. " +
            "2024 Suudi Arabistan Grand Prix yarışında " +
            "Ferrari adına Formula 1'e ilk kez katılmıştır. " +
            "Daha sonra Haas takımında yarışmaya başlamıştır.",

        "Rafael Camara":
            "Rafael Câmara, Brezilyalı yarış pilotudur. " +
            "Ferrari genç pilot programında yetişmiştir. " +
            "Formula 3'te şampiyonluk yaşadıktan sonra " +
            "Formula 2'de mücadele etmiş ve 2026 sezonunun " +
            "son bölümünde Haas ile Formula 1'e adım atmıştır.",

        "Nico Hulkenberg":
            "Nico Hülkenberg, Alman Formula 1 pilotudur. " +
            "2010 yılında Formula 1 kariyerine başlamıştır. " +
            "Williams, Force India, Renault ve Haas gibi " +
            "farklı takımlarda yarışmıştır. " +
            "2026 sezonunda Audi takımında mücadele etmektedir.",

        "Gabriel Bortoleto":
            "Gabriel Bortoleto, Brezilyalı yarış pilotudur. " +
            "Formula 3 ve Formula 2 şampiyonluklarının ardından " +
            "Formula 1'e yükselmiştir. 2025 yılında Sauber ile " +
            "Formula 1'e başlamış ve Audi projesinde " +
            "yer almıştır.",

        "Carlos Sainz":
            "Carlos Sainz, İspanyol Formula 1 pilotudur. " +
            "2015 yılında Formula 1 kariyerine başlamıştır. " +
            "Toro Rosso, Renault, McLaren ve Ferrari gibi " +
            "takımlarda yarışmıştır. Daha sonra Williams " +
            "takımına katılmıştır.",

        "Alexander Albon":
            "Alexander Albon, Taylandlı Formula 1 pilotudur. " +
            "2019 yılında Formula 1'e katılmıştır. " +
            "Toro Rosso ve Red Bull Racing takımlarında " +
            "yarıştıktan sonra Williams takımında " +
            "kariyerine devam etmiştir.",

        "Fernando Alonso":
            "Fernando Alonso, İspanyol Formula 1 pilotudur. " +
            "2005 ve 2006 yıllarında Renault ile dünya " +
            "şampiyonluğu kazanmıştır. Formula 1'in en " +
            "deneyimli pilotlarından biridir. " +
            "Aston Martin takımında yarışmaktadır.",

        "Lance Stroll":
            "Lance Stroll, Kanadalı Formula 1 pilotudur. " +
            "2017 yılında Williams ile Formula 1'e katılmıştır. " +
            "Daha sonra Racing Point ve Aston Martin " +
            "takımlarında mücadele etmiştir.",

        "Sergio Perez":
            "Sergio Pérez, Meksikalı Formula 1 pilotudur. " +
            "2011 yılında Formula 1 kariyerine başlamıştır. " +
            "Sauber, McLaren, Force India ve Red Bull Racing " +
            "takımlarında yarışmıştır. Red Bull ile birçok " +
            "Grand Prix zaferi elde etmiş, 2026 yılında " +
            "Cadillac takımına katılmıştır.",

        "Valtteri Bottas":
            "Valtteri Bottas, Finlandiyalı Formula 1 pilotudur. " +
            "2013 yılında Williams ile Formula 1'e başlamıştır. " +
            "Mercedes takımında yarıştığı dönemde birçok " +
            "Grand Prix zaferi kazanmıştır. 2026 yılında " +
            "Cadillac takımında yarışmaya başlamıştır."

    };


    // =====================================
    // WIKIPEDIA FOTOGRAFLARINI YUKLE
    // =====================================

    let photosPromise = null;

    function loadPhotos() {

        if (photosPromise) {
            return photosPromise;
        }

        const titles = Object.values(driverArticles);

        const params = new URLSearchParams({

            action: "query",
            format: "json",
            prop: "pageimages",

            piprop: "thumbnail|name",

            pithumbsize: "700",

            pilimit: "max",

            redirects: "1",

            titles: titles.join("|"),

            origin: "*"

        });


        photosPromise = fetch(
            "https://en.wikipedia.org/w/api.php?" +
            params.toString()
        )

        .then(function (response) {

            if (!response.ok) {
                throw new Error("Fotoğraflar alınamadı.");
            }

            return response.json();

        })

        .then(function (data) {

            const query = data.query || {};

            const pages = Object.values(
                query.pages || {}
            );

            const redirects = [
                ...(query.normalized || []),
                ...(query.redirects || [])
            ];


            function resolveTitle(title) {

                let current = title;

                for (let i = 0; i < 5; i++) {

                    const redirect = redirects.find(
                        item => item.from === current
                    );

                    if (!redirect) {
                        break;
                    }

                    current = redirect.to;

                }

                return current;

            }


            const results = {};


            Object.entries(driverArticles).forEach(
                function ([driverName, articleTitle]) {

                    const resolvedTitle =
                        resolveTitle(articleTitle);

                    const page = pages.find(
                        item => item.title === resolvedTitle
                    );

                    if (!page || !page.thumbnail) {
                        return;
                    }


                    results[driverName] = {

                        src: page.thumbnail.source,

                        article:
                            "https://en.wikipedia.org/wiki/" +
                            encodeURIComponent(
                                page.title.replaceAll(" ", "_")
                            ),

                        filePage: page.pageimage
                            ? "https://commons.wikimedia.org/wiki/File:" +
                              encodeURIComponent(page.pageimage)
                            : null

                    };

                }
            );

            return results;

        })

        .catch(function (error) {

            console.warn(
                "Pilot fotoğrafları alınamadı:",
                error
            );

            return {};

        });

        return photosPromise;

    }


    // =====================================
    // PILOT FOTOGRAFI
    // =====================================

    async function getPhoto(driverName) {

        const photos = await loadPhotos();

        return photos[driverName] || null;

    }


    // =====================================
    // PILOT BIYOGRAFISI
    // =====================================

    async function getBiography(driverName) {

        const text = driverBiographies[driverName];

        if (!text) {
            return null;
        }

        const article =
            driverArticles[driverName] || driverName;

        return {

            text: text,

            url:
                "https://en.wikipedia.org/wiki/" +
                encodeURIComponent(
                    article.replaceAll(" ", "_")
                )

        };

    }


    // =====================================
    // DISARIYA ACILAN FONKSIYONLAR
    // =====================================

    window.apexDriverMedia = {

        getPhoto: getPhoto,

        getBiography: getBiography

    };

})();