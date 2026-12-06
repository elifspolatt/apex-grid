// APEX GRID - 2026 FORMULA 1 SAMPIYONA VERILERI

(function () {

    const STORAGE_KEY = "apexStandings2026";

    const sourceDrivers =
        "https://www.formula1.com/en/results/2026/drivers";

    const sourceTeams =
        "https://www.formula1.com/en/results/2026/team";


    // =====================================
    // VARSAYILAN SAMPIYONA PUANLARI
    // =====================================

    const defaults = {

        season: 2026,

        updatedAt: "2026-11-22",

        sourceDrivers: sourceDrivers,

        sourceTeams: sourceTeams,


        // PILOT PUANLARI

        drivers: [

            ["Kimi Antonelli", "Mercedes", 402],
            ["Max Verstappen", "Red Bull Racing", 304],
            ["Lewis Hamilton", "Ferrari", 267],
            ["George Russell", "Mercedes", 264],
            ["Lando Norris", "McLaren", 264],
            ["Charles Leclerc", "Ferrari", 250],
            ["Oscar Piastri", "McLaren", 167],
            ["Isack Hadjar", "Red Bull Racing", 122],
            ["Liam Lawson", "Racing Bulls", 89],
            ["Pierre Gasly", "Alpine", 52],
            ["Arvid Lindblad", "Racing Bulls", 38],
            ["Franco Colapinto", "Alpine", 35],
            ["Oliver Bearman", "Haas", 23],
            ["Gabriel Bortoleto", "Audi", 14],
            ["Nico Hulkenberg", "Audi", 14],
            ["Carlos Sainz", "Williams", 11],
            ["Esteban Ocon", "Haas", 7],
            ["Fernando Alonso", "Aston Martin", 7],
            ["Alexander Albon", "Williams", 5],
            ["Yuki Tsunoda", "Racing Bulls", 1],
            ["Ryo Hirakawa", "Haas", 1],
            ["Lance Stroll", "Aston Martin", 0],
            ["Valtteri Bottas", "Cadillac", 0],
            ["Sergio Perez", "Cadillac", 0],
            ["Rafael Camara", "Haas", 0]

        ].map(function (item) {

            return {
                name: item[0],
                team: item[1],
                points: item[2]
            };

        }),


        // TAKIM PUANLARI

        teams: [

            ["Mercedes", 666],
            ["Ferrari", 517],
            ["Red Bull Racing", 440],
            ["McLaren", 431],
            ["Racing Bulls", 114],
            ["Alpine", 87],
            ["Haas", 31],
            ["Audi", 28],
            ["Williams", 16],
            ["Aston Martin", 7],
            ["Cadillac", 0]

        ].map(function (item) {

            return {
                name: item[0],
                points: item[1]
            };

        })

    };


    // =====================================
    // VERI KOPYALAMA
    // =====================================

    function copy(data) {

        return JSON.parse(JSON.stringify(data));

    }


    // =====================================
    // VERILERI KONTROL ET
    // =====================================

    function validList(list, hasTeam) {

        return Array.isArray(list) &&
            list.every(function (item) {

                return item &&
                    typeof item.name === "string" &&
                    (!hasTeam ||
                        typeof item.team === "string") &&
                    Number.isInteger(item.points) &&
                    item.points >= 0;

            });

    }


    function valid(data) {

        return data &&
            data.season === 2026 &&
            typeof data.updatedAt === "string" &&
            validList(data.drivers, true) &&
            validList(data.teams, false);

    }


    // =====================================
    // KAYITLI PUANLARI OKU
    // =====================================

    function get() {

        try {

            const saved =
                localStorage.getItem(STORAGE_KEY);

            if (saved) {

                const parsed = JSON.parse(saved);

                if (valid(parsed)) {
                    return copy(parsed);
                }

            }

        } catch (error) {

            console.error(
                "Şampiyona verileri okunamadı:",
                error
            );

        }

        return copy(defaults);

    }


    // =====================================
    // PUANLARI KAYDET
    // =====================================

    function save(data) {

        const next = copy(data);

        next.season = 2026;

        next.sourceDrivers = sourceDrivers;

        next.sourceTeams = sourceTeams;

        if (!valid(next)) {

            throw new Error(
                "Geçersiz şampiyona verisi."
            );

        }

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(next)
        );

    }


    // =====================================
    // PUANLARI SIFIRLA
    // =====================================

    function reset() {

        localStorage.removeItem(STORAGE_KEY);

    }


    // =====================================
    // PUANA GORE SIRALA
    // =====================================

    function ranked(list) {

        return list
            .map(function (item, index) {

                return {
                    ...item,
                    originalIndex: index
                };

            })
            .sort(function (a, b) {

                return b.points - a.points ||
                    a.originalIndex - b.originalIndex;

            });

    }


    // =====================================
    // DISARIYA AC
    // =====================================

    window.apexStandings = {

        get: get,

        save: save,

        reset: reset,

        ranked: ranked

    };

})();
