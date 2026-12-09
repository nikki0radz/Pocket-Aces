# Pocket Aces 0.5.1

A beginner poker learning app with Pip. The Android APK includes every learning
page and opens directly without Google, ChatGPT or an API key.

## Learning and rewards

Home is an unlockable game map with today's lesson and quiz at the top. Four
chapters contain 12 playable stages and 29 short lessons:

1. Know your cards
2. Read the table
3. Follow a whole hand
4. Build stronger hands
5. Break a tie
6. Seats & starting bets
7. Read the chip action
8. Hands still growing
9. Chance without guesswork
10. The tournament story
11. Read a broadcast
12. Put it all together

This is a growing Hold’em foundation, with room for deeper strategy and variants.
The dictionary and table practice live in Learn, away from the Home map.

Each lesson teaches first, then checks every concept. Completing a lesson grants
progress, never a new card. Each stage ends in five mixed questions; every idea
must be answered correctly to unlock the next stage and award one random unused
card. A wrong answer uses a different example. Correct checkpoint answers survive
closing the app. Rewards are saved and never re-drawn by replay or daily quizzes.
The first new collection reward is a random number card; later draws include
faces and aces. This foundation offers 12 stage rewards toward the 52-card goal.

The `pocket-aces-v1` storage key and native app-assets origin remain unchanged.
Migration preserves older completed lessons and previously earned cards, including
legacy aces. Older progress is not automatically treated as a stage-quiz pass.
New milestone-policy saves cannot create extra rewards for individual lessons.

## My Deck

Collected cards appear first in pages of eight. Four suit tabs each show a compact
13-card overview, so users do not scroll through 52 empty slots. Collected cards
open a detail showing the stage or older lesson that earned them.

## Settings and reminders

Settings is always visible in bottom navigation and the header gear. Light, dark
and system themes are saved locally and apply to native status/navigation bars.
Gentle motion remains available. Design tools are opened from Settings; freeze,
notes, persistence and JSON export remain available without a permanent toolbar.

The APK has separate opt-in lesson and quiz reminders, each with a local time.
Permission is requested in context, and permission/channel state is displayed.
A test button sends a real Android notification. Reminders use inexact daily
AlarmManager alarms, reschedule after firing, reboot, app update, time changes
and time-zone changes. Local-clock scheduling handles daylight saving. Completed
tasks and duplicate notifications are suppressed for that day. Android battery
management can delay delivery. Force-stopped apps need reopening; no exact-alarm
or battery-optimisation exemption is requested. Users can change notification
sound/visibility in Android's notification settings.

Notification taps open the learning path or daily quiz. Daily quizzes contain
five questions by default, with a ten-question choice in Settings. Sessions save
correct answers and retry different examples after mistakes. A day is complete
only when all questions have been answered correctly. They use taught material,
including after completing the foundation. Browser preview
supports themes and lessons; native notifications are available only in Android.
No notification permission is required to learn or export design notes.

## Table practice

The authored twelve-moment hand and original tappable Triton screenshot remain.
Live AI, API routes, screen capture and the floating overlay service have been
removed. The APK requests neither screen-capture nor display-over-other-apps
access. No OpenAI credentials or provider requests are used.

## Version checker

Settings → App version & updates shows the installed native APK version from
Android, the current design/lesson interface version, latest signed APK release,
and last successful APK check. Check for updates checks both the design channel
and APK release channel. An offline or invalid response never reports up to date.
A newer APK offers a direct HTTPS download without a login. Android still asks the
user to install it. Installing over the existing package retains local progress.
Old 0.5.0 APKs receive this interface through the compatible signed design channel;
that bridge is identified as native build 6 until a newer APK reports its metadata.

Release metadata is RSA/SHA-256 verified with the pinned public key, with strict
field and download URL validation. `python3 scripts/publish-release.py` signs
`pocket-updates/release.json` using the built APK's hash, package version and build
number. Publish the exact APK under `downloads/` together with the signed release
metadata. Increment `package.json` version and androidVersionCode for every APK.
Design-only releases do not pretend a newer APK has already been installed.

## Automatic design and lesson updates

Install 0.5.0 or later once to enable updates. The app checks a pinned GitHub content
channel on open/resume, at most once every six hours; Settings can check sooner.
A download applies on the next Activity launch or via Apply downloaded update,
so it never replaces a lesson in progress. Offline use retains the saved copy.
Native permissions or capabilities still require a newly installed APK.

The app pins the original signing key's public key. An RSA/SHA-256 signature
covers revision, native compatibility, size, SHA-256 and bundle filename. Bundles
are verified and installed privately, with path and size limits. A trial that
fails to report a rendered app rolls back to the bundled copy. Unknown future
lesson and reward progress is retained if older content temporarily loads. No
account login, personal progress upload or screen capture is involved.

To publish a content change after testing:

1. Restore the private signing folder, then run
   `python3 scripts/publish-content.py --revision UNIQUE_INCREASING_NUMBER`.
2. Add `--include-media` if artwork changed. Otherwise artwork comes from the APK.
3. Commit both generated files under `pocket-updates/` atomically to the default
   branch of `nikki0radz/Pocket-Aces`. Never change an already published revision.
4. New native features require a compatible APK and updated min-native value.
   Keep min-native at 6 for interface changes that also support the 0.5.0 bridge.

Do not publish private signing keys or passwords. The public verification key
in `android/update-public.txt` is safe to publish. Review curriculum facts against
primary poker rule sources when changing lessons; examples here assume standard
no-limit Texas Hold’em with no jokers.

## Build and verification

Node 20+ and a JDK are required for checks. No npm dependencies are needed.

- `npm test`: learning gates, stage rewards, migration, retry variants, settings,
  screenshot hotspots, chip conservation, native origin isolation and reminder
  local-time/DST/suppression behavior, 5/10-question saved quizzes and signed
  content verification (including tampering and incompatible-native rejection).
- `npm run check`: JavaScript syntax.
- `npm run build`: builds a static-asset Worker for the existing private Site.
- `npm run dev`: local preview; `/__mobile` provides a 390px phone frame.

For Android, set `ANDROID_JAR` to Android SDK 35's android.jar and
`ANDROID_BUILD_TOOLS` to the SDK build-tools directory, then run
`python3 scripts/build-android.py`. Output: `downloads/Pocket-Aces-0.5.1.apk`,
version code 7, package `uk.co.nicole.pocketaces`, minimum SDK 26, target SDK 35.
Restore the original private `signing` folder for compatible updates. Do not
publish signing material. Static asset inventory: `scripts/app-assets.json`.

The native WebMessagePort is targeted to the exact trusted app-assets origin.
Local resource paths are allowlisted; unknown assets never fall through to the
network. External links open the user's normal browser. Android's Save document
picker handles design-note JSON exports. Existing private Site sharing is kept.
Automated build/signature checks and browser QA do not establish delivery on a
physical Android phone; verify permission prompts, notification delivery and
JSON saving and automatic update download/activation on the user's device after
installation.
