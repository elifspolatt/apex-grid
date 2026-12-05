// APEX GRID - DEMO SIPARIS SISTEMI

(function () {

    const ORDER_KEY = "apexOrders";
    const CART_KEY = "apexCart";

    const statuses = [
        "Yeni",
        "Hazırlanıyor",
        "Tamamlandı",
        "İptal Edildi"
    ];


    // KAYITLI SIPARISLERI OKU

    function getOrders() {

        try {

            const saved = localStorage.getItem(ORDER_KEY);

            const orders = saved ? JSON.parse(saved) : [];

            return Array.isArray(orders) ? orders : [];

        } catch (error) {

            console.error("Siparişler okunamadı:", error);

            return [];

        }

    }


    // SIPARISLERI KAYDET

    function saveOrders(orders) {

        localStorage.setItem(
            ORDER_KEY,
            JSON.stringify(orders)
        );

    }


    // SEPETI OKU

    function getCart() {

        try {

            const saved = localStorage.getItem(CART_KEY);

            const cart = saved ? JSON.parse(saved) : [];

            return Array.isArray(cart) ? cart : [];

        } catch (error) {

            return [];

        }

    }


    // SIPARIS OLUSTUR

    function createOrder(customer) {

        // Giris yapan demo kullaniciyi kontrol et
        const activeUser =
            window.apexUserAuth &&
            typeof window.apexUserAuth.getCurrentUser === "function"
                ? window.apexUserAuth.getCurrentUser()
                : null;

        // Kullanici giris yapmissa hesap bilgilerini kullan
        const name = String(
            activeUser?.name || customer.name || ""
        ).trim();

        const email = String(
            activeUser?.email || customer.email || ""
        ).trim().toLowerCase();

        const address = String(customer.address || "").trim();

        const note = String(customer.note || "").trim();

        if (!name || !email || !address) {

            throw new Error(
                "Lütfen zorunlu alanların tamamını doldurun."
            );

        }

        const cart = getCart();

        if (cart.length === 0) {

            throw new Error(
                "Sepetiniz boş. Önce ürün ekleyin."
            );

        }

        if (typeof window.apexGetProducts !== "function") {

            throw new Error(
                "Ürün kataloğuna erişilemedi."
            );

        }

        const products = window.apexGetProducts();


        // Siparis anindaki urun bilgilerini sakla.
        // Fiyat sonradan degisse bile eski siparis korunur.

        const items = cart.map(function (cartItem) {

            const product = products.find(function (p) {

                return String(p.id) === String(cartItem.id);

            });

            if (!product) {

                throw new Error(
                    "Sepette artık katalogda bulunmayan " +
                    "bir ürün var. Sepetinizi kontrol edin."
                );

            }

            const quantity = Number(cartItem.quantity);
            const price = Number(product.price);

            if (
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 99 ||
                !Number.isFinite(price) ||
                price < 0
            ) {

                throw new Error(
                    "Sepette geçersiz ürün bilgisi bulunuyor."
                );

            }

            return {

                id: String(product.id),

                name: String(product.name),

                size: String(cartItem.size || "Standart"),

                quantity: quantity,

                price: price,

                subtotal: price * quantity

            };

        });


        const total = items.reduce(function (sum, item) {

            return sum + item.subtotal;

        }, 0);


        const order = {

            id:
                "AG-" +
                Date.now().toString(36).toUpperCase() +
                "-" +
                Math.random().toString(36)
                    .slice(2, 6).toUpperCase(),

            createdAt: new Date().toISOString(),

            customer: {
                name: name,
                email: email,
                address: address,
                note: note
            },

            items: items,

            total: total,

            status: "Yeni"

        };


        const orders = getOrders();

        orders.unshift(order);

        // Önce siparişi kaydet.
        saveOrders(orders);

        // Kayıt başarılıysa sepeti temizle.
        localStorage.removeItem(CART_KEY);

        return order;

    }


    // SIPARIS DURUMUNU DEGISTIR

    function updateStatus(orderId, newStatus) {

        if (!statuses.includes(newStatus)) {
            return false;
        }

        const orders = getOrders();

        const order = orders.find(function (item) {

            return item.id === orderId;

        });

        if (!order) {
            return false;
        }

        order.status = newStatus;

        saveOrders(orders);

        return true;

    }


    // SIPARIS SIL

    function deleteOrder(orderId) {

        const orders = getOrders();

        const updated = orders.filter(function (item) {

            return item.id !== orderId;

        });

        if (updated.length === orders.length) {
            return false;
        }

        saveOrders(updated);

        return true;

    }


    // DIGER SAYFALARA AC

    window.apexOrders = {

        getOrders: getOrders,

        createOrder: createOrder,

        updateStatus: updateStatus,

        deleteOrder: deleteOrder,

        statuses: statuses

    };

})();