# Changelog for [SpadeKing](https://spadek0057.github.io/)

_Summary of changes for major & minor releases. For detailed changes, click the version number links below to view a comparison containing a list of git commit messages, or check the issue & PR pages._

_To ensure you're using the latest version, open the game and press <kbd>Ctrl</kbd> + <kbd>F5</kbd> to clear the cache and reload the webpage._

<!-- ## v2.1.0 (202?-?-?) (in progress)


## v2.0.0 ([2025-03-17](https://github.com/SpadeK0057/SpadeKing/commit/2d326ce3a3162c3d25e148493da9e11088d04b86))

- Optimization of: images (better upscale with [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN-ncnn-vulkan), better minification with [squoosh](https://github.com/GoogleChromeLabs/squoosh)), AnimatedNumber (rewritten), Tower/Wall/Resource/ResourceProd/Card anim and rerenders, tooltip (rewritten), debounced number input (rewritten), lang change, remove useless code in bundle, etc.
- Major Library changes
  - Major Upgrade: React 19, Redux 5, RxJS 7.8, etc.
  - Removed: Webpack and related libs, Yarn, JSS, Jest and related libs, Enzyme, Testing Library, MUI, Husky, commitlint, Howler, classnames/clsx, copy-to-clipboard, some eslint plugins, ts-node, some polyfills (including pwacompat),etc.
  - Added: Bun, Vite, [React Compiler](https://react.dev/learn/react-compiler), etc.
- Automatic update (and/or showing notification) of the game in PWA or non PWA
- Full control with mouse, touch device, keyboard, or gamepad 🖱️📱⌨️🎮 ([instructions](gamecontrols.md)) (gamepad has basic support and is not fully finished)
- At game end screen, show reasons for win/loss/draw, add "Review cards" button
- Add scroll bar in window, window layout issue in mobile
- LTR / Arabic support
- Fix some bugs including a window load bug and others
- Fixes and improvements to accessibility (a11y)
- Button & tooltip color change
- CI update, replaced husky git hooks with custom script
- Docs update
- Easter egg when clicking on birds

## v1.4.0 (2025-01-25)

- Fix for iOS 13+ long press to discard a card, landscape notice
- Disable animation, bold font options
- All cards unusable, victory condition tooltips
- Updated many dependent libraries (but not all to the latest versions)
- PWA update from network

## v1.3.0 (2021-12-07)

- Added more visual options
- Introduced stereo audio panning

## v1.2.0 (2021-11-15)

- UX/UI improvements and bug fixes
- Updated to rxjs 7
- I18N improvements (+ Ukrainian)

## v1.1.0 (2021-09-26)

- AI level adjustments
- Added Pixelation Mode
- I18N improvements (+ Japanese)

## v1.0.0 (2021-07-19)

- Basic features implemented
- Mobile screen adaptation
- PWA support
- Added manual image
- Implemented multiplayer mode
- Bug fixes
- I18N improvements (+ Czech, Spanish, Italian, Polish, Brazilian Portuguese, Russian)

## v1.0.0-beta.1 (2021-04-01)

- Very basic unstable version
- I18N (English, French, German, Simplified Chinese, Traditional Chinese)
