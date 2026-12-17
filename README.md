# Keyburrow

Bite-sized piano lessons for iPad, taught by Digby the badger. It is plain HTML, CSS and JavaScript, with nothing to install or build.

## Try it on your laptop

Double-click `index.html`. Everything works except offline mode and installing, which need a web address. With a mouse, chords accept separate clicks within 2 seconds. Questions that need chords in time, from Unit 7 on, really need a touch screen.

## Put it online with GitHub Pages (free)

1. Go to <https://github.com/signup> and make a free account. Your username will be part of your app's web address.
2. Click the **+** at the top right, then **New repository**.
3. Name it `keyburrow`, choose **Public**, leave everything else alone, and click **Create repository**.
4. On the next page, click the link **uploading an existing file**.
5. In File Explorer, open this `keyburrow` folder, press **Ctrl+A** to select everything inside it, and drag it all onto the GitHub page. Drag the contents, not the folder itself: `index.html` must be at the top level.
6. Wait until the files are listed, including ones that start with `css/`, `js/` and `icons/`. Click **Commit changes**.
7. Click **Settings** (top of the repository), then **Pages** (left side).
8. Under **Branch**, change **None** to **main**, leave the folder as **/ (root)**, and click **Save**.
9. Wait a minute or two and refresh the page. Your address appears at the top: `https://YOUR-USERNAME.github.io/keyburrow/`

A public repository means anyone can see the code. Your progress is never uploaded. It stays on your iPad.

## Install it on your iPad

1. Open your address in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**, then **Add**. (On some versions Share is inside the **...** menu. If you see **Open as Web App**, leave it on.)
3. Open Keyburrow from the Home Screen once while you are online. After that it works offline.

Install it before you start playing. The Home Screen app and Safari keep separate progress.

## Update it later

In your repository choose **Add file > Upload files**, drag in everything from this folder again, and commit. Files with the same names are replaced. Open the app online and it fetches the new version in the background, then switches to it on the start screen or asks you on the path. Your progress is kept.

If you edit a file yourself, also raise the number in the `CACHE` line of `sw.js` (for example from `keyburrow-5` to `keyburrow-6`). Without that, iPads keep using the copy they saved.

## What each file does

| File | Job |
| --- | --- |
| `index.html` | The one page, with every screen in it |
| `css/style.css` | Colors, sizes and layout |
| `js/audio.js` | Piano sound and sound effects |
| `js/store.js` | Saved progress, XP, daily goal and streak rules |
| `js/keyboard.js` | The multi-touch piano |
| `js/mascot.js` | Drawings of Digby and the icons |
| `js/score.js` | Reads typed-out music such as `E4:q D4 C4:h` and draws it on a staff |
| `js/curriculum.js` | **Units 1 and 2**, and a guide to every kind of exercise |
| `js/builders.js` | Short helpers for writing lessons: scales, chords, songs, quizzes |
| `js/units-3-to-10.js` | **Units 3 to 10** |
| `js/units-11-to-17.js` | **Units 11 to 17**, intermediate and advanced |
| `js/sheet-1-to-6.js` | **Sheet Music units 1 to 6**: staff, note lengths, time, reading, sharps and flats, keys |
| `js/sheet-7-to-12.js` | **Sheet Music units 7 to 12**: intervals, chords, expression, tempo words, repeats, a whole page |
| `js/units.js` | The two paths, the order of the units, the five starting levels, the tests for moving up a level, and what is unlocked |
| `js/lesson.js` | Runs a lesson, with one function per exercise type |
| `js/celebrate.js` | Flying notes and sparks |
| `js/path.js` | The scrolling burrow |
| `js/app.js` | Connects the screens together |
| `sw.js` | Offline mode. New files must be added to its list |
| `manifest.webmanifest` | Name, icon and colors for the installed app |
