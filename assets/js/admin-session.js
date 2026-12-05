(function () {

    // DEMO ADMIN OTURUM KONTROLÜ

    const isAdmin =
        sessionStorage.getItem("apexDemoAdmin") === "true";

    // Giriş yapılmamışsa login sayfasına yönlendir.

    if (!isAdmin) {

        window.location.replace("../pages/login.html");

        return;

    }


    // ÇIKIŞ YAP BUTONU

    function addLogoutButton() {

        const logoutLink = document.createElement("a");

        logoutLink.href = "../index.html";

        logoutLink.className = "nav-link text-danger";

        logoutLink.textContent = "Çıkış Yap";


        // Çıkış yapıldığında demo oturumunu sil.

        logoutLink.addEventListener("click", function (event) {

            event.preventDefault();

            sessionStorage.removeItem("apexDemoAdmin");

            window.location.replace("../index.html");

        });


        // Tabler admin menüsünü bul.

        const adminMenu = document.querySelector(
            ".admin-sidebar nav, .navbar-vertical .navbar-nav, aside .navbar-nav"
        );


        if (adminMenu) {

            // Tabler menüsü UL ise LI içinde ekle.

            if (adminMenu.tagName === "UL") {

                const listItem = document.createElement("li");

                listItem.className = "nav-item";

                listItem.appendChild(logoutLink);

                adminMenu.appendChild(listItem);

            } else {

                adminMenu.appendChild(logoutLink);

            }

        } else {

            console.warn(
                "Çıkış Yap butonu için admin menüsü bulunamadı."
            );

        }

    }


    // HTML yüklendiğinde butonu oluştur.

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            addLogoutButton
        );

    } else {

        addLogoutButton();

    }

})();