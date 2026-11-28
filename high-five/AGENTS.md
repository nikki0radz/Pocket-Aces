# High Five maintenance

Keep the approved Clubhouse forest-green, ivory and gold style across every screen. Comparison answers are whole-hand panels, with one Tie pill between them. Do not restore a separate A/Tie/B button row. Pip uses the original Pocket Aces sprite and offers offline contextual help. Keep Pip free-standing: no box, border, background or visible name badge; preserve toolbar and safe-area clearance. Pip is draggable with a remembered relative position; dragging must not open help. Use an in-app leave sheet for Home/Back, never browser confirm() (the Android WebView has no WebChromeClient). Keep padding around cards on narrow phones. Table Reader is solo-only, 2–9 players with 3–5 shared cards; grade all tied winners as an exact set. Keep shared community cards in the centre between the players: Table Reader seats wrap above/below on narrow phones, and Showdown Hand A/board/Hand B follow that order.

## Shipping updates

- Source lives in nikki0radz/Pocket-Aces under high-five/. Preserve the rest of Pocket Aces.
- For web assets (design, text, hints, game logic), increment REVISION in release.py. Keep each published release ZIP immutable. Sign the complete asset bundle, publish its ZIP under high-five/releases/, and update the signed high-five/update.json envelope. A local edit or APK alone does not update existing installs.
- Run node tests/poker.test.js, node tests/compare.test.js, node tests/session.test.js, and node tests/quiz-session.test.js, and node tests/table-practice.test.js, and node tests/pip-drag.test.js. Run the Java UpdatePolicyTest when updater/native validation changes.
- For native changes, increment Android versionCode/versionName and output APK name, NATIVE_VERSION and the release manifest nativeVersion/minNative as appropriate; rebuild with the SAME signing key. Do not overwrite a published APK name with different bytes.
- Never publish signing/, its password, bearer tokens or credentials. UpdateKey.java contains only the public verification key and may be committed.
- The retained private High-Five-0.2.0-source.zip contains the original compatible signing key if local signing/ is lost. Recover it through the user's private files. Never generate a fresh key for an existing installation or change UpdateKey to bypass a failed signature.
- Signed content checks use the pinned public repository update endpoint. Do not embed the private Pocket Aces Site's sign-in bypass credentials in the APK.
- Content updates must wait for home and keep offline play available. Preserve match/round validation and private pending answers. Keep native Bluetooth compatible or explicitly negotiate a new protocol.
