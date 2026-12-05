// APEX GRID - GELISMIS ISTATISTIKLER

(function () {

    if (!window.apexStandings) {
        return;
    }

    const main = document.querySelector("main");

    if (!main) {
        return;
    }

    const data = window.apexStandings.get();

    const drivers = window.apexStandings.ranked(
        data.drivers
    );

    const teams = window.apexStandings.ranked(
        data.teams
    );

    const leader = drivers[0];
    const second = drivers[1];
    const bestTeam = teams[0];

    const pointGap = leader && second
        ? leader.points - second.points
        : 0;

    const scoringDrivers = drivers.filter(
        driver => driver.points > 0
    ).length;


    // ====================================
    // ISTATISTIK ALANINI OLUSTUR
    // ====================================

    const section = document.createElement("section");

    section.className = "mt-5";

    section.id = "apexAdvancedStatistics";

    section.innerHTML = `

        <div class="mb-4">

            <p class="text-danger fw-bold">
                APEX GRID / CHAMPIONSHIP ANALYTICS
            </p>

            <h2 class="display-6 fw-bold">
                Şampiyona Analizi
            </h2>

            <p class="text-secondary">
                2026 sezonunun pilot ve takım
                puanlarına dayalı istatistikler.
            </p>

        </div>


        <div class="row row-cards mb-4">

            <div class="col-12 col-sm-6 col-xl-3">
                <div class="card apex-extra-card">
                    <div class="card-body">

                        <p class="text-secondary">
                            Şampiyona Lideri
                        </p>

                        <div class="apex-extra-value"
                             id="extraLeader">
                        </div>

                        <div class="text-danger fw-bold"
                             id="extraLeaderPoints">
                        </div>

                    </div>
                </div>
            </div>


            <div class="col-12 col-sm-6 col-xl-3">
                <div class="card apex-extra-card">
                    <div class="card-body">

                        <p class="text-secondary">
                            Lider Takım
                        </p>

                        <div class="apex-extra-value"
                             id="extraTeam">
                        </div>

                        <div class="text-danger fw-bold"
                             id="extraTeamPoints">
                        </div>

                    </div>
                </div>
            </div>


            <div class="col-12 col-sm-6 col-xl-3">
                <div class="card apex-extra-card">
                    <div class="card-body">

                        <p class="text-secondary">
                            Liderlik Puan Farkı
                        </p>

                        <div class="apex-extra-value"
                             id="extraGap">
                        </div>

                        <div class="text-secondary">
                            İlk iki pilot arasındaki fark
                        </div>

                    </div>
                </div>
            </div>


            <div class="col-12 col-sm-6 col-xl-3">
                <div class="card apex-extra-card">
                    <div class="card-body">

                        <p class="text-secondary">
                            Puan Alan Pilotlar
                        </p>

                        <div class="apex-extra-value"
                             id="extraScoring">
                        </div>

                        <div class="text-secondary">
                            Şampiyona sıralamasında
                        </div>

                    </div>
                </div>
            </div>

        </div>


        <div class="row row-cards">

            <div class="col-12 col-xl-6">

                <div class="card apex-extra-card h-100">

                    <div class="card-header">

                        <h3 class="card-title">
                            En Yüksek Puanlı 5 Pilot
                        </h3>

                    </div>

                    <div class="card-body"
                         id="extraDriverBars">
                    </div>

                </div>

            </div>


            <div class="col-12 col-xl-6">

                <div class="card apex-extra-card h-100">

                    <div class="card-header">

                        <h3 class="card-title">
                            En Yüksek Puanlı 5 Takım
                        </h3>

                    </div>

                    <div class="card-body"
                         id="extraTeamBars">
                    </div>

                </div>

            </div>

        </div>


        <div class="mt-4">

            <a href="standings.html"
               class="btn btn-outline-danger">

                Tüm Şampiyona Puanlarını Gör →

            </a>

            <p class="small text-secondary mt-3"
               id="extraUpdated">
            </p>

        </div>

    `;

    const container = main.querySelector(".container-xl") || main;

    container.appendChild(section);

    // ====================================
    // ISTATISTIK KARTLARI
    // ====================================

    function setText(id, value) {

        document.getElementById(id).textContent =
            String(value);

    }

    setText(
        "extraLeader",
        leader?.name || "—"
    );

    setText(
        "extraLeaderPoints",
        (leader?.points ?? 0) + " puan"
    );

    setText(
        "extraTeam",
        bestTeam?.name || "—"
    );

    setText(
        "extraTeamPoints",
        (bestTeam?.points ?? 0) + " puan"
    );

    setText(
        "extraGap",
        pointGap + " puan"
    );

    setText(
        "extraScoring",
        scoringDrivers + " pilot"
    );


    // ====================================
    // YATAY PUAN GRAFIKLERI
    // ====================================

    function renderBars(elementId, items) {

        const container =
            document.getElementById(elementId);

        container.replaceChildren();

        const topFive = items.slice(0, 5);

        const maxPoints = Math.max(
            1,
            ...topFive.map(item => item.points)
        );

        topFive.forEach(function (item, index) {

            const wrapper =
                document.createElement("div");

            wrapper.className = "apex-bar-item";


            const heading =
                document.createElement("div");

            heading.className =
                "d-flex justify-content-between gap-2 mb-2";


            const name =
                document.createElement("strong");

            name.textContent =
                (index + 1) + ". " + item.name;


            const points =
                document.createElement("span");

            points.className = "text-danger fw-bold";

            points.textContent =
                item.points + " puan";


            heading.appendChild(name);
            heading.appendChild(points);


            const track =
                document.createElement("div");

            track.className = "apex-bar-track";


            const bar =
                document.createElement("div");

            bar.className = "apex-bar-fill";

            bar.style.width =
                (item.points / maxPoints * 100) + "%";


            track.appendChild(bar);

            wrapper.appendChild(heading);
            wrapper.appendChild(track);

            container.appendChild(wrapper);

        });

    }


    renderBars(
        "extraDriverBars",
        drivers
    );

    renderBars(
        "extraTeamBars",
        teams
    );


    // ====================================
    // GUNCELLEME BILGISI
    // ====================================

    setText(
        "extraUpdated",
        "Puan verilerinin son güncellemesi: " +
        data.updatedAt +
        " · Veriler admin panelinden yönetilir."
    );

})();