# Wala Kelma - Maestro UI suite (Android)

App: `com.intcore.walakelma` (UAT). 50 flows covering every front-office story tested so far:
sign-in, Home, My account, Store and payment, New game setup, gameplay, the 5 hints, and tournaments.

> **Status: written, not yet run.** No phone was connected when the suite was written, so selectors come
> from the UAT run screenshots and findings (13-16 Dec 2026). Do the **first-run calibration** below
> before trusting a red result.

## Layout

```
maestro/
  config.yaml            workspace config: which folders run, which tags are skipped by default
  common/
    strings.js           every Arabic label the flows use, as a regex (one place to fix a label)
    config.js            test data: Google account, categories, team names, package, hint count
  subflows/              reusable steps, never run on their own
    launch.yaml          open app + load strings/config (every flow starts here)
    auth/                ensure_signed_in, sign_in_google
    navigation/          go_home, open_my_account, open_store, set_theme
    game/                start_new_game, pick_hints, open_tile, start_countdown,
                         reveal_and_award, play_question, play_full_game, leave_game
    tournament/          create_tournament, play_match
  flows/
    00-smoke/            1 quick health check
    01-auth/             UAU-001, UAU-002 (5)
    02-home/             HOM-001, GEN-001 (5)
    03-account/          UAU-002, UAU-004, STR-003 (8)
    04-store/            STR-001, STR-002, STR-003 (5)
    05-new-game/         NGM-001..004, GMP-001 (7)
    06-gameplay/         GMP-002..008 (7)
    07-hints/            HNT-002..006 (5)
    08-tournament/       TRN-001..007 (7)
  scripts/run.ps1        runs with a dated JUnit report under reports/
```

Flow names start with the story ID they check, so a failure points straight at the story.

## Tags

| Tag | Meaning | Runs by default |
|---|---|---|
| `smoke` | fast, read-only or 1 game used | yes |
| `regression` | the normal suite | yes |
| `negative`, `boundary`, `edge` | sub-labels on regression flows | yes |
| `long` | full games / full tournament (10-30+ min) | no |
| `payment` | uses the UAT checkout, creates purchases | no |
| `destructive` | deletes the signed-in account | no |
| `new-account` | needs a Google account that never signed in | no |

## Before the first run

1. Phone: USB debugging on, `adb devices` shows it, the UAT build installed and the Google account
   from `common/config.js` added to the phone.
2. Edit `common/config.js`: `googleAccount`, and `hintsPerTeam` = the admin "عدد القدرات" value.
3. The account needs packages with games left (most game flows use one game each).
4. No unfinished game or tournament is needed; the flows start new ones.
5. Categories adapt to the package: a package of N games holds up to N categories, and saved ones stay.
   The flows keep what the package already has, or tick the first unlocked one from `categories` in
   `config.js`. Only `05-new-game/choose_categories_limit` needs a fresh package with 6+ games.

## Running

```powershell
cd <this folder>
.\scripts\run.ps1 -Tags smoke
.\scripts\run.ps1                                         # default suite
.\scripts\run.ps1 -Tags long -IncludeExcluded             # full games and tournament
.\scripts\run.ps1 -Flow flows/04-store/buy_package_success.yaml
maestro test flows/06-gameplay/question_flow.yaml        # one flow, no report
maestro studio                                           # inspect the live screen to fix a selector
```

## First-run calibration (must do once)

These spots were written from screenshots, not from the live accessibility tree. Each is marked
`TODO(calibrate)` in the file. Open `maestro studio` on the matching screen and fix if needed:

| Where | What to check |
|---|---|
| `subflows/navigation/open_my_account.yaml` | account icon has no text - tapped by position `91%,10%`. Ask devs for a semantics label. |
| `subflows/game/open_tile.yaml` | used tiles reported as `enabled: false`; otherwise the full-game loop re-taps used tiles |
| `subflows/game/reveal_and_award.yaml` | `team1`/`team2` award taps by position (tournaments only) |
| `subflows/game/start_new_game.yaml` | text fields reached with `below: <label>` |
| `flows/05-new-game/hints_guide.yaml` | guide opens from the (i) icon beside "اختاروا ..." |
| `flows/07-hints/retry.yaml` etc. | unusable hints may not be reported as disabled (known HNT-002 finding) |
| `flows/08-tournament/*` | team-name fields tapped by their badge "1".."4"; "إنشاء الجدول" disabled state |

Labels: if the app shows a label differently (for example "التالي" vs "التالى"), fix it once in
`common/strings.js`. The regexes already accept both ي/ى endings and line breaks inside a label.

## Arabic typing

Maestro's `inputText` on Android may not type Arabic. That is why typed names in `config.js` are ASCII.
Tapping and asserting Arabic text works normally. Arabic-name cases (UAU-004 Arabic/mixed names) stay manual
until `inputText` is checked with one Arabic word on this phone.

## Known failures on the current UAT build (expected red)

| Flow | Reason |
|---|---|
| `02-home/create_tournament_opens_setup` | only if the build still shows "قريبًا" (HOM-001 Bug 1) |
| `04-store/close_checkout_without_paying` | app stays on "جارٍ تأكيد الدفع" (STR-002 Bug 1) |

## What is not automated here

QR scanning on a second phone, the Apple sign-in sheet, airplane-mode/network-drop cases, app update
and 7-day sign-in persistence, colour checks (screenshots are taken for review), and anything in the
admin panel. These stay in the manual sheets.
