# Radar zoom / follow fix — TEST blueprint (not fixed yet)

Status: **NOT FIXED in the app.** This file is the minimal test-APK patch plan.
Do not claim the radar is fixed until a test APK built from the native source
passes the device tests at the bottom. Test repo only (`mbi-live-test`);
main/private backup untouched. Satellite tracking must not be touched.

## User report

Dots move when zooming in and out, tracker does not follow. Only satellites
track properly.

## Proof the bug lives in the native APK, not this web test

1. The web Signal Tracker page is a guide/download hub. Its own text says:
   "Why Signal Seeker is an app — not a web page", "Install the app, grant
   Location + Bluetooth + Wi-Fi permissions", and "GPS and compass in the app
   tell you where to walk. A website cannot read the air around your phone."
2. In `assets/index-C89l_kIo.js` the words satellite/zoom/radar occur only in
   that guide and in the v3.19.x changelog strings. There is no map canvas,
   pinch handler, GPS listener, or dot-projection code in the web bundle.
3. This repo ships the radar only as a binary:
   `downloads/MBI-Signal-Seeker.apk` (5,954,623 bytes, SHA-256 shown on the
   page: `3b908b3e0b150b6bdc9851c6c01ff769a715bafef4879b32ad9f71aa887bda92`).
   Code search finds no `.kt`/`.java` Signal Seeker source and there are no
   build workflows, so no web commit here can change the APK's radar.
4. The v3.19.3 changelog on the page is the smoking gun for follow:
   "After you move or zoom the map, GPS updates no longer pull it back until
   you tap YOU" and "the map stays where you put it." Zooming therefore
   switches follow off by design in that build — exactly the reported
   "tracker doesn't follow" after zoom.

## Exact cause to fix (two parts, nothing else)

A. **Ground-signal dots are not anchored.** Satellites track properly because
   each one has a real, fixed az/el (world) position and only its screen
   projection changes with zoom. Ground dots move on zoom, so their position
   must be recomputed at draw time from something zoom-dependent — current
   map centre, current range/scale, or a hash/RSSI placement around the
   centre — instead of a stored world position. Any draw-time recompute from
   centre/range/hash makes dots swim when scale changes.

B. **Zoom disables follow.** v3.19.3 made move *or zoom* stop GPS recentring
   until YOU is tapped. Zoom alone must never disable follow; only a
   deliberate pan away should.

## Minimal native patch (apply in the app source, test build only)

```kotlin
// 1) Anchor each ground signal ONCE in world coordinates.
//    Store lat/lon (or local east/north metres from a fixed origin) when the
//    signal is first placed / when a genuinely better fix arrives.
//    NEVER recompute it from centre, zoom, range, scale, or hash at draw time.
data class AnchoredSignal(
    val id: String,
    var lat: Double,          // world position — the anchor
    var lon: Double,
    var bestRssi: Int
)

fun onSignalSeen(s: ScanResult, user: LatLng) {
    val existing = signals[s.id]
    if (existing == null) {
        // First placement only: bearing/distance estimate -> world lat/lon.
        val p = destinationPoint(user, s.bearingDeg, s.estDistanceM)
        signals[s.id] = AnchoredSignal(s.id, p.lat, p.lon, s.rssi)
    } else if (s.rssi > existing.bestRssi + 6) {
        // Optional refinement on a clearly stronger fix, smoothed — still a
        // world position, still independent of zoom/centre.
        val p = destinationPoint(user, s.bearingDeg, s.estDistanceM)
        existing.lat += (p.lat - existing.lat) * 0.25
        existing.lon += (p.lon - existing.lon) * 0.25
        existing.bestRssi = s.rssi
    }
    // else: leave the anchor exactly where it is. No fake movement.
}

// 2) Drawing is projection ONLY. Zoom changes scale; nothing else moves.
fun project(p: LatLng): PointF {
    val dxM = eastMetresBetween(centre, p)    // world offset from centre
    val dyM = northMetresBetween(centre, p)
    return PointF(
        viewCentreX + (dxM * pixelsPerMetre).toFloat(),
        viewCentreY - (dyM * pixelsPerMetre).toFloat()
    )
}
// Satellites: leave their existing az/el projection completely untouched.

// 3) Follow: zoom keeps follow, pan breaks it, YOU restores it.
var followUser = true

fun onPinchZoom(newPixelsPerMetre: Double, focal: PointF) {
    // Zoom around the focal point (or around the user when following).
    // Do NOT set followUser = false here.  <-- removes the v3.19.3 bug
    pixelsPerMetre = newPixelsPerMetre.coerceIn(minScale, maxScale)
    if (followUser) centre = userLocation
    invalidate()
}

fun onPan(dxPx: Float, dyPx: Float) {
    followUser = false          // only a deliberate pan breaks follow
    centre = offsetCentre(centre, -dxPx / pixelsPerMetre, dyPx / pixelsPerMetre)
    invalidate()
}

fun onYouTapped() { followUser = true; centre = userLocation; invalidate() }

fun onGpsLocation(loc: LatLng) {
    userLocation = loc
    if (followUser) centre = loc   // tracker follows the user
    invalidate()
}
```

Rules that must hold after the patch:

- A dot's stored lat/lon never changes because of zoom, pan, range, redraw,
  or a weaker/equal re-scan. Only a clearly stronger fix may refine it,
  smoothed, in world coordinates.
- Zoom in then back out to the same scale: every dot returns to the exact
  same screen position (same centre). Relative dot spacing scales uniformly.
- While following, zooming keeps the user centred; GPS updates keep the
  tracker centred on the user at every zoom level.
- Panning away stops follow (map stays where put); tapping YOU resumes it.
- Satellite dots, labels, buttons, downloads, design: unchanged.

## Build + device test (test APK only)

1. Apply the patch in the native source; bump only a test version
   (e.g. 3.19.4-test). Build a test APK; do not replace
   `downloads/MBI-Signal-Seeker.apk` until these pass on a real phone.
2. Stand still, note 3+ ground dots. Pinch zoom in 3 levels, out 3 levels,
   back to start: dots must stay on the same ground spots, spacing scales
   evenly, and at the starting zoom they sit exactly where they began.
3. Zoom in fully, then walk / simulate GPS movement: tracker stays centred
   on you without tapping YOU. Repeat zoomed out.
4. Pan away: map stays put (no GPS pull-back). Tap YOU: follow resumes.
5. Satellites: same positions/behaviour as v3.19.3 at every zoom.
6. Only then publish the test APK here, re-verify, and report fixed.
