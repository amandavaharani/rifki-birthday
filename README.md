# Rifki Turns 29! — birthday website

This is a responsive one-page birthday website based on your 2-page Canva PDF. It uses the orange/green palette, cream background, colorful dots, bold birthday headline, and the birthday letter. The recipient is Rifki and the birthday is 30 December.

## Included photos
- `images/memory-01.webp` — triathlon photo
- `images/memory-02.webp` — city-view photo

The cover currently falls back to the first uploaded photo. You can add a dedicated portrait later as `images/cover.jpg`.

## Add more photos later
1. Copy each new photo into the `images` folder.
2. Rename it simply, e.g. `memory-03.jpg` or `memory-03.webp`.
3. Open `index.html`.
4. Copy one of the `<figure class="photo-card"> ... </figure>` blocks inside `<div class="gallery">`.
5. Change the image path and alt text, and edit the caption.
6. Save and refresh the browser.

Example:
```html
<figure class="photo-card">
  <img src="images/memory-03.jpg" alt="Our holiday photo">
  <figcaption><b>03</b> One of my favourite days.</figcaption>
</figure>
```
The gallery automatically lays out additional cards. For best results, use photos with a reasonably high resolution.

## Edit the birthday letter
The text in `index.html` follows the message in your Canva PDF. You can edit it directly inside `<article class="letter">`.

## Music
The music section currently links to a Spotify search for “Alamak” by Rizky Febian & Adrian Khalif. This avoids embedding the wrong recording. To get a direct Spotify player later, open the exact song in Spotify, choose Share → Embed song, and replace the search link with Spotify's official embed code.

## Preview locally
Open `index.html` in a browser, or open the folder in VS Code and use the Live Server extension.

## Publish free with GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the entire `images` folder.
3. Open Settings → Pages.
4. Choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
5. Use the URL GitHub Pages provides.

No backend or paid hosting is required.


## Music autoplay
The music section embeds the exact Spotify track “Alamak” by Rizky Febian & Adrian Khalif (track ID `1vkwlZncsYqFukl2Q7M6Fe`) and requests autoplay. Browsers commonly block autoplay with sound until the visitor interacts with the page, so the Spotify player remains visible for a one-tap start. Spotify may require sign-in.

## Cover design
The cover follows page 1 of the supplied Canva PDF: warm cream background, bold orange “RIFKI TURNS 29!” heading, extracted black-and-white portrait, blue polka-dot party hat, and floating green/orange/blue circles. The portrait asset `images/rifki-portrait.png` was extracted from the PDF.


## Updated cover image (Version 4)
The cover portrait now uses `images/rifki-cover.jpg`, cropped from the latest image you supplied. The party hat is part of that image, so there is no separate CSS hat overlay. To change the cover again, replace this file while keeping the same filename.
