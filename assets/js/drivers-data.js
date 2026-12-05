(function () {

    const defaultTeams = [
        {
            name: "Mercedes",
            color: "#00d2be",
            drivers: [
                ["George Russell", "Birleşik Krallık"],
                ["Kimi Antonelli", "İtalya"]
            ]
        },
        {
            name: "Ferrari",
            color: "#e10600",
            drivers: [
                ["Charles Leclerc", "Monako"],
                ["Lewis Hamilton", "Birleşik Krallık"]
            ]
        },
        {
            name: "Red Bull Racing",
            color: "#3671c6",
            drivers: [
                ["Max Verstappen", "Hollanda"],
                ["Isack Hadjar", "Fransa"]
            ]
        },
        {
            name: "McLaren",
            color: "#ff8700",
            drivers: [
                ["Lando Norris", "Birleşik Krallık"],
                ["Oscar Piastri", "Avustralya"]
            ]
        },
        {
            name: "Racing Bulls",
            color: "#6692ff",
            drivers: [
                ["Liam Lawson", "Yeni Zelanda"],
                ["Arvid Lindblad", "Birleşik Krallık"]
            ]
        },
        {
            name: "Alpine",
            color: "#ff87bc",
            drivers: [
                ["Pierre Gasly", "Fransa"],
                ["Franco Colapinto", "Arjantin"]
            ]
        },
        {
            name: "Haas",
            color: "#b6babd",
            drivers: [
                ["Oliver Bearman", "Birleşik Krallık"],
                ["Rafael Camara", "Brezilya"]
            ]
        },
        {
            name: "Audi",
            color: "#c7c7c7",
            drivers: [
                ["Nico Hulkenberg", "Almanya"],
                ["Gabriel Bortoleto", "Brezilya"]
            ]
        },
        {
            name: "Williams",
            color: "#64c4ff",
            drivers: [
                ["Carlos Sainz", "İspanya"],
                ["Alexander Albon", "Tayland"]
            ]
        },
        {
            name: "Aston Martin",
            color: "#229971",
            drivers: [
                ["Fernando Alonso", "İspanya"],
                ["Lance Stroll", "Kanada"]
            ]
        },
        {
            name: "Cadillac",
            color: "#8d8d8d",
            drivers: [
                ["Sergio Perez", "Meksika"],
                ["Valtteri Bottas", "Finlandiya"]
            ]
        }
    ];

    window.apexGetTeams = function () {

        try {
            const saved = localStorage.getItem("apexTeams");

            if (saved !== null) {
                const parsed = JSON.parse(saved);

                if (
                    Array.isArray(parsed) &&
                    parsed.every(team =>
                        typeof team.name === "string" &&
                        Array.isArray(team.drivers)
                    )
                ) {
                    return parsed;
                }
            }

        } catch (error) {
            console.error("Pilot verileri okunamadı:", error);
        }

        return JSON.parse(JSON.stringify(defaultTeams));
    };

    // =======================================
// 2026 FORMULA 1 PİLOT NUMARALARI
// =======================================

const driverNumbers2026 = {

    // MERCEDES
    "George Russell": 63,
    "Kimi Antonelli": 12,

    // FERRARI
    "Charles Leclerc": 16,
    "Lewis Hamilton": 44,

    // RED BULL RACING
    "Max Verstappen": 3,
    "Isack Hadjar": 6,

    // MCLAREN
    "Lando Norris": 1,
    "Oscar Piastri": 81,

    // RACING BULLS
    "Liam Lawson": 30,
    "Arvid Lindblad": 41,

    // ALPINE
    "Pierre Gasly": 10,
    "Franco Colapinto": 43,

    // HAAS
    "Oliver Bearman": 87,
    "Rafael Camara": 51,

    // AUDI
    "Nico Hulkenberg": 27,
    "Gabriel Bortoleto": 5,

    // WILLIAMS
    "Carlos Sainz": 55,
    "Alexander Albon": 23,

    // ASTON MARTIN
    "Fernando Alonso": 14,
    "Lance Stroll": 18,

    // CADILLAC
    "Sergio Perez": 11,
    "Valtteri Bottas": 77

};


// =======================================
// EKSİK NUMARALARI OTOMATİK TAMAMLA
// =======================================

// Mevcut veri okuma fonksiyonunu koruyoruz.
const originalGetTeams = window.apexGetTeams;

window.apexGetTeams = function () {

    const teams = originalGetTeams();

    let updated = false;

    teams.forEach(function (team) {

        team.drivers.forEach(function (driver) {

            const driverName = driver[0];

            const officialNumber =
                driverNumbers2026[driverName];

            // Önceden girilmiş numaraları değiştirme.
            // Yalnızca boş numaraları tamamla.

            if (
                officialNumber !== undefined &&
                (
                    driver[2] === undefined ||
                    driver[2] === null ||
                    driver[2] === ""
                )
            ) {

                driver[2] = String(officialNumber);

                updated = true;

            }

        });

    });

    // Eksik numaralar tamamlandıysa kaydet.

    if (updated) {

        try {

            localStorage.setItem(
                "apexTeams",
                JSON.stringify(teams)
            );

        } catch (error) {

            console.error(
                "Pilot numaraları kaydedilemedi:",
                error
            );

        }

    }

    return teams;

};

})();