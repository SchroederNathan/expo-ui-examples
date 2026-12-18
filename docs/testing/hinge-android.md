# Android Hinge validation

Passed on 2026-12-18 with the Pixel Fold profile, Android API 36, Expo 59.0.5, and `expo-hinge` 59.0.0.

The Android examples list opens the Hinge screen at `/hinge-android`. This screen uses live sensor events and shares the iOS demo's session hook.

Verified in the running native app:

- At 180°, the angle is `180.0°`, the system status is `Fully open`, and a new session starts with minimum and maximum at 180°.
- At 90°, the system status becomes `Partially open`, the minimum drops to 90°, the maximum remains 180°, and the event count increases.
- At 120.5°, the demo displays the fractional angle and preserves the accumulated minimum and maximum.
- At 0°, Android switches to the 1080 × 2092 cover display. The demo displays `0.0°` and `Unknown`, with minimum 0° and maximum 180°.
- Reopening at 180° restores `Fully open` and preserves the session's 0°–180° range.
- Scrolling exposes Reset session on the inner display. Pressing it at 75° sets both limits to 75° and the event count to zero.
- A subsequent 45° reading changes the minimum to 45°, keeps the maximum at 75°, and increments the event count to one.

The SDK 59 beta check used an arm64 debug build, `agent-device` snapshots and screenshots, and the emulator's `hinge-angle0` sensor. The accessibility tree sometimes retained an earlier reading after a sensor change. Screenshots confirmed the rendered angle, range, and event count.

The same checks passed on 2026-10-13 with Expo 58.0.6 and `expo-hinge` 58.0.1.

See the [README emulator instructions](../../README.md#test-hinge-on-an-android-emulator) to repeat the checks. A passing emulator test does not establish whether a physical Fold 8 exposes the public hinge-angle sensor.
