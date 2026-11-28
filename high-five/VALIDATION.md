# Validation — version 0.3.0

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
