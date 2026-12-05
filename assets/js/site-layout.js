(function () {

    // Sayfanın pages klasöründe olup olmadığını belirle
    const inPages = window.location.pathname.includes("/pages/");

    const base = inPages ? "../" : "";

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    function link(path) {
        return base + path;
    }

    function active(filename) {
        return currentPage === filename ? " active" : "";
    }

    const productsActive =
        ["products.html", "product-detail.html"].includes(currentPage)
            ? " active"
            : "";

    const unitsActive =
        currentPage === "units.html" ? " active" : "";

    // =========================================
    // ORTAK ÜST MENÜ
    // =========================================

    const oldHeader = document.querySelector("header.navbar");

    if (oldHeader) {

        oldHeader.outerHTML = `
            <header class="navbar navbar-expand-xxl navbar-dark bg-dark border-bottom">

                <div class="container-xl">

                    <a class="navbar-brand apex-logo"
                        href="${link("index.html")}"
                        aria-label="APEX GRID Ana Sayfa">

                        APEX<span class="apex-logo-red">GRID</span>
                    </a>

                    <button
                        class="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainMenu"
                        aria-controls="mainMenu"
                        aria-expanded="false"
                        aria-label="Menüyü aç">

                        <span class="navbar-toggler-icon"></span>

                    </button>

                    <nav class="collapse navbar-collapse"
                         id="mainMenu"
                         aria-label="Ana menü">

                        <div class="navbar-nav ms-auto">

                            <a class="nav-link${active("index.html")}"
                               href="${link("index.html")}">
                                Ana Sayfa
                            </a>

                            <a class="nav-link${active("drivers.html")}"
                               href="${link("pages/drivers.html")}">
                                Pilotlar
                            </a>

                            <a class="nav-link${active("calendar.html")}"
                               href="${link("pages/calendar.html")}">
                                Yarış Takvimi
                            </a>

                            <div class="nav-item dropdown">

                        <button
                            type="button"
                            class="nav-link dropdown-toggle"
                            data-bs-toggle="dropdown"
                            aria-expanded="false">

                            İstatistikler

                        </button>

                        <div class="dropdown-menu">

                            <a class="dropdown-item"
                            href="${link("pages/statistics.html")}">

                                Genel İstatistikler

                            </a>

                            <a class="dropdown-item"
                            href="${link("pages/standings.html")}">

                                Şampiyona Puanları

                            </a>

                        </div>

                    </div>

                            <!-- ÜRÜNLERİMİZ -->

                            <div class="nav-item dropdown">

                                <button
                                    type="button"
                                    class="nav-link dropdown-toggle${productsActive}"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false">
                                    Ürünlerimiz
                                </button>

                                <div class="dropdown-menu">

                                    <a class="dropdown-item"
                                       href="${link("pages/products.html")}">
                                        Tüm Ürünler
                                    </a>

                                    <a class="dropdown-item"
                                       href="${link("pages/products.html?category=Tişört")}">
                                        Tişört
                                    </a>

                                    <a class="dropdown-item"
                                       href="${link("pages/products.html?category=Sweatshirt")}">
                                        Sweatshirt
                                    </a>

                                    <a class="dropdown-item"
                                       href="${link("pages/products.html?category=Aksesuar")}">
                                        Aksesuar
                                    </a>

                                </div>

                            </div>

                            <!-- BİRİMLERİMİZ -->

                            <div class="nav-item dropdown">

                                <button
                                    type="button"
                                    class="nav-link dropdown-toggle${unitsActive}"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false">
                                    Birimlerimiz
                                </button>

                                <div class="dropdown-menu">

                                    <a class="dropdown-item"
                                       href="${link("pages/units.html")}">
                                        Tüm Birimler
                                    </a>

                                    <a class="dropdown-item"
                                       href="${link("pages/drivers.html")}">
                                        Yarış ve Pilot İçerikleri
                                    </a>

                                    <a class="dropdown-item"
                                       href="${link("pages/statistics.html")}">
                                        Veri ve İstatistik
                                    </a>

                                    <a class="dropdown-item"
                                       href="${link("pages/products.html")}">
                                        APEX Collection
                                    </a>

                                </div>

                            </div>

                            <a class="nav-link${active("announcements.html")}"
                               href="${link("pages/announcements.html")}">
                                Duyurular
                            </a>

                            <a class="nav-link${active("about.html")}"
                               href="${link("pages/about.html")}">
                                Hakkımızda
                            </a>

                            <a class="nav-link${active("mission-vision.html")}"
                               href="${link("pages/mission-vision.html")}">
                                Misyon-Vizyon
                            </a>

                            <a class="nav-link${active("contact.html")}"
                               href="${link("pages/contact.html")}">
                                İletişim
                            </a>

                            <a class="btn btn-outline-danger btn-sm ms-lg-2"
                                href="${link("pages/user-login.html")}">
                                Giriş Yap
                            </a>
                            
                            <a
                                class="btn btn-outline-light btn-sm ms-lg-2"
                                href="${link("pages/cart.html")}">
                                Sepetim
                            </a>

                        </div>

                    </nav>

                </div>

            </header>
        `;
    }

    // =========================================
    // ORTAK FOOTER
    // =========================================

   // =========================================
// YENİ APEX GRID FOOTER
// =========================================

const oldFooter = document.querySelector("footer");

if (oldFooter) {

    oldFooter.outerHTML = `

        <footer class="footer border-top py-5 mt-5">

            <div class="container-xl">

                <div class="row g-4">

                    <!-- APEX GRID TANITIM -->

                    <div class="col-12 col-lg-4">

                        <h3 class="h3 fw-bold mb-3">

                            APEX
                            <span class="text-danger">
                                GRID
                            </span>

                        </h3>

                        <p class="text-secondary">

                            Formula 1 dünyasını,
                            yarış takvimlerini,
                            pilotları, istatistikleri
                            ve motor sporları kültürünü
                            bir araya getiren bağımsız
                            eğitim platformu.

                        </p>

                        <p class="text-secondary small mb-0">

                            Formula 1 temalı,
                            eğitim amaçlı web tasarımı
                            projesidir.

                        </p>

                    </div>


                    <!-- HIZLI BAĞLANTILAR -->

                    <div class="col-12 col-md-6 col-lg-4">

                        <h3 class="h4 mb-3">
                            Hızlı Bağlantılar
                        </h3>

                        <div class="d-flex flex-column gap-2">

                            <a
                                href="${link("index.html")}"
                                class="text-secondary text-decoration-none">

                                Ana Sayfa

                            </a>

                            <a
                                href="${link("pages/drivers.html")}"
                                class="text-secondary text-decoration-none">

                                Pilotlar

                            </a>

                            <a
                                href="${link("pages/calendar.html")}"
                                class="text-secondary text-decoration-none">

                                Yarış Takvimi

                            </a>

                            <a
                                href="${link("pages/statistics.html")}"
                                class="text-secondary text-decoration-none">

                                İstatistikler

                            </a>

                            <a
                                href="${link("pages/products.html")}"
                                class="text-secondary text-decoration-none">

                                Ürünlerimiz

                            </a>

                            <a
                                href="${link("pages/contact.html")}"
                                class="text-secondary text-decoration-none">

                                İletişim

                            </a>

                        </div>

                    </div>


                    <!-- İLETİŞİM VE SOSYAL MEDYA -->

                    <div class="col-12 col-md-6 col-lg-4">

                        <h3 class="h4 mb-3">
                            İletişim
                        </h3>


                        <!-- ADRES -->

                        <p class="text-secondary mb-3">

                            <strong class="text-white">
                                Konum Referansı
                            </strong>

                            <br>

                            Kocaeli Üniversitesi
                            <br>
                            Umuttepe Yerleşkesi
                            <br>
                            İzmit / Kocaeli

                        </p>


                        <!-- TELEFON -->

                        <p class="text-secondary mb-3">

                            <strong class="text-white">
                                Telefon
                            </strong>

                            <br>

                            +90 5XX XXX XX XX

                            <span class="badge bg-secondary-lt ms-1">
                                Demo
                            </span>

                        </p>


                        <!-- E-POSTA -->

                        <p class="text-secondary mb-3">

                            <strong class="text-white">
                                E-posta
                            </strong>

                            <br>

                            destek@apexgrid.example

                            <span class="badge bg-secondary-lt ms-1">
                                Demo
                            </span>

                        </p>


                        <!-- SOSYAL MEDYA -->

                        <div>

                            <strong class="text-white d-block mb-2">
                                Sosyal Medya
                            </strong>

                            <div class="d-flex flex-wrap gap-2">

                        <span class="badge bg-secondary-lt">
                            Instagram: @apex.f1
                        </span>

                        <span class="badge bg-secondary-lt">
                            X: @apex.f1
                        </span>

                        <span class="badge bg-secondary-lt">
                            YouTube: @apex.f1
                        </span>

                    </div>

                    <p class="text-secondary small mt-2 mb-0">
                        Sosyal medya hesapları temsilîdir.
                    </p>

                        </div>

                    </div>

                </div>


                <!-- ALT CIZGI -->

                <hr class="my-4">


                <!-- FOOTER ALT BOLUM -->

                <div
                    class="d-flex flex-column flex-md-row
                           justify-content-between
                           align-items-md-center gap-3">

                    <div class="text-secondary small">

                        © ${new Date().getFullYear()}
                        APEX GRID.
                        Tüm hakları saklıdır.

                    </div>


                    <div class="text-secondary small">

                        Hazırlayan:
                        Elif Sena Polat

                        <span class="mx-2">|</span>

                        TBL303 Web Tasarımı

                    </div>

                </div>


                <!-- ACIKLAMA -->

                <p class="text-secondary small mt-4 mb-0">

                    APEX GRID bağımsız bir eğitim projesidir.
                    Formula 1 ile resmî bağlantısı yoktur.
                    Sitedeki ürünler ve sipariş işlemleri
                    yalnızca demo amaçlıdır.
                    Gerçek satış yapılmamaktadır.

                </p>

            </div>

        </footer>

    `;

}

// =====================================
// APEX GRID - KULLANICI MENU DURUMU
// =====================================

const loginLink = Array.from(
    document.querySelectorAll("header a")
).find(function (element) {

    return element.textContent.trim() === "Giriş Yap";

});


if (loginLink) {

    const rawUser =
        sessionStorage.getItem("apexDemoUser");

    let currentUser = null;

    try {

        currentUser = rawUser
            ? JSON.parse(rawUser)
            : null;

    } catch (error) {

        currentUser = null;

    }


    // GIRIS YAPILMAMISSA

    if (!currentUser) {

        loginLink.href = link(
            "pages/user-login.html"
        );

    } else {

        // GIRIS YAPILDIYSA

        loginLink.textContent = "Siparişlerim";

        loginLink.href = link(
            "pages/my-orders.html"
        );


        // CIKIS YAP BUTONU

        const logoutLink =
            document.createElement("a");

        logoutLink.href = "#";

        logoutLink.className =
            "nav-link text-danger";

        logoutLink.textContent = "Çıkış Yap";


        logoutLink.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                sessionStorage.removeItem(
                    "apexDemoUser"
                );

                window.location.href = link(
                    "index.html"
                );

            }
        );


        loginLink.insertAdjacentElement(
            "afterend",
            logoutLink
        );

    }

}

})();