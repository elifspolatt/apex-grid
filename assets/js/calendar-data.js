(function () {

    // Varsayılan yarış takvimi burada bulunacak.
    const defaultRaceCalendars = {

        2026: [
            ["Avustralya", "6–8 Mart", "Albert Park"],
            ["Çin", "13–15 Mart", "Şanghay"],
            ["Japonya", "27–29 Mart", "Suzuka"],
            ["Miami", "1–3 Mayıs", "Miami International Autodrome"],
            ["Kanada", "22–24 Mayıs", "Circuit Gilles Villeneuve"],
            ["Monako", "5–7 Haziran", "Circuit de Monaco"],
            ["Barcelona-Katalonya", "12–14 Haziran", "Circuit de Barcelona-Catalunya"],
            ["Avusturya", "26–28 Haziran", "Red Bull Ring"],
            ["Büyük Britanya", "3–5 Temmuz", "Silverstone"],
            ["Belçika", "17–19 Temmuz", "Spa-Francorchamps"],
            ["Macaristan", "24–26 Temmuz", "Hungaroring"],
            ["Hollanda", "21–23 Ağustos", "Zandvoort"],
            ["İtalya", "4–6 Eylül", "Monza"],
            ["İspanya", "11–13 Eylül", "Madrid"],
            ["Azerbaycan", "24–26 Eylül", "Bakü"],
            ["Bahreyn GP", "2–4 Ekim", "Malezya"],
            ["Singapur", "9–11 Ekim", "Marina Bay"],
            ["Amerika Birleşik Devletleri", "23–25 Ekim", "Austin"],
            ["Meksika", "30 Ekim–1 Kasım", "Mexico City"],
            ["Brezilya", "6–8 Kasım", "Interlagos"],
            ["Las Vegas", "19–21 Kasım", "Las Vegas"],
            ["Katar", "27–29 Kasım", "Lusail"],
            ["Abu Dabi", "4–6 Aralık", "Yas Marina"]
        ],

        2027: [
            ["Bahreyn", "12–14 Mart", "Sakhir"],
            ["Suudi Arabistan", "19–21 Mart", "Cidde"],
            ["Avustralya", "2–4 Nisan", "Albert Park"],
            ["Japonya", "9–11 Nisan", "Suzuka"],
            ["Çin", "16–18 Nisan", "Şanghay"],
            ["Miami", "30 Nisan–2 Mayıs", "Miami"],
            ["Kanada", "21–23 Mayıs", "Montreal"],
            ["Monako", "4–6 Haziran", "Monako"],
            ["Portekiz", "18–20 Haziran", "Portimão"],
            ["Büyük Britanya", "2–4 Temmuz", "Silverstone"],
            ["Avusturya", "9–11 Temmuz", "Spielberg"],
            ["Belçika", "23–25 Temmuz", "Spa-Francorchamps"],
            ["Macaristan", "30 Temmuz–1 Ağustos", "Budapeşte"],
            ["İtalya", "3–5 Eylül", "Monza"],
            ["İspanya", "10–12 Eylül", "Madrid"],
            ["Azerbaycan", "24–26 Eylül", "Bakü"],
            ["Türkiye", "1–3 Ekim", "İstanbul Park"],
            ["Singapur", "8–10 Ekim", "Marina Bay"],
            ["Amerika Birleşik Devletleri", "22–24 Ekim", "Austin"],
            ["Meksika", "29–31 Ekim", "Mexico City"],
            ["Brezilya", "5–7 Kasım", "Interlagos"],
            ["Las Vegas", "18–20 Kasım", "Las Vegas"],
            ["Katar", "3–5 Aralık", "Lusail"],
            ["Abu Dabi", "10–12 Aralık", "Yas Marina"]
        ]

    };
        // =====================================
    // APEX GRID YARIŞ TAKVİMİ VERİ YÖNETİMİ
    // =====================================

    const STORAGE_KEY = "apexRaceCalendars";

    // KAYITLI TAKVİMİ OKU

    window.apexGetCalendars = function () {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved !== null) {

                const parsed = JSON.parse(saved);

                if (
                    parsed &&
                    typeof parsed === "object" &&
                    [2026, 2027].every(function (year) {

                        return Array.isArray(parsed[year]) &&
                            parsed[year].every(function (race) {

                                return Array.isArray(race) &&
                                    race.length >= 3;

                            });

                    })
                ) {
                    return parsed;
                }

            }

        } catch (error) {

            console.error(
                "Yarış takvimi okunamadı:",
                error
            );

        }

        // Henüz kayıt yoksa mevcut takvimi kullan.

        return JSON.parse(
            JSON.stringify(defaultRaceCalendars)
        );

    };


    // TAKVİM DEĞİŞİKLİKLERİNİ KAYDET

    window.apexSaveCalendars = function (calendars) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(calendars)
        );

    };

})();