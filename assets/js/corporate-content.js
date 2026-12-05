(function () {

    const STORAGE_KEY = "apexCorporateContent";

    // Düzenlenebilecek kurumsal içerikler
    const fields = [

        // HAKKIMIZDA

        [
            "about.html",
            "aboutIntro",
            "APEX GRID Nedir? - Giriş",
            ".card-body.p-4.p-lg-5 > p.text-secondary",
            0
        ],
        [
            "about.html",
            "aboutDescription",
            "APEX GRID Nedir? - Açıklama",
            ".card-body.p-4.p-lg-5 > p.text-secondary",
            1
        ],
        [
            "about.html",
            "aboutCollection",
            "Ürün Koleksiyonu Açıklaması",
            ".card-body.p-4.p-lg-5 > p.text-secondary",
            2
        ],

        // MİSYON

        [
            "mission-vision.html",
            "mission1",
            "Misyonumuz - 1. Paragraf",
            ".mission-card p.text-secondary",
            0
        ],
        [
            "mission-vision.html",
            "mission2",
            "Misyonumuz - 2. Paragraf",
            ".mission-card p.text-secondary",
            1
        ],
        [
            "mission-vision.html",
            "mission3",
            "Misyonumuz - 3. Paragraf",
            ".mission-card p.text-secondary",
            2
        ],

        // VİZYON

        [
            "mission-vision.html",
            "vision1",
            "Vizyonumuz - 1. Paragraf",
            ".vision-card p.text-secondary",
            0
        ],
        [
            "mission-vision.html",
            "vision2",
            "Vizyonumuz - 2. Paragraf",
            ".vision-card p.text-secondary",
            1
        ],
        [
            "mission-vision.html",
            "vision3",
            "Vizyonumuz - 3. Paragraf",
            ".vision-card p.text-secondary",
            2
        ],

        // BİRİMLERİMİZ

        [
            "units.html",
            "unitsIntro",
            "Birimlerimiz - Giriş Açıklaması",
            "main.container-xl > p.text-secondary.mb-5",
            0
        ],
        [
            "units.html",
            "racingTitle",
            "Yarış ve Pilot Birimi - Başlık",
            "#racing h2",
            0
        ],
        [
            "units.html",
            "racingText1",
            "Yarış ve Pilot Birimi - 1. Açıklama",
            "#racing p.text-secondary",
            0
        ],
        [
            "units.html",
            "racingText2",
            "Yarış ve Pilot Birimi - 2. Açıklama",
            "#racing p.text-secondary",
            1
        ],
        [
            "units.html",
            "dataTitle",
            "Veri ve İstatistik Birimi - Başlık",
            "#data h2",
            0
        ],
        [
            "units.html",
            "dataText1",
            "Veri ve İstatistik Birimi - 1. Açıklama",
            "#data p.text-secondary",
            0
        ],
        [
            "units.html",
            "dataText2",
            "Veri ve İstatistik Birimi - 2. Açıklama",
            "#data p.text-secondary",
            1
        ],
        [
            "units.html",
            "collectionTitle",
            "Ürün ve Tasarım Birimi - Başlık",
            "#collection h2",
            0
        ],
        [
            "units.html",
            "collectionText1",
            "Ürün ve Tasarım Birimi - 1. Açıklama",
            "#collection p.text-secondary",
            0
        ],
        [
            "units.html",
            "collectionText2",
            "Ürün ve Tasarım Birimi - 2. Açıklama",
            "#collection p.text-secondary",
            1
        ]

    ].map(function (item) {

        return {
            page: item[0],
            key: item[1],
            label: item[2],
            selector: item[3],
            index: item[4]
        };

    });


    // KAYDEDİLMİŞ İÇERİKLERİ OKU

    function read() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) {
                return {};
            }

            const parsed = JSON.parse(saved);

            if (
                parsed &&
                typeof parsed === "object" &&
                !Array.isArray(parsed)
            ) {
                return parsed;
            }

        } catch (error) {

            console.error(
                "Kurumsal içerikler okunamadı:",
                error
            );

        }

        return {};

    }


    // İÇERİKLERİ KAYDET

    function save(content) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(content)
        );

    }


    // KULLANICI SAYFASINI GÜNCELLE

    function apply() {

        const page =
            window.location.pathname.split("/").pop();

        const saved = read();

        fields.forEach(function (field) {

            if (field.page !== page) {
                return;
            }

            if (
                !Object.prototype.hasOwnProperty.call(
                    saved,
                    field.key
                )
            ) {
                return;
            }

            const elements =
                document.querySelectorAll(field.selector);

            const element = elements[field.index];

            if (element) {

                element.textContent =
                    String(saved[field.key]);

            }

        });

    }


    // DİĞER DOSYALARIN ERİŞİMİ

    window.apexCorporate = {
        fields: fields,
        read: read,
        save: save,
        apply: apply
    };


    // SAYFA AÇILDIĞINDA UYGULA

    apply();

})();