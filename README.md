# Coffee House – statikus HTML-kiadás

Ez az ág a Coffee House bemutató weboldalának egyszerű, statikus változata. HTML5, CSS3 és böngészőoldali JavaScript/jQuery használatával működik; nincs benne Node.js backend, admin felület vagy szerveroldali adattárolás.

## Megnyitás

Nyisd meg az `index.html` fájlt egy modern böngészőben, vagy szolgálj ki minden fájlt egy statikus webszerverről. A Bootstrap és jQuery CDN-ről töltődik be, ezért ezekhez internetkapcsolat szükséges.

## Oldalak

| Oldal | Fájl |
|---|---|
| Főoldal | `index.html` |
| Kínálat | `pages/kinalat.html` |
| Étlap | `pages/etlap.html` |
| Galéria | `pages/galeria.html` |
| Asztalfoglalás | `pages/foglalas.html` |
| Vélemény | `pages/velemeny.html` |
| Elérhetőségek | `pages/kapcsolat.html` |

## Űrlapok

Az asztalfoglalás űrlapja a böngészőben ellenőrzi a kötelező adatokat, a nyitvatartást és az időpontot, majd a foglalás részleteivel visszajelzést jelenít meg. A foglalás nem kerül szerverre vagy tartós böngészőtárhelyre, ezért az oldal újratöltése után nem marad meg.

A véleményűrlap beküldött kártyái azonnal megjelennek a listában, és a böngésző `localStorage` tárhelyére mentődnek, így ugyanabban a böngészőben újratöltés után is láthatók. Az „Összes vélemény törlése” gomb eltávolítja az összes helyben tárolt véleményt. A vélemények sem kerülnek szerverre, más böngészőben vagy eszközön nem osztódnak meg.

Az űrlapok nem küldenek e-mailes értesítést, és a weboldal működéséhez nincs szükség backend szerverre.

Ez egy tesztcélú, kitalált kávéház weboldala, nem valódi vállalkozás.
