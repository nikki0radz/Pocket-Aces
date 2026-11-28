# Validation — version 0.4.0

Passed:

- Live browser interaction: Clubhouse styling, whole-hand selection, active check button, result/scoring, Pip menu, context hints and ranking guide with examples.
- Actual Java update-policy tests: pinned HTTPS paths, signature verification/tampering, SHA-256, ZIP completeness, traversal rejection and bounded reads.
- Helper tests: all ten ranking examples, hints without revealing solutions, direct hand/Tie order, and updates applied only when at home.
- Release signature and archive hash verified before publication.

- All nine evaluator categories, ace-low straights, no wrapped straights, full-house/two-pair/kicker comparisons, and equal hands in different suits.
- 1,600 deterministic random deals, with every legal five-card selection compared against the selected best hand.
- 2,400 comparison questions across all four games: card uniqueness, hand sizes, exact Omaha constraints, every hand category, all three answer outcomes, side reversal symmetry, true ties, and question variety.
- 360 category-constructed hands verified independently by the hand evaluator.
- Original hand-builder protocol: two isolated player contexts, own-card-only snapshots, invalid/stale/duplicate submissions, ten synced rounds, rematch, disconnect.
- Four solo comparison games and four simulated Bluetooth comparison games, 80 rounds driven through the app's actual click handlers: answer selection versus lock, correct/incorrect scoring, review panels, private pending answers, synchronized reveals, rematches, invalid/stale/duplicate messages, and the old-app warning.
- JavaScript syntax, Android compilation, DEX generation, resource packaging, APK alignment, v2/v3 signatures, and update signing-certificate consistency with 0.1.0.

Not verified:

- Physical Bluetooth transmission or pairing on Android devices.
- Android runtime permission dialogs, installation, on-device WebView layout, and physical download/apply/rollback of an update. Browser layout/interaction were checked; the native update policy is tested separately.


Before flying: update both phones, pair once in Android settings, host/join, and complete a round of each game with mobile data/Wi-Fi off and Bluetooth on.

Internet additions:

- Server tests cover all five games through ten rounds and a rematch, real compare-and-swap race retries, token authentication, idempotent create/join, third-seat rejection, pending-answer privacy, expiry and CORS.
- A two-tab browser test against the local D1 database completed create, join, independent answers, synchronized results/scores and advancing both players to round two.
- Native WebView networking, Android installation, and physical Bluetooth remain device-only checks. Anonymous room access also depends on the dedicated lobby's sharing setting.


Content revision 6:

- 1,120 seeded Table Reader deals across 2–9 players and flop/turn/river/mixed boards: unique cards, legal best-five search, winner rotation symmetry, kickers, made hands versus draws, full and partial ties, exact multi-winner grading and invalid inputs.
- Ten-round app click-handler tests cover configuration, selection, scoring, duplicate actions, rematch, leaving the mode, and Pip hints/result help.
- Browser QA at 320, 390 and 412 px: old whole-hand panels, 6-player flop and 2-player river practice, correct results, ranking details, and Pip menu. Pip has transparent background, no border or box shadow, and 64 px bottom clearance above a simulated 48 px toolbar. The narrowest hand panels retain at least 22 px between the cards and their outer edges.
- Native APK remains immutable at 0.4.0; these are signed web-content changes. Physical on-device layout and update installation remain unverified.


Content revision 7:

- Home/Back regression across all six games with browser confirm deliberately unavailable: Keep playing preserves the hand/score, Leave game clears the game and overlay, and connected exits notify Bluetooth or stop internet polling.
- Pip event tests cover tap versus drag, click suppression, persistence, resizing/clamping, cancellation, keyboard movement, and corrupt saved data.
- Live phone-preview checks: Table Reader and Faceoff leave sheets, cancel/exit, actual pointer drag, no accidental helper opening, tap-to-help after movement, and identical saved position after reload.
- Required evaluator, comparison, session, quiz and Table Reader suites passed. Physical Android interaction remains unverified.


Content revision 8:

- Shared-board presentation: Table Reader seats wrap above/below the central community cards, both before and after reveal. Hold’em/Omaha comparison boards sit between Hand A and Hand B.
- Live preview at 320/390/412 px: 9-, 2- and 6-player layouts, exact horizontal board centring, no horizontal overflow, every seat present, seat selection and a correctly scored result.
- All six required JavaScript suites passed; no native or scoring/protocol changes.
