# Pocket Aces 0.6.0

A practical, prerequisite-ordered Texas Hold’em course with Pip. The native Android
app includes the complete course and opens offline without a ChatGPT login.

## Learning design

The syllabus has **76 lessons, 153 immediate micro-checks, and 21 stage checkpoints**.
See [SYLLABUS.md](SYLLABUS.md) for the actual ordered curriculum and sources.
`course.js` is generated from the authored `scripts/generate-course.py` and
`scripts/card-basics.json`; run the generator after editing those sources.

Every teaching page has its own check. The next page stays locked until that
idea is answered correctly. The next lesson requires the previous lesson and the
previous stage checkpoint. A wrong answer changes wording or generates another
visual example of the same skill. Future poker terms are audited automatically;
common English words also need editorial review. Syllabus titles and the optional
dictionary can display future topics, but lesson explanations never assume them.

All hand categories are taught individually before the full ranking ladder.
Kickers and ties precede seven-card comparisons. Stacks and basic actions precede
blinds and the opening pre-flop round. Pre-flop has its own explanation of what
happens, when the word is used and why decisions happen before shared cards.
A course can develop advanced understanding, but does not guarantee expertise,
profit or mastery of every poker variant.

Pip sits above the explanation, with full-width text below. Key terms are bold
and coloured, without depending on colour alone. Plain text is escaped before
limited emphasis markup is applied, including AI answers.

## Visual practice and daily challenges

Daily challenges contain five questions, or ten selected in Settings, solely from
**completed** lessons. They do not use merely viewed or unpassed material.

The question mix adapts to passed skills. Early practice uses actual card symbols;
hand recognition, strongest-of-four and arranging hands unlock after their
prerequisites. River comparisons require all hand types, tie rules, best-five
selection and the river to be passed. They show five shared cards and two private
cards per player. Feedback highlights the winner’s best five and explains the
actual category or rank difference. Ordering supports pointer dragging and
accessible up/down buttons.

`poker.js` evaluates all 21 five-card combinations from seven cards exactly,
including ace-low straights, kickers, two triples, board-only results and ties.
AI never decides the answer. Regeneration changes the concrete example while
keeping the question style. All questions in the challenge must be correct;
correct answers survive retries, app closure and midnight. An unfinished active
challenge carries over, without piling up a daily backlog. Five unstarted
challenges stay prepared locally; Play another challenge enables extra practice.
No API credits, server worker or background AI generation is needed.

## Progress and rewards

The original `pocket-aces-v1` key and native app-assets origin stay unchanged.
Completed compatible card basics and all previously earned cards are retained.
Rewritten advanced lessons use new IDs and reopen in prerequisite order, rather
than being silently marked learned. Unknown future progress is retained for
content rollback. A notice explains the course change.

The card-reading recap grants no new card. Each later stage checkpoint awards
one random unused card, saved permanently. Replays, individual suit lessons and
daily practice never redraw rewards. The first new collection reward is a number
card; later draws also include faces and aces. My Deck has pages of eight collected
cards and suit tabs with a compact 13-card overview.

## Native reminders

The new reminder schedule defaults to lesson **16:00** and quiz **17:00**, each
editable independently in Settings. Upgrading to this requested schedule enables
the reminders, preserves custom times (except legacy 09:00/default times), and
asks for Android notification permission if needed. Later upgrades preserve the
saved settings. Individual reminders can be disabled.

Reminders have Do lesson/quiz now and Snooze 2 hours actions. Snooze uses a saved
absolute deadline, separate from daily alarms, and survives process death/reboot.
A completed task cancels its outstanding notification and snooze. On Android 14+
users can still dismiss ongoing notifications; dismissing a reminder acts as a
two-hour snooze. It is not presented as an unconditionally non-dismissible system
notification. No fake phone-call category, device-owner access or foreground
service is used. Clear-all protection and ongoing flags help prevent accidental
clearing where the OS permits.

Daily alarms use the phone’s local time and handle time-zone/DST changes. They
are inexact; battery saving, force stop, notification permissions and channel
settings can delay or block delivery. No exact-alarm permission is requested.

## Ask Pip

Ask Pip replaces Explain another way on teaching and practice pages. It receives
the visible lesson or question, passed lesson titles/terms and at most six recent
chat messages. It is instructed to answer the actual why/when question in plain
language, without assuming future jargon. Replies stay in memory only.

The former live AI integration is removed; no server OpenAI key is configured.
This native tutor uses a one-time **Settings → Ask Pip → Connect Ask Pip** setup.
The user pastes a key from secure OpenAI setup into a native password field.
The key is encrypted with AES-GCM using Android Keystore, not stored in web
storage, an APK asset, source control, design exports or JavaScript. Android app
backup is disabled. Remove connection deletes the stored ciphertext.

Only an explicitly sent question triggers a direct HTTPS request from the phone
to OpenAI Responses (`gpt-5.4-mini`, reasoning none, `store:false`, max 700 output
tokens). API billing belongs to the connected OpenAI account. Requests, responses
and history are bounded; connection/billing/auth failures leave the lesson intact.
The API key is never returned through the bridge. Calls are limited to one at a
time, at least three seconds apart, and at most 150 attempts per local day.
No live stream, screen sharing, overlay, or background AI activity is restored.
Provider processing still follows OpenAI’s data policies; store:false does not
mean zero retention. Live AI completion needs the user’s configured key to test.

## Updates and build

Settings shows the installed APK, interface version, latest signed release and
last check. A signed APK release offers a direct GitHub download without login.
Android asks the user to install it over the same signed package.

Design/lesson changes use the existing signed content channel, checked on open
or resume with a six-hour automatic interval. Updates apply on the next launch
or the explicit Apply button, avoiding mid-lesson replacement. The native
installer pins the public key, signature, revision, minimum-native compatibility,
bundle hash, paths and size limits; a failed trial falls back to bundled content.
0.6.0 has native build 8 and bundled design revision 2026121001. Compatible content
can still target native build 6, but new tutor/snooze features need the new APK.

- `npm test`: prerequisite gates/migration, all-course progress, daily carry-over,
  quiz queue, exact hand evaluation, visual generation, safe tutor context/markup,
  signed updates, native-origin isolation, reminders and the original table tools.
- `npm run check`: syntax checks.
- `npm run build`: private Site asset Worker.
- `python3 scripts/generate-course.py`: rebuild authored curriculum.
- `python3 scripts/publish-content.py --revision UNIQUE_INCREASING_NUMBER --min-native 6`:
  sign all text content. Add `--include-media` when artwork changes.
- Set `ANDROID_JAR` and `ANDROID_BUILD_TOOLS`, then run
  `python3 scripts/build-android.py` with the original ignored signing folder.
- `python3 scripts/publish-release.py`: sign the built APK’s release metadata.
- Publish the new content bundle, update manifest, APK and release metadata in one
  atomic commit to `nikki0radz/Pocket-Aces`. Never reuse a published revision.

Output is `downloads/Pocket-Aces-0.6.0.apk`, package `uk.co.nicole.pocketaces`,
versionCode 8, minimum SDK 26, target SDK 35. Native bridge messages are restricted
to the exact app-assets origin. The existing hosted Site remains owner-only.
Design freeze/notes/JSON export remain available in Settings.

Automated checks and browser QA do not establish permission prompts, encrypted
key storage, live AI replies or notification delivery on a physical Android phone.
Verify those after installation and connection.
