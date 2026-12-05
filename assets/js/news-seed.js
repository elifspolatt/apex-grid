// APEX GRID - KALICI BASLANGIC DUYURULARI

(function () {

    const KEY = "apexAdminAnnouncements";

    const defaultNews = [
        {
            id: 10001,
            title: "Katar Grand Prix'de Heyecan Başlıyor!",
            date: "2026-11-29",
            description: "2026 Formula 1 sezonunda Katar heyecanı.",
            content: "2026 Formula 1 sezonunun son yarışlarından biri Katar'da düzenleniyor. Lusail Uluslararası Pisti'nde gerçekleştirilecek mücadelede pilotlar önemli puanlar kazanmak için piste çıkacak. Hızlı virajlarıyla tanınan pistte lastik stratejileri belirleyici olacak."
        },
        {
            id: 10002,
            title: "George Russell, Katar'da Pole Pozisyonunu Kazandı!",
            date: "2026-11-28",
            description: "Mercedes pilotu sıralama turlarının en hızlı ismi oldu.",
            content: "Mercedes pilotu George Russell, Katar Grand Prix sıralama turlarında 1:21.695'lik derecesiyle pole pozisyonunu kazandı. Takım arkadaşı Kimi Antonelli ikinci, McLaren pilotu Lando Norris üçüncü sırayı aldı."
        },
        {
            id: 10003,
            title: "Katar Grand Prix'de Lastik Stratejileri Önem Kazanıyor",
            date: "2026-11-26",
            description: "Katar yarışında lastik kullanımına özel sınırlama.",
            content: "Katar Grand Prix öncesinde açıklanan kurallara göre pilotlar aynı lastik setini en fazla 27 tur kullanabilecek. Bu uygulama takımların en az iki pit stop gerçekleştirmesini gerektiriyor."
        },
        {
            id: 10004,
            title: "Las Vegas Grand Prix'nin Kazananı Max Verstappen!",
            date: "2026-11-22",
            description: "Las Vegas yarışında Verstappen zafere ulaştı.",
            content: "2026 Las Vegas Grand Prix'de Red Bull Racing pilotu Max Verstappen yarışı kazandı. Lando Norris ikinci, Oscar Piastri üçüncü olarak podyumu tamamladı."
        },
        {
            id: 10005,
            title: "Kimi Antonelli, 2026 Formula 1 Dünya Şampiyonu!",
            date: "2026-11-01",
            description: "Mercedes pilotu dünya şampiyonluğunu garantiledi.",
            content: "Mercedes pilotu Kimi Antonelli, Meksika Grand Prix'de üçüncü sırayı alarak 2026 Formula 1 Pilotlar Dünya Şampiyonluğu'nu garantiledi. Genç İtalyan pilot, Formula 1 tarihinin en genç dünya şampiyonu oldu."
        }
    ];

    let savedNews = [];

    try {
        const saved = JSON.parse(
            localStorage.getItem(KEY) || "[]"
        );

        if (Array.isArray(saved)) {
            savedNews = saved;
        }

    } catch (error) {
        savedNews = [];
    }

    // Kayitli haberler varsa silme.
    // Eksik olan baslangic haberlerini tamamla.

    defaultNews.forEach(function (news) {

        const exists = savedNews.some(function (item) {
            return item.title === news.title;
        });

        if (!exists) {
            savedNews.push(news);
        }

    });

    localStorage.setItem(
        KEY,
        JSON.stringify(savedNews)
    );

    console.log(
        "APEX GRID duyuruları hazır:",
        savedNews.length
    );

})();