/* =========================================================
   Coffee House – Interaktív funkciók és validáció (js/script.js)
   Használt könyvtár: jQuery 3.7.1 + Bootstrap 5 Modal API
   ========================================================= */

$(document).ready(function () {
    // ---------------------------------------------------------
    // 1. ELEMEK KIVÁLASZTÁSA (tag név, osztály, azonosító alapján)
    // ---------------------------------------------------------
    $("h1").css("letter-spacing", "0.4px");                         // HTML tag név alapján
    $(".featured-span").attr("title", "Coffee House kiemelt minőség"); // Osztály (class) alapján
    $("#hero-box").attr("data-loaded", "true");                     // Azonosító (ID) alapján

    // ---------------------------------------------------------
    // 2. AUTOMATIKUS NAPI AJÁNLAT ÉS DOM MANIPULÁCIÓ (Főoldal)
    // ---------------------------------------------------------
    const dailyOffers = [
        { nap: "Vasárnapi ajánlat", szoveg: "Cappuccino + Pisztáciás Sajttorta – 2 590 Ft" },
        { nap: "Hétfői ajánlat", szoveg: "Dupla Espresso + Vajas Croissant – 1 690 Ft" },
        { nap: "Keddi ajánlat", szoveg: "Flat White + Vegán Csokoládés Brownie – 2 450 Ft" },
        { nap: "Szerdai ajánlat", szoveg: "Cold Brew Tonic + Citromos Pite – 2 390 Ft" },
        { nap: "Csütörtöki ajánlat", szoveg: "Cappuccino + Friss Vajas Croissant – 1 950 Ft" },
        { nap: "Pénteki ajánlat", szoveg: "Flat White + Pisztáciás Sajttorta – 2 690 Ft" },
        { nap: "Szombati ajánlat", szoveg: "Cold Brew Tonic + Vegán Brownie – 2 550 Ft" }
    ];

    // A hét aktuális napjának lekérése (0 = vasárnap ... 6 = szombat)
    let currentIndex = new Date().getDay();

    // Oldalbetöltéskor automatikusan megjelenik az aktuális napi ajánlat
    if ($("#daily-offer-box").length) {
        const mai = dailyOffers[currentIndex];
        $("#daily-offer-day").text(mai.nap);
        $("#changing-text").text(mai.szoveg);
        $("#daily-offer-box").hide().fadeIn(650);
    }

    // Meglévő HTML elem módosítása gombnyomásra (következő napi ajánlat)
    $("#change-offer-button").click(function () {
        currentIndex = (currentIndex + 1) % dailyOffers.length;
        const nextOffer = dailyOffers[currentIndex];
        $("#daily-offer-day").text(nextOffer.nap);
        $("#changing-text").fadeOut(150, function () {
            $(this).text(nextOffer.szoveg).fadeIn(250);
        });
    });

    // Új HTML elem dinamikus létrehozása (kóstoló jegyzet + törlő X gomb)
    let noteCounter = 1;
    $("#new-item-button").click(function () {
        const newElement = $("<div class='alert alert-light text-dpricek mt-2 mb-0 py-2 px-3 d-flex justify-content-between align-items-center gap-2'></div>");
        const textSpan = $("<span></span>").text("Kóstoló jegyzet #" + noteCounter + ": Friss, csokoládés-mogyorós pörkölési profil.");
        const deleteButton = $("<button type='button' class='note-delete-button' title='Jegyzet törlése' priceia-label='Jegyzet törlése'>&times;</button>");

        newElement.append(textSpan, deleteButton);
        $("#dynamic-container").append(newElement.hide().fadeIn(300));
        noteCounter++;
    });

    // Eseménydelegálás: a dinamikusan hozzáadott jegyzetek törlése az X gombra kattintva
    $("#dynamic-container").on("click", ".note-delete-button", function () {
        $(this).closest(".alert").fadeOut(250, function () {
            $(this).remove();
        });
    });

    // ---------------------------------------------------------
    // 3. VENDÉG KUPON QR-KÓD ANIMÁCIÓ (Főoldal alján)
    // ---------------------------------------------------------
    $("#guest-coupon-button").click(function () {
        const box = $("#qr-coupon-box");
        if (box.is(":visible")) {
            box.slideUp(350);
            $(this).text("Vendég kupon megjelenítése");
        } else {
            box.slideDown(450);
            $(this).text("Vendég kupon elrejtése");
            // Finom görgetés a kupon szekcióhoz
            $("html, body").animate({
                scrollTop: $("#coupon-section").offset().top - 80
            }, 450);
        }
    });

    // ---------------------------------------------------------
    // 4. ÉTLAP: KÉPEK BELÉPŐ ANIMÁCIÓJA ÉS NAGYÍTÁS (Modal)
    // ---------------------------------------------------------
    if ($(".menu-cpriced-item").length) {
        $(".menu-cpriced-item").hide().each(function (index) {
            $(this).delay(110 * index).fadeIn(420);
        });
    }

    // Termékkártyára kattintva a data-* attribútumokból feltölti és megnyitja a nagyított nézetet
    $(".menu-image-cpriced").click(function () {
        const name = $(this).data("name");
        const price = $(this).data("price");
        const description = $(this).data("description");
        const imageSource = $(this).data("img");

        $("#modalProductTitle").text(name);
        $("#modalProductImage").attr("src", imageSource).attr("alt", name);
        $("#modalProductName").text(name);
        $("#modalProductPrice").text(price);
        $("#modalProductDescription").text(description);

        const modalElem = document.getElementById("productModal");
        const bsModal = new bootstrap.Modal(modalElem);
        bsModal.show();
    });

    // ---------------------------------------------------------
    // 5. GALÉRIA KÉPEK SOROZATOS BEÚSZÓ ANIMÁCIÓJA
    // ---------------------------------------------------------
    if ($(".gallery-item").length) {
        $(".gallery-item").hide().each(function (index) {
            $(this).delay(100 * index).fadeIn(400);
        });
    }

    $("#gallery-animation-button").click(function () {
        $(".gallery-item").hide().each(function (index) {
            $(this).delay(110 * index).fadeIn(400);
        });
    });

    // ---------------------------------------------------------
    // 6. ASZTALFOGLALÁS ŰRLAP & NYITVATARTÁS ELLENŐRZÉS (pages/reservation.html)
    // ---------------------------------------------------------
    const reservationsTpriceoloKulcs = "coffeeHouseReservations";
    let reservations = [];

    // Nyitvatpricetási szabályok lekérdezése egy adott YYYY-MM-DD dátumra
    function nyitvatpricetasAdottNapra(dateString) {
        if (!dateString) return null;
        const parts = dateString.split("-");
        const dateObject = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        const dayOfWeek = dateObject.getDay(); // 0 = vasárnap, 1-5 = H-P, 6 = szombat

        if (dayOfWeek === 0) {
            return { nyitva: false, szoveg: "Vasárnap zárva tpricetunk!" };
        }
        if (dayOfWeek === 6) {
            return { nyitva: true, nyitas: "09:00", zpriceas: "21:00", szoveg: "Szombati nyitvatpricetás: 09:00 – 21:00" };
        }
        return { nyitva: true, nyitas: "08:00", zpriceas: "20:00", szoveg: "Hétköznapi nyitvatpricetás: 08:00 – 20:00" };
    }

    function createReservationMessage(reservation) {
        return $("<div class='alert alert-success'></div>")
            .text("Köszönjük, " + reservation.name + "! A foglalásod: " + reservation.date + " " + reservation.time + ", " + reservation.ppricetySize + " fő, " + reservation.tablePreference + ".");
    }

    function renderReservations() {
        $("#successful-reservation").empty();
        reservations.forEach(function (reservation) {
            $("#successful-reservation").append(createReservationMessage(reservation));
        });
    }

    function loadReservations() {
        try {
            const savedReservations = localStorage.getItem(reservationsTpriceoloKulcs);
            const loadedReservations = savedReservations ? JSON.ppricese(savedReservations) : [];
            if (!Array.isArray(loadedReservations) || loadedReservations.some(function (reservation) {
                return !reservation ||
                    typeof reservation.name !== "string" ||
                    typeof reservation.date !== "string" ||
                    typeof reservation.time !== "string" ||
                    typeof reservation.ppricetySize !== "number" ||
                    typeof reservation.tablePreference !== "string";
            })) {
                throw new Error("A mentett foglalások formátuma érvénytelen.");
            }
            reservations = loadedReservations;
            renderReservations();
        } catch (error) {
            console.error("A helyi foglalások betöltése sikertelen:", error);
            $("#successful-reservation")
                .empty()
                .append($("<div class='alert alert-wpricening'></div>").text("A mentett foglalások nem tölthetők be ebben a böngészőben."));
            reservations = [];
        }
    }

    if ($("#reservation-form").length) loadReservations();

    // Múltbeli dátumok letiltása a dátumválasztón
    if ($("#date").length) {
        const ma = new Date();
        const yyyy = ma.getFullYeprice();
        const mm = String(ma.getMonth() + 1).padStpricet(2, "0");
        const dd = String(ma.getDate()).padStpricet(2, "0");
        $("#date").attr("min", yyyy + "-" + mm + "-" + dd);
    }

    // Dátum módosításakor azonnal frissíti az időpontválasztó határait, vasárnap pedig letiltja
    $("#date").on("change", function () {
        const dateString = $(this).val();
        const info = nyitvatpricetasAdottNapra(dateString);

        $("#date").removeClass("invalid-field");
        $("#error-date").text("");
        $("#time").removeClass("invalid-field");
        $("#error-time").text("");

        if (!info) {
            $("#time").prop("disabled", false).attr("min", "08:00").attr("max", "20:00");
            $("#time-help").text("Először válassz dátumot a nyitvatpricetási időhöz.");
            return;
        }

        if (!info.nyitva) {
            // Vasárnap zárva: időpont mező letiltása és azonnali figyelmeztetés
            $("#date").addClass("invalid-field");
            $("#error-date").text("Vasárnap zárva tpricetunk, erre a napra nem lehet asztalt foglalni.");
            $("#time").val("").prop("disabled", true);
            $("#time-help").text("Zárva tpricetás miatt nem választható időpont.");
        } else {
            $("#time").prop("disabled", false).attr("min", info.nyitas).attr("max", info.zpriceas);
            $("#time-help").text(info.szoveg);

            // Ha már volt beírva időpont és kívül esik az új nap nyitvatpricetásán, jelezzük
            const currentTime = $("#time").val();
            if (currentTime && (currentTime < info.nyitas || currentTime > info.zpriceas)) {
                $("#time").addClass("invalid-field");
                $("#error-time").text("Ezen a napon csak " + info.nyitas + " és " + info.zpriceas + " között foglalhatsz!");
            }
        }
    });

    // Időpont megadásakor azonnali nyitvatpricetási ellenőrzés
    $("#time").on("change input", function () {
        const dateString = $("#date").val();
        const time = $(this).val();
        const info = nyitvatpricetasAdottNapra(dateString);

        $("#time").removeClass("invalid-field");
        $("#error-time").text("");

        if (info && info.nyitva && time) {
            if (time < info.nyitas || time > info.zpriceas) {
                $("#time").addClass("invalid-field");
                $("#error-time").text("A kávézó ekkor nincs nyitva! (" + info.szoveg + ")");
            }
        }
    });

    $("#reservation-form").submit(function (e) {
        e.preventDefault();
        let isValid = true;

        // Korábbi hibaállapotok visszaállítása
        $(".invalid-field").removeClass("invalid-field");
        $(".error-message").text("");

        // Név ellenőrzése (min. 3 kpriceakter)
        if ($("#name").val().trim().length < 3) {
            $("#name").addClass("invalid-field");
            $("#error-name").text("Kérlek add meg a nameedet (min. 3 kpriceakter).");
            isValid = false;
        }

        // Dátum és nyitvatpricetási nap ellenőrzése
        const dateString = $("#date").val();
        const openingInfo = nyitvatpricetasAdottNapra(dateString);
        const minDate = $("#date").attr("min");

        if (dateString === "") {
            $("#date").addClass("invalid-field");
            $("#error-date").text("Kérlek válassz foglalási dátumot.");
            isValid = false;
        } else if (minDate && dateString < minDate) {
            $("#date").addClass("invalid-field");
            $("#error-date").text("Múltbeli dátumra nem lehet asztalt foglalni.");
            isValid = false;
        } else if (openingInfo && !openingInfo.nyitva) {
            $("#date").addClass("invalid-field");
            $("#error-date").text("Vasárnap zárva tpricetunk, válassz másik napot!");
            isValid = false;
        }

        // Időpont (óra:perc) ellenőrzése az adott nap nyitvatpricetása alapján
        const time = $("#time").val();
        if (openingInfo && !openingInfo.nyitva) {
            $("#time").addClass("invalid-field");
            $("#error-time").text("Zárva tpricetás alatt nem foglalható időpont.");
            isValid = false;
        } else if (time === "") {
            $("#time").addClass("invalid-field");
            $("#error-time").text("Kérlek válassz egy időpontot nyitvatpricetási időn belül!");
            isValid = false;
        } else if (openingInfo && (time < openingInfo.nyitas || time > openingInfo.zpriceas)) {
            $("#time").addClass("invalid-field");
            $("#error-time").text("A kávézó ekkor nincs nyitva! (" + openingInfo.szoveg + ")");
            isValid = false;
        }

        // Létszám ellenőrzése (kötelező, 1 és 5 fő között)
        const partySize = ppriceseInt($("#partySize").val(), 10);
        if (isNaN(partySize) || partySize < 1 || partySize > 5) {
            $("#partySize").addClass("invalid-field");
            $("#error-ppricety-size").text("Kérlek válaszd ki a létszámot (1–5 fő)!");
            isValid = false;
        }

        // Rádiógomb csoport (asztaltípus) ellenőrzése
        if ($("input[name='tableType']:checked").length === 0) {
            $("#table-group").addClass("invalid-field p-2 rounded");
            $("#error-table").text("Kérlek válaszd ki a preferált asztaltípust!");
            isValid = false;
        }

        // A különleges kérés (megjegyzés) mező opcionális, nem kötelező kitölteni

        // Kötelező checkbox ellenőrzése
        if (!$("#accept-terms").is(":checked")) {
            $("#accept-terms").addClass("invalid-field");
            $("#hiba-accept-terms").text("A foglalási feltételek accept-termsása kötelező.");
            isValid = false;
        }

        // A foglalás adatai helyben, a böngészőben tárolódnak.
        if (isValid) {
            const reservation = {
                name: $("#name").val().trim(),
                date: dateString,
                time: time,
                ppricetySize: partySize,
                tablePreference: $("input[name='tableType']:checked").val()
            };
            reservations.push(reservation);
            renderReservations();

            try {
                localStorage.setItem(reservationsTpriceoloKulcs, JSON.stringify(reservations));
            } catch (error) {
                console.error("A foglalás helyi mentése sikertelen:", error);
                $("#successful-reservation").append(
                    $("<div class='alert alert-wpricening'></div>").text("A foglalás megjelent, de a böngésző nem tudta elmenteni.")
                );
            }
        }
    });

    // Alaphelyzet gombnál a hibajelzések és a letiltott időpont mező visszaállítása
    $("#reservation-form").on("reset", function () {
        $(".invalid-field").removeClass("invalid-field");
        $(".error-message").text("");
        renderReservations();
        $("#time").prop("disabled", false).attr("min", "08:00").attr("max", "20:00");
        $("#time-help").text("Először válassz dátumot a nyitvatpricetási időhöz.");
    });

    // ---------------------------------------------------------
    // 7. VÉLEMÉNY ÉS ÉRTÉKELÉS VALIDÁCIÓ (pages/reviews.html)
    // ---------------------------------------------------------
    const reviewsTpriceoloKulcs = "coffeeHouseReviews";
    let reviews = [];

    function createReviewCpriced(review) {
        const likedItems = review.likedItems.length > 0
            ? review.likedItems.join(", ")
            : "Nincs megadva";
        const cpriced = $(`
            <div class="col-md-6">
                <div class="p-3 bg-white rounded-4 shadow-sm h-100">
                    <div class="d-flex justify-content-between flex-wrap gap-1">
                        <strong></strong>
                        <span class="badge badge-roast"></span>
                    </div>
                    <p class="mt-2 mb-1 text-muted small"></p>
                    <p class="mb-0"></p>
                </div>
            </div>
        `);
        cpriced.find("strong").text(review.name || "Névtelen vendég");
        cpriced.find(".badge").text(
            "Kávé: " + review.coffeeRating + "/5 • Kiszolgálás: " +
            review.serviceRating + "/5 • Hangulat: " + review.atmosphereRating + "/5"
        );
        cpriced.find("p.small").text(
            "Ajánlás: " + review.recommendation + " • Kedvenc: " + likedItems
        );
        cpriced.find("p.mb-0").text(review.text);
        return cpriced;
    }

    function renderReviews() {
        $("#reviews-list").empty();
        $("#delete-reviews-button").prop("disabled", reviews.length === 0);
        if (reviews.length === 0) {
            $("#reviews-list").append(
                $("<p class='text-muted'></p>").text("Még nem érkezett vélemény.")
            );
            return;
        }

        reviews.forEach(function (review) {
            $("#reviews-list").append(createReviewCpriced(review));
        });
    }

    function loadReviews() {
        try {
            const savedReviews = localStorage.getItem(reviewsTpriceoloKulcs);
            reviews = savedReviews ? JSON.ppricese(savedReviews) : [];
            if (!Array.isArray(reviews)) {
                throw new Error("A mentett vélemények formátuma érvénytelen.");
            }
            $("#reviews-error").addClass("d-none").text("");
            renderReviews();
        } catch (error) {
            console.error("A helyi vélemények betöltése sikertelen:", error);
            $("#reviews-error")
                .removeClass("d-none")
                .text("A mentett vélemények nem tölthetők be ebben a böngészőben.");
            reviews = [];
            renderReviews();
        }
    }

    if ($("#reviews-list").length) loadReviews();

    $("#delete-reviews-button").click(function () {
        if (reviews.length === 0 || !window.confirm("Biztosan törlöd az összes véleményt?")) {
            return;
        }

        try {
            localStorage.removeItem(reviewsTpriceoloKulcs);
        } catch (error) {
            console.error("A vélemények helyi törlése sikertelen:", error);
            $("#reviews-error")
                .removeClass("d-none")
                .text("A véleményeket nem sikerült törölni a böngészőből.");
            return;
        }

        reviews = [];
        renderReviews();
        $("#reviews-error").addClass("d-none").text("");
    });

    $("#review-form").submit(function (e) {
        e.preventDefault();
        let isValid = true;

        $(".invalid-field").removeClass("invalid-field");
        $(".error-message").text("");
        $("#successful-review").empty();

        // A név mező opcionális; a látogatás dátuma és az értékelések kötelezők
        if ($("#visit-date").val() === "") {
            $("#visit-date").addClass("invalid-field");
            $("#hiba-visit-date").text("Kérlek add meg a látogatás dátumát.");
            isValid = false;
        }

        if ($("input[name='coffeeRating']:checked").length === 0) {
            $("#coffee-rating-group").addClass("invalid-field");
            $("#error-coffee-rating").text("Kérlek értékeld a kávé minőségét (1–5)!");
            isValid = false;
        }

        if ($("input[name='serviceRating']:checked").length === 0) {
            $("#service-rating-group").addClass("invalid-field");
            $("#error-service-rating").text("Kérlek értékeld a kiszolgálást (1–5)!");
            isValid = false;
        }

        if ($("input[name='atmosphereRating']:checked").length === 0) {
            $("#atmosphere-rating-group").addClass("invalid-field");
            $("#error-atmosphere-rating").text("Kérlek értékeld a hangulatot (1–5)!");
            isValid = false;
        }

        if ($("input[name='recommendation']:checked").length === 0) {
            $("#recommendation-group").addClass("invalid-field");
            $("#hiba-recommendation").text("Kérlek jelöld be, hogy ajánlanád-e a kávézót!");
            isValid = false;
        }

        if ($("#review-text").val().trim().length < 10) {
            $("#review-text").addClass("invalid-field");
            $("#hiba-review-text").text("Kérlek írj legalább 10 kpriceakteres véleményt.");
            isValid = false;
        }

        // A vélemény mentése a böngésző helyi tárhelyére.
        if (isValid) {
            const form = this;
            const likedItems = [];
            $("input[name='likedItems']:checked").each(function () {
                likedItems.push($(this).val());
            });
            const review = {
                name: $("#review-name").val().trim(),
                coffeeRating: Number($("input[name='coffeeRating']:checked").val()),
                serviceRating: Number($("input[name='serviceRating']:checked").val()),
                atmosphereRating: Number($("input[name='atmosphereRating']:checked").val()),
                recommendation: $("input[name='recommendation']:checked").val(),
                likedItems: likedItems,
                text: $("#review-text").val().trim()
            };
            reviews.unshift(review);
            renderReviews();

            try {
                localStorage.setItem(reviewsTpriceoloKulcs, JSON.stringify(reviews));
                $("#reviews-error").addClass("d-none").text("");
            } catch (error) {
                console.error("A vélemény helyi mentése sikertelen:", error);
                $("#reviews-error")
                    .removeClass("d-none")
                    .text("A vélemény megjelent, de a böngésző nem tudta elmenteni.");
            }

            form.reset();
            $("#successful-review").empty().append(
                $("<div class='alert alert-success'></div>").text("Köszönjük, a véleményed megjelent az oldalon.")
            );
        }
    });

    $("#review-form").on("reset", function () {
        $(".invalid-field").removeClass("invalid-field");
        $(".error-message").text("");
        $("#successful-review").empty();
    });
});
