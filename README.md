# Cornell Mundial FC — Website

Static site for Cornell Mundial FC (club soccer at Cornell University). Replaces the old Weebly site at cornellmundialfc.weebly.com.

## Structure

Plain HTML/CSS/JS — no build step, no dependencies.

- `index.html` — home: hero, tryouts, info session, about, photo preview
- `team.html` — leadership, coaching staff, roster
- `schedule.html` — home field info + results by season
- `history.html` — "Past Seasons": season writeups (2010–present) + alumni by class
- `photos.html` — gallery with lightbox
- `community.html` — Antonio Tsialas equipment drive, Kick it for Kids, Mark von Bucher Memorial Tournament
- `alumni.html` — redirect stub to history.html#alumni (old URL kept alive)
- `contact.html` — contacts, sponsorship, locations
- `styles.css` / `site.js` — shared styles and behavior (mobile menu, lightbox)
- `assets/` — crest + photos (downloaded from the old site)

## Preview locally

```
python3 -m http.server 8077
# open http://localhost:8077
```

## Deploy (free options)

- **GitHub Pages**: push this repo to GitHub → Settings → Pages → deploy from `main`. Point the club domain at it if you get one.
- **Netlify / Vercel**: drag the folder in, or connect the repo. Zero config.

## Updating content

Everything is plain HTML — edit the file and redeploy:

- **Tryout dates**: `index.html` (the red band) and `contact.html` (Find Us).
- **Roster names**: `team.html` — replace the `TBA` cells.
- **New results**: `schedule.html` — copy an existing table row.
- **New season writeup**: `history.html` — copy a `<article class="season">` block.
- **Alumni additions**: `history.html`, the `#alumni` section.
