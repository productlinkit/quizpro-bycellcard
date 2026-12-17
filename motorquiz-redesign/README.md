# MotorQuiz Home redesign

This folder holds the MotorQuiz Home redesign. The changes are meant for the Laravel app (`quizy-bycell`), not for the
static mockups in this repository, and are kept here until they are moved to that app's repository.

## Contents

| Path | What it is |
|---|---|
| `laravel/` | The changed and new files of the Laravel app, at their paths in that repository |
| `laravel-changes.patch` | The same text changes as a unified diff against the extracted `staging` code (`quizy-bycell-staging.zip`) |
| `preview/` | A static preview of the pages, for looking at the design without PHP or a database |

## Laravel changes

New files:

- `public/theme/css/motorquiz-home.css`: all Home styles, scoped to `body.mq-home`, so no other page changes
- `public/img/motorquiz/home-bg.webp`: page background, portrait (phones)
- `public/img/motorquiz/home-bg-wide.webp`: page background, landscape (wide screens)
- `public/img/motorquiz/home-motorbike.webp`: prize art (motorbike on a podium with gifts)

Changed files:

- `resources/views/portal/home/index.blade.php`: `body_class` `mq-home`, loads `motorquiz-home.css` and the
  Poppins and Inter fonts, and puts the logo and the profile card in one row (`mq-home-top`)
- `resources/views/components/portal/qf-quick-play-card.blade.php`: three-line headline, the prize art with a glint
  and sparkles, and the weekly top 3 (`WeeklyStandings::top(3)`, read-only) with a "View Full Leaderboard" link
  to the Prize page (`lucky-draw.index`), which opens on the grand prize and then the weekly leaderboard, for
  guests too. This replaces the weekly prize strip.
- `resources/views/portal/lucky-draw/_prizes.blade.php`: the Grand Prize card shows the same prize art as Home
- `resources/views/portal/lucky-draw/_weekly.blade.php`, `resources/views/portal/leaderboard/index.blade.php`: the podium
  always shows places 1, 2 and 3; a place nobody holds yet is an empty step (grey avatar, "—"; on the Leaderboard
  page it keeps its cash prize). Home's top 3 likewise always has three rows.
- `public/theme/css/motorquiz.css`: styles for those empty podium places (`.mq-pod.is-empty`, appended at the end),
  and the podium steps fixed: the 3D lid on top of each step made it look doubled, so it is gone and the top edge
  is thinner; the step numbers no longer get cut off
- `lang/en/portal.php`, `lang/km/portal.php`: `home.hero_play_quiz`, `home.hero_win_motorbike`,
  `home.hero_every_week`, `home.view_full_leaderboard`

No controller, model, route, migration or config changed. The form, Play/Subscribe button logic and play allowance
work as before.

Points to review:

- Home and the Prize page no longer show the CMS grand prize picture. The CMS prize name is still used (alt text,
  Prize card title).
- Home no longer shows the weekly cash amounts ($50/$30/$20); they stay on the Prize page.
- The Khmer strings were not written by a native speaker and need checking.
- Home scrolls, and the Play Now button floats just above the bottom nav (`position: fixed`), with a soft fade
  behind it. The card's entrance animation is off on Home, since a transformed card would move the fixed button.
- The Blade files were not rendered (no PHP was available); the layout was checked in the static preview only.

To apply: copy `laravel/` over the Laravel repository root, or run `git apply laravel-changes.patch` there and copy
the three `.webp` files (a patch does not carry binary files).

## Preview

```
cd motorquiz-redesign/preview
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000. Pages are served from folders, so open `/prize/`, `/shop/` and so on, not the
HTML files directly.

All preview pages are in Khmer (`km`, the app's default language).

- `index.html`: the new Home
- `prize/`, `shop/`, `login/`: saved from the staging server as a guest (17 Dec 2026), pointed at local assets
- `leaderboard/`: built from `leaderboard/index.blade.php` with sample players
- `login/verify/`, `profile/`: a dummy login. Any number of 8 or more digits and any code log in, and the state is
  kept in the browser (`_preview/auth.js`). The Account page follows the profile design that was supplied.
- `theme/` and `img/` are copies of the Laravel app's `public/theme` and `public/img`.

## Deploying the preview on Vercel

In Vercel: Add New, Project, import `productlinkit/quizpro-bycellcard`, then set:

- Root Directory: `motorquiz-redesign/preview`
- Framework Preset: Other (no build command, no install command, output directory left empty)

Every push to `feature/motorquiz-redesign` then gets its own preview URL. `preview/vercel.json` adds a trailing
slash to folder URLs (`/prize` goes to `/prize/`). The live preview is at https://motorquiz-preview.vercel.app
(Vercel project `motorquiz-preview`, deployed from this folder with the Vercel CLI).
