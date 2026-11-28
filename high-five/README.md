# High Five — offline Android poker practice

Version 0.4.0 adds private-code internet rooms and a ZIP download. It applies the green-and-gold Clubhouse design throughout, adds Pip from Pocket Aces, direct hand selection with a central Tie button, and signed automatic content updates. It retains four comparison games alongside the original hand builder. Content revision 6 adds Table Reader: choose 2–9 players and a flop, turn, river or mixed board. These learning games compare the cards currently showing; they do not simulate betting.

## Games

| Game | What you do | What it teaches |
| --- | --- | --- |
| Five-card Faceoff | Pick Hand A, Hand B, or Tie | Standard high hand rankings |
| Kicker Detective | Compare hands of the same type | Pair ranks, side cards, flush comparisons, wheel straights, ties |
| Hold'em Showdown | Read two private cards per side plus a shared board | Best five out of seven, playing the board, kickers |
| Omaha Showdown | Read five private cards per side plus a shared board | Exactly two private and three shared cards |
| Table Reader | Choose the strongest player(s) among 2–9 hands with 3–5 shared cards | Current made hands, draws versus made hands, kickers and shared winners; solo only |
| Find your Five | Pick the strongest legal five yourself | Original Omaha/Hold'em hand-building exercise |

Comparison games are available solo or with two Android phones over Bluetooth. Each player answers the same question independently. Correct answers earn one point; there is no timer or speed bonus. Each match has ten rounds. Answers stay private until both players lock in, then both see the result and explanations. Solo practice reveals the result immediately after the answer is checked. Relevant deciding ranks are highlighted when the two hands have the same category.

Find your Five keeps its original scoring: one point for finding an optimal legal five-card hand, plus one for beating the opponent's chosen hand. A showdown tie earns no win point; each player may still earn the best-selection point. The solo practice opponent always chooses an optimal hand in this mode.

## Install and play

1. Install the same 0.4.0 APK on both Android phones (Android 8 or newer). It updates 0.1.0/0.2.0/0.3.0 in place using the same package and signing key.
2. Pair the phones once using Android Bluetooth settings.
3. Open High Five on both. Set your names. One selects a game and taps Host; the other taps Join and chooses the paired phone.
4. Allow Nearby devices when Android asks. After enabling airplane mode, turn Bluetooth back on where airline rules permit it.
5. Tap the whole Hand A or Hand B panel, or Tie between them, then lock your answer. The host deals the next question when both people are ready.

Choose Practise on my own for immediate offline play without Bluetooth. Tap the free-standing Pip above the bottom toolbar for context-sensitive hints, the ten hand rankings with examples, a kicker lesson, result explanations, update status, and a link to Pocket Aces. Pip uses bundled explanations and needs no AI/API connection. The link opens the installed Pocket Aces Android app when present, otherwise its existing website. Learning progress is not synced between the two apps.

## Rules

- Standard high-hand rankings, full kicker comparisons, ace-low straights, no wrapped straights, and no suit precedence.
- 5-card Omaha uses exactly two of five private cards plus three shared cards.
- Hold'em uses any five from two private cards plus five shared cards, including the board alone.
- A royal flush is an ace-high straight flush.
- Comparison questions use one physical 52-card deck: cards never occur twice within a question.
- Category-based construction, random ranks/suits/card order/side assignment, and curated shared-board scenarios give practice beyond ordinary random-deal frequencies. These are training examples, not odds simulations.

## Implementation

Native Android Activity with bundled offline HTML/CSS/JavaScript. No accounts or game-server dependencies. Internet permission supports the signed-content updater and optional online rooms; solo play, Bluetooth, hints and rankings remain offline. Bluetooth uses secure paired RFCOMM sockets with newline-delimited JSON (maximum 16 KiB). Protocol version 2 requires compatible protocol-2 versions on both phones. A mismatched peer receives an update message when its hello is observed.

The host owns deals and scoring, validates guest messages against the match and round, and ignores invalid, stale, and duplicate submissions. Comparison snapshots include both question hands but withhold submitted answers and the solution until reveal. Hand-builder snapshots withhold opponent private cards and selections until reveal.

Only BLUETOOTH_CONNECT is requested at runtime on Android 12+; older Android uses legacy Bluetooth permissions. The app lists already-paired devices and opens system settings for pairing. It does not scan or require location. Disconnections stop progression and require a fresh match. The last result remains visible while the app stays open; process death does not restore a match.

## Build and verification

Run `python3 build.py`. Set `HIGH_FIVE_SDK` to a directory with `ecj.jar`, the Android platform at `android-35/android.jar`, and build-tools at `android-15/` (the SDK archive's root directory name, not an API level). Java 17+ and keytool are needed. No Gradle or Android support libraries are used. The build/release scripts need Python cryptography to read the private signing store. The private `signing/` directory is retained for compatible updates; keep it private and backed up.

Run:

- `node tests/poker.test.js`
- `node tests/compare.test.js`
- `node tests/session.test.js`
- `node tests/quiz-session.test.js`
- `node tests/table-practice.test.js`
- `node tests/pip-drag.test.js`

See VALIDATION.md for what was checked and the remaining device checks. Physical Bluetooth, Android dialogs, installation, and visual layout need actual-phone verification. Browser visual QA covers 320, 390 and 412 px phone widths with a simulated Android toolbar.

## Rule references

- https://www.pokerstars.com/poker/games/omaha/5-card/
- https://www.pokerstars.com/poker/games/holdem/
- https://developer.android.com/develop/connectivity/bluetooth/connect-bluetooth-devices
- https://developer.android.com/develop/connectivity/bluetooth/bt-permissions

## Automatic design and content updates

The native app checks the signed `high-five/update.json` in this repository on startup/foreground, throttled to once per 30 minutes, on reconnecting online, or through Pip → App & design updates → Check now. The update envelope contains base64 payload bytes and a SHA256-with-RSA signature verified using the embedded public key. The signed payload declares a revision, minimum native version, protocol version, immutable bundle URL, SHA-256 hash and complete file list. Only pinned HTTPS repository paths are accepted; redirects, unsafe ZIP paths, missing/unexpected files and oversized downloads are rejected.

A complete verified release is staged atomically. It is applied at home, never during a hand or Bluetooth connection screen. The same local HTTPS origin preserves preferences across content versions. WebView resources are served only from the bundled or verified internal files, with a restrictive CSP and no remote pages receiving the native bridge. A startup watchdog and trial marker fall back to the last working content after a failed launch and reject that revision until a new one is published. The bundled app is always available as a restore option.

The 0.4.0 APK bundles revision 5; published content revision 8 adds Table Reader, more card padding and a free-standing, draggable Pip with toolbar and safe-area clearance. Pip remembers his relative position across launches and adjusts to screen size. Home uses an in-app leave confirmation compatible with Android WebView. Table Reader arranges the private hands above and below the shared middle on one felt table; Hold’em and Omaha Showdown place their board between Hand A and Hand B. Future design/game/hint changes can be shipped by bumping REVISION in `release.py`, signing a new ZIP with the retained private key, publishing the immutable release file and replacing update.json. Native feature changes still require a newly signed APK and Android's user-controlled installation. The updater reports a higher nativeVersion and offers its signed-manifest APK download through Pip.

Do not commit `signing/` or its password. `UpdateKey.java` is public verification material, not a credential. The private signing recovery archive is retained separately.

## Internet rooms (0.4.0)

Choose Play over the internet → Make a room, then send the eight-character code to the other player. They choose Join a room. The existing five games are supported; all scoring is done by the online server. Names, random hands, answers and scores are held for the two-hour room lifetime. Seat capabilities protect the room state; pending answers and private hand-builder cards are withheld. HTTP retries cannot double-score an answer or skip a round.

The dedicated High Five Clubhouse server is hosted separately at https://high-five-clubhouse.nikki0radz.chatgpt.site. Its source, migrations and tests are retained in its Sites source repository. Anonymous Android room requests require the lobby's sharing setting to permit guests; do not put a Sites owner sign-in bypass token into the APK.

If Android tries opening a downloaded attachment before it is saved, use High-Five-0.4.0-download.zip. Save it, open My Files → Downloads, extract it and tap the APK inside. Keep the existing app installed and choose Update. Both the APK and ZIP are released under high-five/releases/ in this repository.
