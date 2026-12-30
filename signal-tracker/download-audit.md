# Download audit (mbi-live-test, test only)

## 2026-12-29 — Signal Seeker Test14 live-test download

- Added the Test14 button-logs build to the live test site download buttons, above Test13.
- Download: `downloads/MBI-Signal-Seeker-test14.apk`
- Source upload: `downloads/MBI-Signal-Seeker-test14-aligned-debugSigned.apk`
- Size: 5,975,107 bytes. SHA-256: `cdd5d4289ac32e8580b45b16376def2076f7dc683d0aa68f169730af7bb77358`.
- Earlier download APKs were verified unchanged by SHA-256 before and after publishing Test14.

## 2026-12-29 — Test13 Signal Seeker published on live test site

- Download: `downloads/MBI-Signal-Seeker-test13.apk`
- Source upload: `downloads/MBI-Signal-Seeker-test13-aligned-debugSigned.apk`
- Size: 5,975,107 bytes
- SHA-256: `5262ac68414db4f0ff9043dbac09c32ab0cd7b62dda164d2d81f1de5130cb3f7`
- Live test button added above Test12 in `index.html`; earlier downloads verified unchanged (sizes and SHA-256 hashes checked before and after, including Test12).

## 2026-12-29 — MBI Signal Seeker Test12 live test download

- Added `downloads/MBI-Signal-Seeker-test12.apk` (5,975,107 bytes, SHA-256 `8da2520dea5d1264aa4c8b6a57a2394dfa09098a4688fe93fb95f58473d2c249`), copied from uploaded `MBI-Signal-Seeker-test12-aligned-debugSigned.apk`.
- Added Test12 download button to the live test homepage `index.html` above the Test11 button.
- Verified earlier downloads unchanged by exact byte size (main, Test6, Test7, Test7b, Test8, Test9, Test10, Test11), with SHA-256 values printed in the workflow log; Test11 also matched its recorded SHA-256.

## 2026-12-29 - MBI Signal Seeker Test11 live test download

- Added `downloads/MBI-Signal-Seeker-test11.apk` (5,975,107 bytes, SHA-256 `c113bf99a4cf270fde109cb7f6732e2e654e42f8202cb4a90a69ea9223df1473`), copied from the uploaded `MBI-Signal-Seeker-test11-aligned-debugSigned.apk`.
- Added the Test11 download button to the live test home page, above the Test10 button.
- Verified earlier downloads unchanged by exact byte size (main, Test6, Test7, Test7b, Test8, Test9, Test10), with SHA-256 values printed in the workflow log; Test10 also matched its recorded SHA-256.

## MBI Signal Seeker Test10 - 2026-12-29

- Download: `downloads/MBI-Signal-Seeker-test10.apk` (live test button on the home page).
- Test10 live test build. Size: 5,975,107 bytes. SHA-256: 6843de61c4b467880686f0bfa552831eccc03c68275e6be90e8607eda9c88404. Package: org.projecttranquility.mbiscanner.test10. Installs side-by-side; do not uninstall the main app or earlier tests. Grant the permissions it requests for testing.
- Earlier downloads verified unchanged (sizes checked, SHA-256 recorded in the publishing workflow, files not modified): main, Test6, Test7, Test7b, Test8 and Test9.

Test7b package: `org.projecttranquility.mbiscanner.test7`

| File | Bytes | SHA-256 |
|---|---:|---|
| `downloads/MBI-Signal-Seeker-test6.apk` | 5,966,915 | `9e5ad7743586b849ed6ee94e97413c126b0f0956b0f735ac38149985710aacd4` |
| `downloads/MBI-Signal-Seeker-test7.apk` | 5,966,915 | `4d8ec63558b3645e74059e63fc10460803488e7d02589382a6f70595637d5ef5` |
| `downloads/MBI-Signal-Seeker-test7b.apk` | 5,966,915 | `ea45b83173a433e7aac55ac0f426b4e1222220193c3f1e7ec16a626558429457` |
| `downloads/MBI-Signal-Seeker.apk` | 5,954,623 | `3b908b3e0b150b6bdc9851c6c01ff769a715bafef4879b32ad9f71aa887bda92` |
| `downloads/Medusa-Guardian.apk` | 189,448 | `a96f1e708e3973b654b80c6f837a76412f989da7cef345b9bfb5b094bf55bb8f` |
| `downloads/apple-access.txt` | 685 | `1250c381574e927680653c8dbd4e06444586450f04b2daf9bccd0c69bada730d` |
| `downloads/mbi-android-scanner-source.zip` | 2,978,661 | `b99ac0fc86f38c126601f1084726a61d1043b71a150957d4a5d5288d005a8975` |
| `downloads/mbi-android-scanner.zip` | 5,688,046 | `53871ae19b665d7a1d7fcc9f9ba7ebc0b049ae1e59e8ad97636507e941440d3e` |
| `downloads/mbi-windows-scanner.zip` | 85,131 | `3b218b51ee52037c12cebc34863fe589422bffd6cd091c037464ff0d23ca4bba` |
| `downloads/signal-log.html` | 8,238 | `118ddb91fb488610f676a06f2fd5a32b481e50f3a2126a92c3642a11b0968abc` |

## Welcome download buttons

- DOWNLOAD APPLE SEEKER HTML -> `/mbi-live-test/apple-seeker.html?v=native1`
- DOWNLOAD APPLE ACCESS TXT -> `/mbi-live-test/downloads/apple-access.txt?v=native1`
- DOWNLOAD SIGNAL LOG -> `/mbi-live-test/downloads/signal-log.html?v=native1`
- DOWNLOAD ANDROID SIGNAL SEEKER APK (READY TO INSTALL) -> `/mbi-live-test/downloads/MBI-Signal-Seeker.apk?v=native1`
- DOWNLOAD MEDUSA GUARDIAN APK (READY TO INSTALL) -> `/mbi-live-test/downloads/Medusa-Guardian.apk?v=native1`
- DOWNLOAD ANDROID SCANNER ZIP (READY APK INSIDE) -> `/mbi-live-test/downloads/mbi-android-scanner.zip?v=native1`
- DOWNLOAD WINDOWS SCANNER ZIP (PYTHON PACKAGE) -> `/mbi-live-test/downloads/mbi-windows-scanner.zip?v=native1`
- Download Android Scanner Source ZIP (developer project, old v1.0 APKs - not for installing) -> `/mbi-live-test/downloads/mbi-android-scanner-source.zip?v=native1`
- DOWNLOAD RADAR TEST7B SIDE-BY-SIDE NO UNINSTALL -> `downloads/MBI-Signal-Seeker-test7b.apk`
- DOWNLOAD RADAR TEST7 APK (DEBUG TEST - UNINSTALL OLD APP FIRST) -> `downloads/MBI-Signal-Seeker-test7.apk`
- DOWNLOAD RADAR TEST6 APK (DEBUG TEST - UNINSTALL OLD APP FIRST) -> `downloads/MBI-Signal-Seeker-test6.apk`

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
