FRIX — WEBSITE
==============

What's inside
-------------
content.js              <-- EDIT THIS ONE. Menu, prices, landing-page picture & text,
                            branches, contact info, Instagram, story, FAQ, scrolling text.
index.html              The home page (no need to touch)
menu.html               The menu page, opened from "Menu" (no need to touch)
invest.html             The "Invest in Frix" page (text is under invest in content.js)
style.css               Colours, fonts and animations for both pages (no need to touch)
site.js                 Builds the page from content.js (no need to touch)
assets/food/            The photos in the home-page carousel (listed under gallery in content.js)
assets/                 hero-loop.mp4 (laptop video), hero-loop-mobile.mp4 (phone video),
                        hero-poster.jpg (still shown while it loads), mangifera.png

How to make a change
--------------------
1. Open content.js in any text editor (Notepad, TextEdit, VS Code).
2. Change the text between the quotes "...". Keep the quotes and commas.
3. Save, then refresh the website.
Empty quotes "" hide that thing on the site (for example a phone number you
don't want to show yet).

Common edits
------------
- Instagram:    contact.instagram  -> handle without the @, e.g. "frix.kerala"
                (adds a "Say hi" box, plus links in the footer)
- WhatsApp:     contact.whatsapp   -> number with country code, digits only, e.g. "919876543210"
- Branch info:  branches -> address, hours, phone and mapsLink (paste the Google Maps share link)
- New branch:   copy one { ... } block inside branches, paste it after a comma, edit it
- Prices/items: menu -> categories -> items
- Open tab:     menu.defaultCategory -> the tab that's open when the page loads
- Carousel photos: put a photo in assets/food/, then add it under gallery.items in content.js
- Hero video: replace assets/hero-loop.mp4 (laptop) and assets/hero-loop-mobile.mp4 (phone)
                (a PNG with a transparent background looks best)

Preview it
----------
Keep all the files together and double-click index.html. Fonts load from
Google Fonts, so you need an internet connection for the right fonts.
(The sheen that sweeps across the burger only shows once the site is online;
browsers block it when the file is opened straight from your computer.)

Put it online (free options)
----------------------------
- Netlify Drop: go to app.netlify.com/drop and drag the unzipped folder onto the page.
- GitHub Pages: upload the files to a repository and turn on Pages in its settings.
- Any web host: upload everything to the site's root folder.
To update a live site after editing content.js, upload the new content.js again.

story.html holds the full Our Story page; its text is under story in content.js.
