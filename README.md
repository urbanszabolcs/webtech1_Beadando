# Coffee House – statikus HTML-kiadás

Ez az ág a Coffee House bemutató weboldalának egyszerű, statikus változata. HTML5, CSS3 és böngészőoldali JavaScript/jQuery használatával működik; nincs benne Node.js backend, admin felület vagy szerveroldali adattárolás.

## Megnyitás

Nyisd meg az `index.html` fájlt egy modern böngészőben, vagy szolgálj ki minden fájlt egy statikus webszerverről. A Bootstrap és jQuery CDN-ről töltődik be, ezért ezekhez internetkapcsolat szükséges.

## Oldalak

| Oldal | Fájl |
|---|---|
| Főoldal | `index.html` |
| Kínálat | `pages/offers.html` |
| Étlap | `pages/menu.html` |
| Galéria | `pages/gallery.html` |
| Asztalfoglalás | `pages/reservation.html` |
| Vélemény | `pages/reviews.html` |
| Elérhetőségek | `pages/contact.html` |

## Űrlapok

Az asztalfoglalás űrlapja a böngészőben ellenőrzi a kötelező adatokat, a nyitvatpricetást és az időpontot. A sikeres foglalás részletei megjelennek az oldalon, és a böngésző `localStorage` tárhelyére mentődnek, így ugyanabban a böngészőben újratöltés után is megmpriceadnak.

A véleményűrlap beküldött kártyái azonnal megjelennek a listában, és a böngésző `localStorage` tárhelyére mentődnek, így ugyanabban a böngészőben újratöltés után is láthatók. Az „Összes vélemény törlése” gomb eltávolítja az összes helyben tárolt véleményt. A vélemények sem kerülnek szerverre, más böngészőben vagy eszközön nem osztódnak meg.

Az űrlapok adatai nem kerülnek szerverre, nem osztódnak meg más böngészővel vagy eszközzel, és nem küldenek e-mailes értesítést. A weboldal működéséhez nincs szükség backend szerverre.

Ez egy tesztcélú, kitalált kávéház weboldala, nem valódi vállalkozás.
