# Coffee House

A static, responsive showcase website for a fictional Budapest coffee house, created for the **Web Technologies 1** assignment.

- **Author:** Urbán Szabolcs
- **Neptun code:** V2WV3W
- **Course:** Web Technologies 1
- **Documentation date:** 2026-11-22

## Overview

The project consists of one main page and six subpages built with HTML5, CSS3, Bootstrap 5.3.3, JavaScript, and jQuery 3.7.1. It has no Node.js backend or server-side data storage.

The website includes a daily offer, tasting notes, a guest coupon QR code, menu cards, a product modal, a photo gallery, reservation and review forms, and opening hours. Submitted reservations and reviews are stored in browser `localStorage`.

## Run the Website

Open `index.html` in a modern browser, or serve the repository with a static web server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Bootstrap and jQuery are loaded from CDNs, so an internet connection is required for those assets.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Offers | `pages/offers.html` |
| Menu | `pages/menu.html` |
| Gallery | `pages/gallery.html` |
| Reservation | `pages/reservation.html` |
| Reviews | `pages/reviews.html` |
| Contact | `pages/contact.html` |

## Project Structure

```text
coffee_house/
├── index.html
├── documentation.docx
├── README.md
├── pages/
│   ├── offers.html
│   ├── menu.html
│   ├── gallery.html
│   ├── reservation.html
│   ├── reviews.html
│   └── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
```

The subpages use `../` to reach the shared CSS, JavaScript, and image files. Shared navigation and styling are reused across all pages.

## Features

### Home page

- Daily offer selected by the current day of the week
- Button for cycling to the next offer
- Add and delete tasting notes
- Show and hide a guest coupon QR code
- Responsive navigation and hero section

### Offers

- Three product categories shown as cards
- Ordered preparation steps
- Additional options, syrups, and dietary choices
- External specialty-coffee reference link

### Menu

- Seven products presented as animated cards
- Bootstrap modal with image, name, price, and description
- Summary table for category, package size, allergens, and price

### Gallery

- Six photos arranged in a responsive grid
- Consistent 4:3 image cropping
- Restartable staggered entrance animation

### Reservation

- Guest name, date, time, party size, and table preference
- Optional decoration color and special request
- Required terms acceptance
- Date and opening-hours validation
- Sunday and past dates are rejected
- Successful reservations remain in `localStorage`

### Reviews

- Optional guest name and required visit date
- Coffee, service, and atmosphere ratings from 1 to 5
- Recommendation choice
- Favorite-item checkboxes
- Minimum 10-character review text
- Review cards and the delete-all function use `localStorage`

### Contact

- Address, phone, email, and social links
- Opening hours table
- Link to the reservation page

## Technologies

- HTML5 semantic elements
- CSS3 variables and element, ID, class, and attribute selectors
- Bootstrap 5.3.3 responsive grid, navigation, and modal
- JavaScript and jQuery 3.7.1
- Browser `localStorage`

## Testing Summary

- Checked navigation and relative links across all pages
- Checked the current-day offer and its button
- Checked tasting-note creation and deletion
- Checked QR-coupon show/hide behavior
- Checked menu modal content and gallery animations
- Checked reservation validation for past dates, Sundays, and opening hours
- Checked review validation and browser storage

## Development History

I committed earlier experimental Node.js work before completing the final static implementation. The final project is intentionally static and does not require Node.js or a server-side backend.

## AI Usage Disclosure

I used AI minimally during development, mainly to quickly translate file, HTML attribute, CSS class, and JavaScript variable names from Hungarian to English and to clean up documentation formatting.

I reviewed, tested, and integrated the changes. The final implementation is my submitted work.

This is a test project for a fictional coffee house. It does not send form data to a server or provide email notifications.
