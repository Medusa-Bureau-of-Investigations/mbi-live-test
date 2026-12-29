# Radar test6 - delivery and verification plan (TEST ONLY, not uploaded)

## MBI Signal Seeker Test10 - 2026-12-29

- Download: `downloads/MBI-Signal-Seeker-test10.apk` (live test button on the home page).
- Test10 live test build. Size: 5,975,107 bytes. SHA-256: 6843de61c4b467880686f0bfa552831eccc03c68275e6be90e8607eda9c88404. Package: org.projecttranquility.mbiscanner.test10. Installs side-by-side; do not uninstall the main app or earlier tests. Grant the permissions it requests for testing.
- Earlier downloads verified unchanged (sizes checked, SHA-256 recorded in the publishing workflow, files not modified): main, Test6, Test7, Test7b, Test8 and Test9.

Status: UPLOADED as separate labelled test file (user approved). Radar test6 APK was built locally, debug-signed, baseline fixed5. It has NOT been uploaded. The main APK download is UNCHANGED and must stay unchanged until the user gives exact approval to upload/replace. Main/private backup untouched.

Current public download (do not replace without exact user approval): downloads/MBI-Signal-Seeker.apk - 5,954,623 bytes - SHA-256 3b908b3e0b150b6bdc9851c6c01ff769a715bafef4879b32ad9f71aa887bda92 (Signal Seeker v3.19.3 on the Signal Tracker page.)

## Approval gate (exact)

Nothing below happens until the user says, in so many words, to upload test6 and where. Approved delivery, when given, is test-only first:

1. Upload as a SEPARATE file, e.g. downloads/MBI-Signal-Seeker-test6.apk, in mbi-live-test only. Do not overwrite MBI-Signal-Seeker.apk, the Android Scanner ZIP, or any main-site download.
2. Record here before linking anywhere: exact filename, byte size, SHA-256, versionName/versionCode, build date, baseline fixed5, debug-signed.
3. Link only from a clearly labelled test spot; never silently swap the existing Android APK button.
4. Verify the uploaded file downloads natively: plain click, exact filename, size and hash match, before announcing it.
5. Only after the device checklist passes may the user be asked to promote it to the main download. Promotion is a separate exact approval.

## Install caution (debug-signed test6)

- Test6 is debug-signed. Android will refuse to install it over the existing release-signed Signal Seeker (App not installed / signature conflict). Expected, not a broken file.
- To test: note/export anything needed, uninstall existing MBI Signal Seeker, then install test6. Old app data may be lost on uninstall - warn the tester first.
- Android may warn about installing from the browser/unknown apps; allow only for this test install, from the exact test link and recorded hash.
- Grant Location + Bluetooth + Wi-Fi permissions; zoom/follow cannot be judged without GPS permission and a real fix.
- Use a test phone if possible; do not install on a phone that must keep the current working app untouched.
- Rollback likewise requires uninstalling test6 first; signatures differ both ways.

## Acceptance checklist - zoom/follow (reported bug)

Record pass/fail each, phone model, Android version, test6 version, screen recording if possible.

Zoom anchoring:
- [ ] Stand still with GPS fix. Note 3+ ground dots and map features. Screenshot starting zoom.
- [ ] Pinch zoom IN 3 levels slowly: dots stay on same ground spots; spacing scales evenly; no jump/swap/drift.
- [ ] Pinch zoom OUT 3 levels back to start: every dot returns to exact starting screen position.
- [ ] Repeat twice, including fast pinch; stand still 60 seconds at each zoom: no fake movement.
- [ ] Fully in and fully out: dots anchored; labels/buttons readable and tappable.

Follow:
- [ ] Follow on (YOU centred), zoom in: tracker stays centred. Zoom must NOT switch follow off (v3.19.3 behaviour).
- [ ] Walk a short safe route zoomed in: map follows GPS continuously without tapping YOU.
- [ ] Repeat walking zoomed out: map still follows.
- [ ] Pan away deliberately: map stays put; GPS does not yank it back.
- [ ] Tap YOU: follow resumes and stays on through zoom in/out.
- [ ] Rotate phone, background/reopen app: follow state and dot positions sane.

Satellites unchanged (do not touch satellite tracking):
- [ ] Satellite dots, labels and count behaviour same as fixed5/v3.19.3 at same time/place.
- [ ] Zoom in/out: satellites move only by correct projection; no new drift/disappearance/label breakage.
- [ ] Satellites still update/track over several minutes as before.

Regression:
- [ ] Signal list, compass/bearing, YOU, zoom/range controls and every radar button work first tap.
- [ ] No crash on open, scan start/stop, permission deny/allow, GPS off/on.
- [ ] Battery/heat/scan no worse than fixed5 in a 10-minute run.

Pass rule: ALL zoom, follow and satellite boxes pass on a real phone. Any fail: test6 stays separate test file, main download unchanged, report exact failing step with recording/screenshots.

## Rollback

1. Uninstall test6 (debug-signed).
2. Reinstall current public APK from unchanged downloads/MBI-Signal-Seeker.apk (5,954,623 bytes, SHA-256 above), or main site if user prefers.
3. Re-grant Location + Bluetooth + Wi-Fi; confirm radar, satellites, YOU/follow as v3.19.3.
4. Website rollback is deleting the separate test6 file/link from mbi-live-test only; main download was never replaced.

## Paused live-test state (Step 8/9)

Step 8/9 paused after its current safe step at user priority: workflow commit 8870f05 ran successfully, applying card direct links/readable backs, exact-first search ranking, test loaders for SPA routes, and a service-worker cache bump in mbi-live-test only. Live verification of Step 8/9 (search terms petrifying/Frey/CITIZENSLAW01/Medusa, card links, mobile, remaining Windows ZIP and source ZIP downloads) is PAUSED, not finished; resume only when user says so. Downloads verified natively before pause: Apple Seeker HTML 7 KB, Apple Access TXT 685 bytes, Signal Log 9 KB, Android Signal Seeker APK 5.7 MB, Medusa Guardian APK 186 KB, Android Scanner ZIP 5.4 MB. Radar blueprint: signal-tracker/radar-zoom-follow-fix-blueprint.md.

## Next step

User decision: approve uploading test6 as a separate test-only file with size/SHA-256/version, or keep it local. Until then: no upload, no download change, no main-site change.

          ## Uploaded test6 record (user approved, test only)

- File: `downloads/MBI-Signal-Seeker-test6.apk`
- Size: 5,966,915 bytes
- SHA-256: `9e5ad7743586b849ed6ee94e97413c126b0f0956b0f735ac38149985710aacd4`
- Version: 3.19.6-test6 test6 (baseline fixed5, debug-signed)
- Baseline: fixed5. Debug-signed: uninstall existing Signal Seeker first (signature conflict expected, app data may be lost), allow install from browser, grant Location + Bluetooth + Wi-Fi.
- Main APK unchanged: `downloads/MBI-Signal-Seeker.apk` was not replaced.
- Download: https://medusa-bureau-of-investigations.github.io/mbi-live-test/downloads/MBI-Signal-Seeker-test6.apk

## Uploaded test7 record (user approved, test only)

- File: `downloads/MBI-Signal-Seeker-test7.apk`
- Size: 5,966,915 bytes
- SHA-256: `4d8ec63558b3645e74059e63fc10460803488e7d02589382a6f70595637d5ef5`
- Version: 3.19.7-test7 test7 (debug-signed)
- Debug-signed: uninstall existing Signal Seeker first (signature conflict expected, app data may be lost), allow install from browser, grant Location + Bluetooth + Wi-Fi.
- Main APK and test6 unchanged.
- Download: https://medusa-bureau-of-investigations.github.io/mbi-live-test/downloads/MBI-Signal-Seeker-test7.apk

## Uploaded test7b record (side-by-side, test only)

- File: `downloads/MBI-Signal-Seeker-test7b.apk`
- Size: 5,966,915 bytes
- SHA-256: `ea45b83173a433e7aac55ac0f426b4e1222220193c3f1e7ec16a626558429457`
- Version: 3.19.7-test7b test7b (debug-signed, side-by-side)
- Package: `org.projecttranquility.mbiscanner.test7`
- Side-by-side: installs alongside existing app, NO UNINSTALL needed. Debug-signed test build; allow browser install, grant Location + Bluetooth + Wi-Fi.
- Main APK, test6 and test7 unchanged (hashes verified in workflow).
- Download: https://medusa-bureau-of-investigations.github.io/mbi-live-test/downloads/MBI-Signal-Seeker-test7b.apk

## Uploaded test8 record (side-by-side, test only)

- File: `downloads/MBI-Signal-Seeker-test8.apk`
- Size: 5,966,915 bytes
- SHA-256: `7786705748ce78cc0118bef49ef1076bfa596ac7e50e58c210a171d4a98a0713`
- Version: 0.0.0.0 test8 (debug-signed, side-by-side)
- Package: `org.projecttranquility.mbiscanner.test8`
- Side-by-side: installs alongside existing app, NO UNINSTALL needed. Debug-signed; allow browser install, grant Location + Bluetooth + Wi-Fi.
- Main APK, test6, test7 and test7b unchanged (hashes verified in workflow).
- Download: https://medusa-bureau-of-investigations.github.io/mbi-live-test/downloads/MBI-Signal-Seeker-test8.apk

## 2026-12-29 - RADAR TEST9 proof / calibration / AI shield (recently added)

- File: `downloads/MBI-Signal-Seeker-test9.apk`
- Size: 5,971,011 bytes
- SHA-256: `9dc3052bdb3d1df3e8dc43ab005db603d6d4972cdc8c88041144f29ba407c017`
- Version: 1.1.1.1 test9 (debug-signed, side-by-side)
- Package: `org.projecttranquility.mbiscanner.test9`
- What is new: Test9 proof, calibration, and AI shield build for live test verification. Side-by-side install, NO UNINSTALL needed; allow browser install, grant Location + Bluetooth + Wi-Fi.
- Proof to capture on phone: zoom in/out dots anchored, tracker follows, satellites unchanged, calibration screen/result, AI shield screen/result, screenshots or screen recording with date/time.
- Main APK, test6, test7, test7b and test8 unchanged (hashes verified in workflow).
- Download: https://medusa-bureau-of-investigations.github.io/mbi-live-test/downloads/MBI-Signal-Seeker-test9.apk
