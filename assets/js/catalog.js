// APEX GRID - ORTAK URUN KATALOGU

(function () {

    const defaultProducts = [
        {
            id: "tshirt",
            name: "APEX Racing T-Shirt",
            category: "Tişört",
            price: 649,
            description: "Yarış kültüründen ilham alan sportif tişört.",
            features: [
                "Kumaş: Pamuk karışımı",
                "Renk: Siyah / Kırmızı",
                "Bedenler: S, M, L, XL"
            ]
        },
        {
            id: "hoodie",
            name: "APEX Motorsport Hoodie",
            category: "Sweatshirt",
            price: 1299,
            description: "Motor sporlarından ilham alan sweatshirt.",
            features: [
                "Kumaş: Pamuk ve polyester",
                "Renk: Siyah",
                "Bedenler: S, M, L, XL"
            ]
        },
        {
            id: "cap",
            name: "APEX Racing Cap",
            category: "Aksesuar",
            price: 399,
            description: "Sportif yarış temalı şapka.",
            features: [
                "Malzeme: Pamuklu kumaş",
                "Renk: Siyah / Kırmızı",
                "Beden: Ayarlanabilir"
            ]
        }
    ];


    // ADMIN PANELINDEKI URUNLERI OKU

    function getProducts() {

        try {

            const saved = localStorage.getItem("apexProducts");

            if (saved === null) {
                return defaultProducts;
            }

            const products = JSON.parse(saved);

            return Array.isArray(products)
                ? products
                : defaultProducts;

        } catch (error) {

            console.error("Ürünler okunamadı:", error);

            return defaultProducts;

        }

    }


    // FIYAT BICIMI

    function formatPrice(price) {

        return Number(price).toLocaleString("tr-TR") + " TL";

    }


    // URUN RENGI

    function getVisualClass(product) {

        if (product.id === "tshirt" || product.category === "Tişört") {
            return "tshirt";
        }

        if (product.id === "hoodie" || product.category === "Sweatshirt") {
            return "hoodie";
        }

        if (product.id === "cap" || product.category === "Aksesuar") {
            return "cap";
        }

        return "hoodie";

    }


    // GORSEL ALANI YAZISI

    function getVisualText(product) {

        if (product.id === "tshirt") {
            return "APEX / TEE";
        }

        if (product.id === "hoodie") {
            return "APEX / HOODIE";
        }

        if (product.id === "cap") {
            return "APEX / CAP";
        }

        return "APEX / " +
            String(product.category || "ÜRÜN").toLocaleUpperCase("tr-TR");

    }


    // HTML ELEMENTI OLUSTUR

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;

    }


    // ANA SAYFADAKI SLIDER

    function renderSlider(products) {

        const slider = document.getElementById("productSlider");

        if (!slider) {
            return;
        }

        const sliderInner = slider.querySelector(".carousel-inner");

        const indicators = slider.querySelector(".carousel-indicators");

        if (!sliderInner) {
            return;
        }

        sliderInner.replaceChildren();

        if (indicators) {
            indicators.replaceChildren();
        }


        if (products.length === 0) {

            sliderInner.appendChild(
                createElement(
                    "div",
                    "alert alert-info",
                    "Şu anda katalogda ürün bulunmuyor."
                )
            );

            slider.querySelectorAll(
                ".carousel-control-prev, .carousel-control-next"
            ).forEach(function (button) {
                button.classList.add("d-none");
            });

            return;

        }


        products.forEach(function (product, index) {

            const item = createElement(
                "div",
                index === 0
                    ? "carousel-item active"
                    : "carousel-item"
            );

            const link = createElement("a", "product-slide");

            link.href =
                "pages/product-detail.html?id=" +
                encodeURIComponent(product.id);


            const content = createElement(
                "div",
                "product-slide-content"
            );

            content.appendChild(
                createElement(
                    "p",
                    "text-danger fw-bold",
                    "APEX COLLECTION"
                )
            );

            content.appendChild(
                createElement("h3", "", product.name)
            );

            content.appendChild(
                createElement("p", "", product.description)
            );

            content.appendChild(
                createElement("strong", "", formatPrice(product.price))
            );

            content.appendChild(
                createElement("span", "product-link", "Ürünü İncele →")
            );


            const visual = createElement(
                "div",
                "product-slide-image " + getVisualClass(product),
                getVisualText(product)
            );


            link.appendChild(content);
            link.appendChild(visual);

            item.appendChild(link);

            sliderInner.appendChild(item);


            // SLIDER GOSTERGELERI

            if (indicators) {

                const indicator = document.createElement("button");

                indicator.type = "button";

                indicator.setAttribute(
                    "data-bs-target",
                    "#productSlider"
                );

                indicator.setAttribute(
                    "data-bs-slide-to",
                    index
                );

                indicator.setAttribute(
                    "aria-label",
                    (index + 1) + ". ürünü göster"
                );

                if (index === 0) {

                    indicator.classList.add("active");

                    indicator.setAttribute(
                        "aria-current",
                        "true"
                    );

                }

                indicators.appendChild(indicator);

            }

        });


        // TEK URUN VARSA KONTROL OKLARINI GIZLE

        slider.querySelectorAll(
            ".carousel-control-prev, .carousel-control-next"
        ).forEach(function (button) {

            button.classList.toggle(
                "d-none",
                products.length < 2
            );

        });

    }


    // URUN DETAY SAYFASI

    function renderProductDetail(products) {

        const detail = document.getElementById("productDetail");

        if (!detail) {
            return;
        }

        const params = new URLSearchParams(window.location.search);

        const productId = params.get("id");

        const product = products.find(function (item) {
            return String(item.id) === productId;
        });


        if (!product) {

            detail.classList.add("d-none");

            document.getElementById("productNotFound")
                .classList.remove("d-none");

            return;

        }


        document.getElementById("productName").textContent =
            product.name;

        document.getElementById("productDescription").textContent =
            product.description;

        document.getElementById("productPrice").textContent =
            formatPrice(product.price);

        document.getElementById("productVisualText").textContent =
            getVisualText(product);

        document.getElementById("productVisual").classList.add(
            getVisualClass(product)
        );


        const featureList =
            document.getElementById("productFeatures");

        featureList.replaceChildren();

        const features = Array.isArray(product.features)
            ? product.features
            : [];

        features.forEach(function (feature) {

            const li = document.createElement("li");

            li.textContent = feature;

            featureList.appendChild(li);

        });


        document.title = product.name + " | APEX GRID";

    }


    // ADMIN DASHBOARD URUN TABLOSU

    function renderAdminDashboard(products) {

        const productCount = document.querySelector(
            ".admin-stat-card .h1"
        );

        const productTable = document.querySelector(
            ".card-table tbody"
        );

        if (!productCount || !productTable) {
            return;
        }


        productCount.textContent = products.length;

        productTable.replaceChildren();


        products.forEach(function (product) {

            const row = document.createElement("tr");

            const nameCell = createElement(
                "td",
                "",
                product.name
            );

            const priceCell = createElement(
                "td",
                "",
                formatPrice(product.price)
            );

            row.appendChild(nameCell);
            row.appendChild(priceCell);

            productTable.appendChild(row);

        });

    }


    // SAYFAYA GORE CALISTIR

    window.apexGetProducts = getProducts;
    const products = getProducts();

    renderSlider(products);

    renderProductDetail(products);

    renderAdminDashboard(products);

})();