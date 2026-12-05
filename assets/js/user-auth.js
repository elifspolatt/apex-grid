// ==========================================
// APEX GRID - DEMO KULLANICI HESAP SISTEMI
// ==========================================

(function () {

    const USERS_KEY = "apexDemoUsers";
    const SESSION_KEY = "apexDemoUser";


    // =====================================
    // KULLANICILARI OKU
    // =====================================

    function getUsers() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(USERS_KEY) || "[]"
            );

            return Array.isArray(saved) ? saved : [];

        } catch (error) {

            console.error(
                "Kullanıcılar okunamadı:",
                error
            );

            return [];

        }

    }


    // =====================================
    // E-POSTAYI DUZENLE
    // =====================================

    function normalizeEmail(email) {

        return String(email || "")
            .trim()
            .toLowerCase();

    }


    // =====================================
    // YENI DEMO UYELIK
    // =====================================

    function register(name, email) {

        name = String(name || "").trim();

        email = normalizeEmail(email);

        if (name.length < 2) {

            throw new Error(
                "Adınız en az 2 karakter olmalıdır."
            );

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            throw new Error(
                "Geçerli bir e-posta adresi girin."
            );

        }

        const users = getUsers();

        const existingUser = users.find(
            user => user.email === email
        );

        if (existingUser) {

            throw new Error(
                "Bu e-posta ile zaten demo hesap oluşturulmuş."
            );

        }

        const user = {

            id: String(Date.now()),

            name: name,

            email: email,

            createdAt: new Date().toISOString()

        };

        users.push(user);

        localStorage.setItem(
            USERS_KEY,
            JSON.stringify(users)
        );

        sessionStorage.setItem(
            SESSION_KEY,
            JSON.stringify(user)
        );

        return user;

    }


    // =====================================
    // DEMO GIRIS
    // =====================================

    function login(email) {

        email = normalizeEmail(email);

        const users = getUsers();

        const user = users.find(
            item => item.email === email
        );

        if (!user) {

            throw new Error(
                "Bu e-posta ile kayıtlı demo hesap bulunamadı."
            );

        }

        sessionStorage.setItem(
            SESSION_KEY,
            JSON.stringify(user)
        );

        return user;

    }


    // =====================================
    // AKTIF KULLANICI
    // =====================================

    function getCurrentUser() {

        try {

            const saved = sessionStorage.getItem(
                SESSION_KEY
            );

            if (!saved) {
                return null;
            }

            const sessionUser = JSON.parse(saved);

            const user = getUsers().find(
                item => item.email === sessionUser.email
            );

            return user || null;

        } catch (error) {

            return null;

        }

    }


    // =====================================
    // CIKIS YAP
    // =====================================

    function logout() {

        sessionStorage.removeItem(SESSION_KEY);

    }


    // =====================================
    // SIPARISI KULLANICIYA BAGLA
    // =====================================

    function linkOrder(order) {

        const user = getCurrentUser();

        if (
            !user ||
            !order ||
            typeof order !== "object"
        ) {

            return order;

        }

        order.customerEmail = user.email;

        order.customerName = user.name;

        return order;

    }


    // =====================================
    // DISARIYA AC
    // =====================================

    window.apexUserAuth = {

        getUsers: getUsers,

        register: register,

        login: login,

        logout: logout,

        getCurrentUser: getCurrentUser,

        linkOrder: linkOrder

    };

})();