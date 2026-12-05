// APEX GRID - DEMO SEPET SISTEMI

(function () {

    const CART_KEY = "apexCart";

    // SEPETI OKU

    function getCart() {

        try {

            const saved = localStorage.getItem(CART_KEY);

            const parsed = saved ? JSON.parse(saved) : [];

            return Array.isArray(parsed) ? parsed : [];

        } catch (error) {

            console.error("Sepet okunamadı:", error);

            return [];

        }

    }


    // SEPETI KAYDET

    function saveCart(cart) {

        try {

            localStorage.setItem(
                CART_KEY,
                JSON.stringify(cart)
            );

            return true;

        } catch (error) {

            console.error("Sepet kaydedilemedi:", error);

            return false;

        }

    }


    // GUNCEL URUNLERI OKU

    function getProducts() {

        if (typeof window.apexGetProducts === "function") {
            return window.apexGetProducts();
        }

        return [];

    }


    function formatPrice(price) {

        return Number(price).toLocaleString("tr-TR") + " TL";

    }


    // ==========================================
    // URUN DETAYINDAN SEPETE EKLE
    // ==========================================

    const addButton =
        document.getElementById("addToCartButton");

    if (addButton) {

        const params = new URLSearchParams(
            window.location.search
        );

        const productId = params.get("id");

        const product = getProducts().find(function (item) {

            return String(item.id) === productId;

        });

        const sizeGroup =
            document.getElementById("sizeGroup");

        const sizeSelect =
            document.getElementById("productSize");

        const quantityInput =
            document.getElementById("productQuantity");

        const result =
            document.getElementById("cartResult");


        if (product) {

            const needsSize =
                product.category === "Tişört" ||
                product.category === "Sweatshirt";

            // Aksesuarlarda beden secimini gizle.
            sizeGroup.hidden = !needsSize;

            addButton.addEventListener("click", function () {

                const quantity = Number(quantityInput.value);

                if (
                    !Number.isInteger(quantity) ||
                    quantity < 1 ||
                    quantity > 10
                ) {

                    result.className =
                        "alert alert-danger mt-3";

                    result.textContent =
                        "Lütfen 1 ile 10 arasında adet seçin.";

                    return;

                }

                const size = needsSize
                    ? sizeSelect.value
                    : "Standart";

                const cart = getCart();

                // Ayni urun ve bedenden varsa adedini artir.
                const existing = cart.find(function (item) {

                    return String(item.id) === String(product.id) &&
                           item.size === size;

                });

                if (existing) {

                    existing.quantity =
                        Number(existing.quantity) + quantity;

                } else {

                    cart.push({
                        id: String(product.id),
                        size: size,
                        quantity: quantity
                    });

                }

                if (!saveCart(cart)) {

                    result.className =
                        "alert alert-danger mt-3";

                    result.textContent =
                        "Ürün sepete eklenemedi.";

                    return;

                }

                result.className =
                    "alert alert-success mt-3";

                result.textContent =
                    product.name + " sepete eklendi!";

            });

        }

    }


    // ==========================================
    // SEPET SAYFASI
    // ==========================================

    const cartRows =
        document.getElementById("cartRows");

    if (cartRows) {

        const checkoutButton =
            document.getElementById("checkoutButton");

        const cartTotal =
            document.getElementById("cartTotal");

        const cartCount =
            document.getElementById("cartCount");

        const emptyCart =
            document.getElementById("emptyCart");

        const cartTable =
            document.getElementById("cartTable");


        function createCell(text) {

            const cell = document.createElement("td");

            cell.textContent = String(text);

            return cell;

        }


        function renderCart() {

            const cart = getCart();

            const products = getProducts();

            cartRows.replaceChildren();

            let total = 0;
            let count = 0;


            cart.forEach(function (item, index) {

                const product = products.find(function (p) {

                    return String(p.id) === String(item.id);

                });

                const quantity = Number(item.quantity);

                const row = document.createElement("tr");


                // URUN ADI

                const productCell =
                    document.createElement("td");

                const name =
                    document.createElement("div");

                name.className = "fw-bold";

                name.textContent = product
                    ? product.name
                    : "Katalogdan kaldırılmış ürün";

                const size =
                    document.createElement("div");

                size.className = "text-secondary small";

                size.textContent = "Beden: " + item.size;

                productCell.appendChild(name);
                productCell.appendChild(size);

                row.appendChild(productCell);


                // BIRIM FIYAT

                const price = product
                    ? Number(product.price)
                    : 0;

                row.appendChild(
                    createCell(product ? formatPrice(price) : "—")
                );


                // ADET

                const quantityCell =
                    document.createElement("td");

                const quantityField =
                    document.createElement("input");

                quantityField.type = "number";
                quantityField.min = "1";
                quantityField.max = "99";
                quantityField.value = quantity;
                quantityField.className = "form-control";
                quantityField.style.width = "85px";

                quantityField.setAttribute(
                    "aria-label",
                    name.textContent + " adedi"
                );

                quantityField.addEventListener(
                    "change",
                    function () {

                        const newQuantity =
                            Number(quantityField.value);

                        if (
                            !Number.isInteger(newQuantity) ||
                            newQuantity < 1 ||
                            newQuantity > 99
                        ) {

                            alert("Adet 1 ile 99 arasında olmalıdır.");

                            renderCart();

                            return;

                        }

                        const updatedCart = getCart();

                        updatedCart[index].quantity = newQuantity;

                        if (saveCart(updatedCart)) {
                            renderCart();
                        }

                    }
                );

                quantityCell.appendChild(quantityField);

                row.appendChild(quantityCell);


                // ARA TOPLAM

                const subtotal = price * quantity;

                row.appendChild(
                    createCell(product ? formatPrice(subtotal) : "—")
                );

                if (product) {
                    total += subtotal;
                }

                count += quantity;


                // SIL

                const actionCell =
                    document.createElement("td");

                const removeButton =
                    document.createElement("button");

                removeButton.type = "button";

                removeButton.className =
                    "btn btn-outline-danger btn-sm";

                removeButton.textContent = "Sil";

                removeButton.addEventListener(
                    "click",
                    function () {

                        const updatedCart = getCart();

                        updatedCart.splice(index, 1);

                        if (saveCart(updatedCart)) {
                            renderCart();
                        }

                    }
                );

                actionCell.appendChild(removeButton);

                row.appendChild(actionCell);


                cartRows.appendChild(row);

            });


            cartTotal.textContent = formatPrice(total);

            cartCount.textContent = count;


            // SEPET BOSSA

            const isEmpty = cart.length === 0;

            emptyCart.classList.toggle("d-none", !isEmpty);

            cartTable.classList.toggle("d-none", isEmpty);

            if (checkoutButton) {

                checkoutButton.classList.toggle(
                "d-none",
                isEmpty
            );

}

        }


        renderCart();

    }

})();