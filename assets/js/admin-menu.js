// APEX GRID - ORTAK ADMIN MENUSU

(function () {

    const menuItems = [

        {
            title: "Dashboard",
            href: "index.html"
        },

        {
            title: "Ürün Yönetimi",
            href: "products.html"
        },

        {
            title: "Sipariş Yönetimi",
            href: "orders.html"
        },

        {
            title: "Duyuru Yönetimi",
            href: "announcements.html"
        },

        {
            title: "Pilot Yönetimi",
            href: "drivers.html"
        },

        {
            title: "Şampiyona Puanları",
            href: "standings.html"
        },

        {
            title: "Yarış Takvimi Yönetimi",
            href: "calendar.html"
        },

        {
            title: "Kurumsal İçerikler",
            href: "corporate.html"
        },

        {
            title: "Gelen Mesajlar",
            href: "messages.html"
        }

    ];


    // ====================================
    // ORTAK MENUYU OLUSTUR
    // ====================================

    function createAdminMenu() {

        // Dashboard Tabler'in UL yapisini kullaniyor.
        // Diger sayfalarda normal NAV yapisi var.

        const menu = document.querySelector(
            "#adminMenu .navbar-nav, " +
            ".admin-sidebar nav, " +
            ".navbar-vertical .navbar-nav"
        );

        if (!menu) {

            console.warn(
                "APEX GRID admin menüsü bulunamadı."
            );

            return;

        }

        const isList = menu.tagName === "UL";

        const currentPage =
            window.location.pathname.split("/").pop()
            || "index.html";

        const fragment =
            document.createDocumentFragment();


        // ====================================
        // MENU BAGLANTISI OLUSTUR
        // ====================================

        function addLink(title, href, isLogout = false) {

            const link = document.createElement("a");

            link.href = href;

            link.className = "nav-link";

            link.textContent = title;


            // Aktif sayfayi isaretle.

            if (currentPage === href) {

                link.classList.add("active");

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            }


            // Cikis Yap butonu.

            if (isLogout) {

                link.classList.add("text-danger");

                link.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();

                        sessionStorage.removeItem(
                            "apexDemoAdmin"
                        );

                        window.location.replace(
                            "../index.html"
                        );

                    }
                );

            }


            // Tabler UL menusu.

            if (isList) {

                const listItem =
                    document.createElement("li");

                listItem.className = "nav-item";

                listItem.appendChild(link);

                fragment.appendChild(listItem);

            } else {

                // Diger admin sayfalarindaki NAV.

                fragment.appendChild(link);

            }

        }


        // ====================================
        // AYIRICI
        // ====================================

        function addSeparator() {

            const separator =
                document.createElement("hr");

            separator.className = "my-3";


            if (isList) {

                const listItem =
                    document.createElement("li");

                listItem.appendChild(separator);

                fragment.appendChild(listItem);

            } else {

                fragment.appendChild(separator);

            }

        }


        // ====================================
        // TUM SAYFALARI EKLE
        // ====================================

        menuItems.forEach(function (item) {

            addLink(item.title, item.href);

        });


        addSeparator();


        // KULLANICI SITESINE DON

        addLink(
            "← Kullanıcı Sitesine Dön",
            "../index.html"
        );


        // CIKIS YAP

        addLink(
            "Çıkış Yap",
            "../index.html",
            true
        );


        // ESKI MENUYU YENISIYLE DEGISTIR

        menu.replaceChildren(fragment);

    }


    // ====================================
    // SAYFA HAZIR OLUNCA CALISTIR
    // ====================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            createAdminMenu
        );

    } else {

        createAdminMenu();

    }

})();