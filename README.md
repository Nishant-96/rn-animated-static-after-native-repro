# Static style after a native-driver animation keeps the animated value

Repro for the shared animation backend (React Native 0.90.0-nightly-20261205-06a4eb320, default flags).

```sh
npm install
cd ios && bundle install && bundle exec pod install && cd ..
npx react-native run-ios --mode Release
```

Tap each row. "Fade, then 0.6" and "Fade, then 1" stay at ~0.2 opacity after the animation. The keyed row (remounted when the style changes) goes back to 1.

All the code is in `App.tsx`.
