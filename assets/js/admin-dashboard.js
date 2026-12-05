// APEX GRID - DINAMIK ADMIN DASHBOARD

(function () {

    // =====================================
    // LOCALSTORAGE VERILERINI GUVENLI OKU
    // =====================================

    function readArray(key, fallback = []) {

        try {

            const saved = localStorage.getItem(key);

            if (saved === null) {
                return fallback;
            }

            const parsed = JSON.parse(saved);

            return Array.isArray(parsed)
                ? parsed
                : fallback;

        } catch (error) {

            console.error(
                key + " verisi okunamadı:",
                error
            );

            return fallback;

        }

    }


    // =====================================
    // KARTTAKI SAYIYI GUNCELLE
    // =====================================

    function setStat(id, value) {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = String(value);

        }

    }


    // =====================================
    // URUN SAYISI
    // =====================================

    const products =
        typeof window.apexGetProducts === "function"
            ? window.apexGetProducts()
            : [];

    const productCount = products.length;


    // =====================================
    // DUYURU SAYISI
    // =====================================

    // Henüz admin kaydı yoksa sitedeki
    // varsayılan 5 duyuruyu esas alıyoruz.

    const announcements = readArray(
        "apexAdminAnnouncements",
        [1, 2, 3, 4, 5]
    );

    const announcementCount = announcements.length;


    // =====================================
    // PILOT SAYISI
    // =====================================

    const teams =
        typeof window.apexGetTeams === "function"
            ? window.apexGetTeams()
            : [];

    const driverCount = Array.isArray(teams)
        ? teams.reduce(function (total, team) {

            const drivers =
                Array.isArray(team.drivers)
                    ? team.drivers
                    : [];

            return total + drivers.length;

        }, 0)
        : 0;


    // =====================================
    // YARIS VE SEZON SAYISI
    // =====================================

    const calendars =
        typeof window.apexGetCalendars === "function"
            ? window.apexGetCalendars()
            : {};

    const years = [2026, 2027];

    const availableSeasons = years.filter(
        function (year) {

            return Array.isArray(calendars[year]);

        }
    );

    const seasonCount = availableSeasons.length;

    const raceCount = availableSeasons.reduce(
        function (total, year) {

            return total + calendars[year].length;

        },
        0
    );


    // =====================================
    // SIPARIS SAYILARI
    // =====================================

    const orders =
        window.apexOrders &&
        typeof window.apexOrders.getOrders === "function"
            ? window.apexOrders.getOrders()
            : [];

    const orderCount = orders.length;

    const newOrderCount = orders.filter(
        function (order) {

            return order.status === "Yeni";

        }
    ).length;


    // =====================================
    // GELEN MESAJ SAYISI
    // =====================================

    const messages = readArray("apexMessages");

    const messageCount = messages.length;


    // =====================================
    // DASHBOARD KARTLARINI GUNCELLE
    // =====================================

    setStat("statProducts", productCount);

    setStat("statAnnouncements", announcementCount);

    setStat("statDrivers", driverCount);

    setStat("statSeasons", seasonCount);

    setStat("statRaces", raceCount);

    setStat("statOrders", orderCount);

    setStat("statNewOrders", newOrderCount);

    setStat("statMessages", messageCount);


    // =====================================
    // DINAMIK APEXCHARTS GRAFIGI
    // =====================================

    const chartElement =
        document.getElementById("adminChart");

    if (!chartElement) {
        return;
    }

    if (typeof ApexCharts === "undefined") {

        chartElement.textContent =
            "Grafik yüklenemedi. İnternet bağlantısını kontrol edin.";

        return;

    }


    const chart = new ApexCharts(chartElement, {

        chart: {

            type: "bar",

            height: 350,

            toolbar: {
                show: false
            },

            background: "transparent"

        },

        theme: {
            mode: "dark"
        },

        series: [

            {
                name: "İçerik Sayısı",

                data: [

                    productCount,

                    announcementCount,

                    driverCount,

                    raceCount,

                    orderCount,

                    messageCount

                ]
            }

        ],

        xaxis: {

            categories: [

                "Ürünler",

                "Duyurular",

                "Pilotlar",

                "Yarışlar",

                "Siparişler",

                "Mesajlar"

            ]

        },

        colors: ["#e10600"],

        dataLabels: {
            enabled: true
        },

        plotOptions: {

            bar: {

                borderRadius: 4,

                columnWidth: "55%"

            }

        },

        grid: {
            borderColor: "#34343b"
        },

        noData: {
            text: "Henüz veri bulunmuyor."
        }

    });


    chart.render().catch(function (error) {

        console.error(
            "Dashboard grafiği oluşturulamadı:",
            error
        );

    });

})();