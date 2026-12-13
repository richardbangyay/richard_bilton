# Richard Bilton

Personal website for Richard Bilton, entertainer. Plain static site (HTML, CSS, JS), no build step.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Adding photos and videos

All media is listed in `media.js`.

- **Photo:** add a large copy (about 1400px on the long side) and a small copy (`-sm`, about 640px) to `media/photos/`, then add a line to `PHOTOS`. The optional `pos` value (for example `"68% 40%"`) chooses which part of the photo the gallery tile shows.
- **Video:** add an `.mp4` (H.264) and an optional poster image to `media/videos/`, then add a line to `VIDEOS`. Add `vertical: true` for portrait phone clips. Entries with an empty `src` show as "coming soon".

## Still to fill in

Bio, location, styles, email, phone and Instagram are marked as placeholders in `index.html`. The booking form does not send anything yet.

## Hosting

Intended for Azure Static Web Apps: app location `/`, no API, no output location, no build.
