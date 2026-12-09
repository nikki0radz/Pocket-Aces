# Pocket Aces 0.4.0

A beginner poker learning app with Pip. The Android APK includes every learning
page and opens directly without Google, ChatGPT or an API key.

## Learning and rewards

Three explicit stages contain ten short lessons:

1. **Know your cards**: deck, suits, reading a card, values and pairs.
2. **Read the table**: private/shared cards, flop, turn and river.
3. **Follow a whole hand**: actions and first hand comparisons.

Each lesson teaches first, then checks every concept. Completing a lesson grants
progress, never a new card. Each stage ends in five mixed questions; every idea
must be answered correctly to unlock the next stage and award one random unused
card. A wrong answer uses a different example. Correct checkpoint answers survive
closing the app. Rewards are saved and never re-drawn by replay or daily quizzes.
The first new collection reward is a random number card; later draws include
faces and aces. This trail offers three stage rewards toward the 52-card goal.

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

Notification taps open the learning path or daily quiz. Daily quiz questions
only use taught material, including after completing the trail. Browser preview
supports themes and lessons; native notifications are available only in Android.
No notification permission is required to learn or export design notes.

## Table practice

The authored twelve-moment hand and original tappable Triton screenshot remain.
Live AI, API routes, screen capture and the floating overlay service have been
removed. The APK requests neither screen-capture nor display-over-other-apps
access. No OpenAI credentials or provider requests are used.

## Build and verification

Node 20+ and a JDK are required for checks. No npm dependencies are needed.

- `npm test`: learning gates, stage rewards, migration, retry variants, settings,
  screenshot hotspots, chip conservation, native origin isolation and reminder
  local-time/DST/suppression behavior.
- `npm run check`: JavaScript syntax.
- `npm run build`: builds a static-asset Worker for the existing private Site.
- `npm run dev`: local preview; `/__mobile` provides a 390px phone frame.

For Android, set `ANDROID_JAR` to Android SDK 35's android.jar and
`ANDROID_BUILD_TOOLS` to the SDK build-tools directory, then run
`python3 scripts/build-android.py`. Output: `downloads/Pocket-Aces-0.4.0.apk`,
version code 5, package `uk.co.nicole.pocketaces`, minimum SDK 26, target SDK 35.
Restore the original private `signing` folder for compatible updates. Do not
publish signing material. Static asset inventory: `scripts/app-assets.json`.

The native WebMessagePort is targeted to the exact trusted app-assets origin.
Local resource paths are allowlisted; unknown assets never fall through to the
network. External links open the user's normal browser. Android's Save document
picker handles design-note JSON exports. Existing private Site sharing is kept.
Automated build/signature checks and browser QA do not establish delivery on a
physical Android phone; verify permission prompts, notification delivery and
JSON saving on the user's device after installation.
