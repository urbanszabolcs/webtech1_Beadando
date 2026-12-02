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
        { day: "Vasárnapi ajánlat", text: "Cappuccino + Pisztáciás Sajttorta – 2 590 Ft" },
        { day: "Hétfői ajánlat", text: "Dupla Espresso + Vajas Croissant – 1 690 Ft" },
        { day: "Keddi ajánlat", text: "Flat White + Vegán Csokoládés Brownie – 2 450 Ft" },
        { day: "Szerdai ajánlat", text: "Cold Brew Tonic + Citromos Pite – 2 390 Ft" },
        { day: "Csütörtöki ajánlat", text: "Cappuccino + Friss Vajas Croissant – 1 950 Ft" },
        { day: "Pénteki ajánlat", text: "Flat White + Pisztáciás Sajttorta – 2 690 Ft" },
        { day: "Szombati ajánlat", text: "Cold Brew Tonic + Vegán Brownie – 2 550 Ft" }
    ];

    // A hét aktuális napjának lekérése (0 = vasárnap ... 6 = szombat)
    let currentIndex = new Date().getDay();

    // Oldalbetöltéskor automatikusan megjelenik az aktuális napi ajánlat
    if ($("#daily-offer-box").length) {
        const todayOffer = dailyOffers[currentIndex];
        $("#daily-offer-day").text(todayOffer.day);
        $("#changing-text").text(todayOffer.text);
        $("#daily-offer-box").hide().fadeIn(650);
    }

    // Meglévő HTML elem módosítása gombnyomásra (következő napi ajánlat)
    $("#change-offer-button").click(function () {
        currentIndex = (currentIndex + 1) % dailyOffers.length;
        const nextOffer = dailyOffers[currentIndex];
        $("#daily-offer-day").text(nextOffer.day);
        $("#changing-text").fadeOut(150, function () {
            $(this).text(nextOffer.text).fadeIn(250);
        });
    });

    // Új HTML elem dinamikus létrehozása (kóstoló jegyzet + törlő X gomb)
    let noteCounter = 1;
    $("#new-item-button").click(function () {
        const newElement = $("<div class='alert alert-light text-dark mt-2 mb-0 py-2 px-3 d-flex justify-content-between align-items-center gap-2'></div>");
        const textSpan = $("<span></span>").text("Kóstoló jegyzet #" + noteCounter + ": Friss, csokoládés-mogyorós pörkölési profil.");
        const deleteButton = $("<button type='button' class='note-delete-button' title='Jegyzet törlése' aria-label='Jegyzet törlése'>&times;</button>");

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
    if ($(".menu-card-item").length) {
        $(".menu-card-item").hide().each(function (index) {
            $(this).delay(110 * index).fadeIn(420);
        });
    }

    // Termékkártyára kattintva a data-* attribútumokból feltölti és megnyitja a nagyított nézetet
    $(".menu-image-card").click(function () {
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
    const reservationsStorageKey = "coffeeHouseReservations";
    let reservations = [];

    // Nyitvatartási szabályok lekérdezése egy adott YYYY-MM-DD dátumra
    function openingHoursForDate(dateString) {
        if (!dateString) return null;
        const parts = dateString.split("-");
        const dateObject = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        const dayOfWeek = dateObject.getDay(); // 0 = vasárnap, 1-5 = H-P, 6 = szombat

        if (dayOfWeek === 0) {
            return { isOpen: false, text: "Vasárnap zárva tartunk!" };
        }
        if (dayOfWeek === 6) {
            return { isOpen: true, openingTime: "09:00", closingTime: "21:00", text: "Szombati nyitvatartás: 09:00 – 21:00" };
        }
        return { isOpen: true, openingTime: "08:00", closingTime: "20:00", text: "Hétköznapi nyitvatartás: 08:00 – 20:00" };
    }

    function createReservationMessage(reservation) {
        return $("<div class='alert alert-success'></div>")
            .text("Köszönjük, " + reservation.name + "! A foglalásod: " + reservation.date + " " + reservation.time + ", " + reservation.partySize + " fő, " + reservation.tablePreference + ".");
    }

    function renderReservations() {
        $("#successful-reservation").empty();
        reservations.forEach(function (reservation) {
            $("#successful-reservation").append(createReservationMessage(reservation));
        });
    }

    function loadReservations() {
        try {
            const savedReservations = localStorage.getItem(reservationsStorageKey);
            const loadedReservations = savedReservations ? JSON.parse(savedReservations) : [];
            if (!Array.isArray(loadedReservations) || loadedReservations.some(function (reservation) {
                return !reservation ||
                    typeof reservation.name !== "string" ||
                    typeof reservation.date !== "string" ||
                    typeof reservation.time !== "string" ||
                    typeof reservation.partySize !== "number" ||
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
                .append($("<div class='alert alert-warning'></div>").text("A mentett foglalások nem tölthetők be ebben a böngészőben."));
            reservations = [];
        }
    }

    if ($("#reservation-form").length) loadReservations();

    // Múltbeli dátumok letiltása a dátumválasztón
    if ($("#date").length) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const dd = String(today.getDate()).padStart(2, "0");
        $("#date").attr("min", yyyy + "-" + mm + "-" + dd);
    }

    // Dátum módosításakor azonnal frissíti az időpontválasztó határait, vasárnap pedig letiltja
    $("#date").on("change", function () {
        const dateString = $(this).val();
        const info = openingHoursForDate(dateString);

        $("#date").removeClass("invalid-field");
        $("#error-date").text("");
        $("#time").removeClass("invalid-field");
        $("#error-time").text("");

        if (!info) {
            $("#time").prop("disabled", false).attr("min", "08:00").attr("max", "20:00");
            $("#time-help").text("Először válassz dátumot a nyitvatartási időhöz.");
            return;
        }

        if (!info.isOpen) {
            // Vasárnap zárva: időpont mező letiltása és azonnali figyelmeztetés
            $("#date").addClass("invalid-field");
            $("#error-date").text("Vasárnap zárva tartunk, erre a napra nem lehet asztalt foglalni.");
            $("#time").val("").prop("disabled", true);
            $("#time-help").text("Zárva tartás miatt nem választható időpont.");
        } else {
            $("#time").prop("disabled", false).attr("min", info.openingTime).attr("max", info.closingTime);
            $("#time-help").text(info.text);

            // Ha már volt beírva időpont és kívül esik az új day nyitvatartásán, jelezzük
            const currentTime = $("#time").val();
            if (currentTime && (currentTime < info.openingTime || currentTime > info.closingTime)) {
                $("#time").addClass("invalid-field");
                $("#error-time").text("Ezen a napon csak " + info.openingTime + " és " + info.closingTime + " között foglalhatsz!");
            }
        }
    });

    // Időpont megadásakor azonnali nyitvatartási ellenőrzés
    $("#time").on("change input", function () {
        const dateString = $("#date").val();
        const time = $(this).val();
        const info = openingHoursForDate(dateString);

        $("#time").removeClass("invalid-field");
        $("#error-time").text("");

        if (info && info.isOpen && time) {
            if (time < info.openingTime || time > info.closingTime) {
                $("#time").addClass("invalid-field");
                $("#error-time").text("A kávézó ekkor nincs isOpen! (" + info.text + ")");
            }
        }
    });

    $("#reservation-form").submit(function (e) {
        e.preventDefault();
        let isValid = true;

        // Korábbi hibaállapotok visszaállítása
        $(".invalid-field").removeClass("invalid-field");
        $(".error-message").text("");

        // Név ellenőrzése (min. 3 karakter)
        if ($("#name").val().trim().length < 3) {
            $("#name").addClass("invalid-field");
            $("#error-name").text("Kérlek add meg a nevedet (min. 3 karakter).");
            isValid = false;
        }

        // Dátum és nyitvatartási day ellenőrzése
        const dateString = $("#date").val();
        const openingInfo = openingHoursForDate(dateString);
        const minDate = $("#date").attr("min");

        if (dateString === "") {
            $("#date").addClass("invalid-field");
            $("#error-date").text("Kérlek válassz foglalási dátumot.");
            isValid = false;
        } else if (minDate && dateString < minDate) {
            $("#date").addClass("invalid-field");
            $("#error-date").text("Múltbeli dátumra nem lehet asztalt foglalni.");
            isValid = false;
        } else if (openingInfo && !openingInfo.isOpen) {
            $("#date").addClass("invalid-field");
            $("#error-date").text("Vasárnap zárva tartunk, válassz másik napot!");
            isValid = false;
        }

        // Időpont (óra:perc) ellenőrzése az adott day nyitvatartása alapján
        const time = $("#time").val();
        if (openingInfo && !openingInfo.isOpen) {
            $("#time").addClass("invalid-field");
            $("#error-time").text("Zárva tartás alatt nem foglalható időpont.");
            isValid = false;
        } else if (time === "") {
            $("#time").addClass("invalid-field");
            $("#error-time").text("Kérlek válassz egy időpontot nyitvatartási időn belül!");
            isValid = false;
        } else if (openingInfo && (time < openingInfo.openingTime || time > openingInfo.closingTime)) {
            $("#time").addClass("invalid-field");
            $("#error-time").text("A kávézó ekkor nincs isOpen! (" + openingInfo.text + ")");
            isValid = false;
        }

        // Létszám ellenőrzése (kötelező, 1 és 5 fő között)
        const partySize = parseInt($("#partySize").val(), 10);
        if (isNaN(partySize) || partySize < 1 || partySize > 5) {
            $("#partySize").addClass("invalid-field");
            $("#error-party-size").text("Kérlek válaszd ki a létszámot (1–5 fő)!");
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
            $("#error-accept-terms").text("A foglalási feltételek elfogadása kötelező.");
            isValid = false;
        }

        // A foglalás adatai helyben, a böngészőben tárolódnak.
        if (isValid) {
            const reservation = {
                name: $("#name").val().trim(),
                date: dateString,
                time: time,
                partySize: partySize,
                tablePreference: $("input[name='tableType']:checked").val()
            };
            reservations.push(reservation);
            renderReservations();

            try {
                localStorage.setItem(reservationsStorageKey, JSON.stringify(reservations));
            } catch (error) {
                console.error("A foglalás helyi mentése sikertelen:", error);
                $("#successful-reservation").append(
                    $("<div class='alert alert-warning'></div>").text("A foglalás megjelent, de a böngésző nem tudta elmenteni.")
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
        $("#time-help").text("Először válassz dátumot a nyitvatartási időhöz.");
    });

    // ---------------------------------------------------------
    // 7. VÉLEMÉNY ÉS ÉRTÉKELÉS VALIDÁCIÓ (pages/reviews.html)
    // ---------------------------------------------------------
    const reviewsStorageKey = "coffeeHouseReviews";
    let reviews = [];

    function createReviewCard(review) {
        const likedItems = review.likedItems.length > 0
            ? review.likedItems.join(", ")
            : "Nincs megadva";
        const card = $(`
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
        card.find("strong").text(review.name || "Névtelen vendég");
        card.find(".badge").text(
            "Kávé: " + review.coffeeRating + "/5 • Kiszolgálás: " +
            review.serviceRating + "/5 • Hangulat: " + review.atmosphereRating + "/5"
        );
        card.find("p.small").text(
            "Ajánlás: " + review.recommendation + " • Kedvenc: " + likedItems
        );
        card.find("p.mb-0").text(review.text);
        return card;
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
            $("#reviews-list").append(createReviewCard(review));
        });
    }

    function loadReviews() {
        try {
            const savedReviews = localStorage.getItem(reviewsStorageKey);
            reviews = savedReviews ? JSON.parse(savedReviews) : [];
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
            localStorage.removeItem(reviewsStorageKey);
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
            $("#error-visit-date").text("Kérlek add meg a látogatás dátumát.");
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
            $("#error-recommendation").text("Kérlek jelöld be, hogy ajánlanád-e a kávézót!");
            isValid = false;
        }

        if ($("#review-text").val().trim().length < 10) {
            $("#review-text").addClass("invalid-field");
            $("#error-review-text").text("Kérlek írj legalább 10 karakteres véleményt.");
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
                localStorage.setItem(reviewsStorageKey, JSON.stringify(reviews));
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
