// APEX GRID - FORMULA 1 PIST CIZIMLERI

(function () {

    // Pist SVG dosyalarinin bulundugu kaynak

    const baseUrl =
        "https://cdn.jsdelivr.net/gh/" +
        "MasterPlay007/F1-Track-Layouts-SVG@main/";


    // Takvimdeki pist adlari ve gorsel dosyalari

    const circuitMaps = {

        // AVUSTRALYA
        "Albert Park": "albert_park.svg",

        // CIN
        "Şanghay": "shanghai.svg",

        // JAPONYA
        "Suzuka": "suzuka.svg",

        // MIAMI
        "Miami": "miami.svg",
        "Miami International Autodrome": "miami.svg",

        // KANADA
        "Circuit Gilles Villeneuve": "villeneuve.svg",
        "Montreal": "villeneuve.svg",

        // MONAKO
        "Circuit de Monaco": "monaco.svg",
        "Monako": "monaco.svg",

        // ISPANYA
        "Circuit de Barcelona-Catalunya": "catalunya.svg",

        // AVUSTURYA
        "Red Bull Ring": "red_bull_ring.svg",
        "Spielberg": "red_bull_ring.svg",

        // BUYUK BRITANYA
        "Silverstone": "silverstone.svg",

        // BELCIKA
        "Spa-Francorchamps": "spa.svg",

        // MACARISTAN
        "Hungaroring": "hungaroring.svg",
        "Budapeşte": "hungaroring.svg",

        // HOLLANDA
        "Zandvoort": "zandvoort.svg",

        // ITALYA
        "Monza": "monza.svg",

        // AZERBAYCAN
        "Bakü": "baku.svg",

        // SINGAPUR
        "Marina Bay": "marina_bay.svg",

        // ABD
        "Austin": "americas.svg",

        // MEKSIKA
        "Mexico City": "rodriguez.svg",

        // BREZILYA
        "Interlagos": "interlagos.svg",

        // LAS VEGAS
        "Las Vegas": "vegas.svg",

        // KATAR
        "Lusail": "losail.svg",

        // ABU DABI
        "Yas Marina": "yas_marina.svg",

        // BAHREYN
        "Sakhir": "bahrain.svg",

        // SUUDI ARABISTAN
        "Cidde": "jeddah.svg"

    };


    // PIST GORSELINI GETIR

    window.apexGetCircuitMap = function (trackName) {

        const filename = circuitMaps[trackName];

        if (!filename) {
            return null;
        }

        return baseUrl + filename;

    };

    // =======================================
// APEX GRID - EK PİST ÇİZİMLERİ
// =======================================

// Mevcut pist eşleştirmelerini koruyoruz.

const originalGetCircuitMap =
    window.apexGetCircuitMap;


// Projemize indirdiğimiz yeni pistler.

const extraCircuitMaps = {

    // 2026 ve 2027 İspanya
    "Madrid": "madrid.svg",

    // 2027 Türkiye
    "İstanbul Park": "istanbul.svg",

    // 2027 Portekiz
    "Portimão": "portimao.svg"

};


// PİST GÖRSELİNİ GETİR

window.apexGetCircuitMap = function (trackName) {

    const filename = extraCircuitMaps[trackName];

    // İndirdiğimiz üç pistten biriyse
    // görseli kendi klasörümüzden göster.

    if (filename) {

        return new URL(
            "../assets/img/circuits/" + filename,
            window.location.href
        ).href;

    }

    // Diğer pistler eskisi gibi çalışsın.

    return originalGetCircuitMap(trackName);

};

// =======================================
// İSTANBUL, MADRİD VE PORTIMAO DÜZELTMESİ
// =======================================

// Önceki pist görsellerini koruyoruz.

const previousCircuitMap = window.apexGetCircuitMap;


// Eksik üç pistin doğrulanmış SVG adresleri.

const fixedCircuitMaps = {

    // TÜRKİYE - İSTANBUL PARK
    "İstanbul Park":
        "https://upload.wikimedia.org/wikipedia/commons/7/78/Circuit_Istanbul.svg",


    // İSPANYA - MADRİD
    "Madrid":
        "https://upload.wikimedia.org/wikipedia/commons/b/bb/Madring_Formula_1_Circuit.svg",


    // PORTEKİZ - PORTIMAO
    "Portimão":
        "https://upload.wikimedia.org/wikipedia/commons/e/ee/Aut%C3%B3dromo_de_Algarve.svg"

};


// Pist görsellerini kontrol et.

window.apexGetCircuitMap = function (trackName) {

    // Bu üç pistten biriyse yeni adresi kullan.

    if (fixedCircuitMaps[trackName]) {

        return fixedCircuitMaps[trackName];

    }

    // Diğer pistler eskisi gibi çalışsın.

    return previousCircuitMap(trackName);

};

// =======================================
// SEPANG PİST ÇİZİMİ DÜZELTMESİ
// =======================================

const oldCircuitMapFunction =
    window.apexGetCircuitMap;

window.apexGetCircuitMap = function (trackName) {

    if (
        trackName === "Sepang International Circuit" ||
        trackName === "Malezya"
    ) {

        return "https://upload.wikimedia.org/wikipedia/commons/7/72/Circuit_Sepang_1999.svg";

    }

    return oldCircuitMapFunction(trackName);

};

})();