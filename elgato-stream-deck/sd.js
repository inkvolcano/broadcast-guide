/* Texts that are the same for every Stream Deck that uses the Stream Deck app. Facts: Elgato's quick start guides and help articles, read on 25 December 2026. */
const SdText = (url, name, P) => { const H = 'https://help.elgato.com/hc/en-us/articles/', R = (t, id, s = 'whole page') => ({ t: 'Help article', n: t, s, u: H + id });
  const A = { spec: id => R('Technical Specifications', id), saver: R('Set an image or GIF as a screensaver', '26543873678477'), pin: R('Pinned Actions and Folders', '26638431612429'), orient: R('Device Orientation', '7263686744461'), firm: R('Firmware update, with a picture of the preferences', '26575074499853'), xlg: { t: 'Other guide', n: 'Stream Deck + XL Quick Start Guide', s: 'Navigate Pages', u: 'https://www.elgato.com/us/en/explorer/products/stream-deck/elgato-stream-deck-plus-xl-quick-start-guide/' } };
  const own = (k, r) => P[k] ? { p: P[k] } : { ref: r || { ...A.xlg, s: { act: 'Setting Up Actions', page: 'Navigate Pages', prof: 'Create Profiles', multi: 'Advanced Key Functions', fold: 'Organize Folders', edit: 'Navigate Pages' }[k] || A.xlg.s } };
  return { A, own, manual: { url, name: name + ' (web page)', label: n => n, note: 'Links open the web page. The name of the section stands in the link.', page: () => url },
    menus: { title: 'The Stream Deck app', intro: 'You set up the keys in the free Stream Deck app on your computer. This is a working copy of the screens that Elgato pictures. Tap an action, then tap a key, or drag it.', frame: 'menu.html', tabs: [
      { n: 'Keys and actions', items: [
        { n: 'List of actions', go: 'main', what: 'The list on the right. Put an action on a key, and change its settings below the keys.', ...own('act') },
        { n: 'Create Folder', go: 'folder', what: 'Turns a key into a folder with more keys. The back key leaves the folder.', ...own('fold') },
        { n: 'Multi Action', go: 'multi', what: 'One press starts a series of actions.', ...own('multi') },
        { n: 'Menu of the right mouse button', go: 'main', what: 'Right-click a key to copy, delete or move it.', ...own('edit') },
        { n: 'Pin', go: 'main', what: 'A pinned action shows on every page of the profile, on empty keys. This needs app version 6.6 or newer.', ref: A.pin }] },
      { n: 'Pages and profiles', items: [
        { n: 'Pages', go: 'pages', what: 'Up to 10 pages of keys in one profile. Add one with the plus.', ...own('page') },
        { n: 'Profiles', go: 'profile', what: 'A set of keys for one program or job. Change it by hand, or let it change when a program comes to the front.', ...own('prof') }] },
      { n: 'Preferences, Devices', items: [
        { n: 'Device Name', go: 'prefs', what: 'The name of this Stream Deck in the app.', ref: A.firm },
        ...(P.noOrient ? [] : [{ n: 'Device Orientation', go: 'prefs', what: 'Turns the pictures when the device stands on another side.', opts: 'Standard, 90°, 180°, 270°', ref: A.orient }]),
        { n: 'Sleep After', go: 'prefs', what: 'How long the device waits before it sleeps or shows the screensaver.', opts: 'Never, 5, 15 or 30 minutes, 1 or 2 hours', ref: A.saver },
        { n: 'Set Screensaver...', go: 'saver', what: (P.still ? 'Shows a picture over all keys. This device does not support moving pictures.' : 'Shows a picture or GIF over all keys.') + ' This needs app version 6.6 or newer.', ref: A.saver },
        { n: 'Brightness', go: 'prefs', what: 'How bright the keys are.', ref: A.firm },
        { n: 'Firmware Version', go: 'prefs', what: 'The version in the device, with a button when there is new firmware.', ref: A.firm }] }] },
    tasks: [
      { n: 'Put an action on a key', say: 'assign button program shortcut set up key toets instellen actie', steps: ['Open the Stream Deck app.', 'Drag an action from the list on the right to a key.', 'Change its settings below the keys.'], ...own('act'), c: ['keys'], go: 'main' },
      { n: 'Change the picture on a key', say: 'icon image custom gif appearance plaatje pictogram', steps: ['Choose the key in the app.', `Set your own picture. ${P.px} works best.`, 'Or use a set of icons from Elgato Marketplace.'], ...own('look'), c: ['keys'] },
      { n: 'Make a folder', say: 'group more keys submenu map', steps: ['Drag Create Folder to a key.', 'Open the folder and drag actions into it.', 'Press the back key to leave the folder.'], ...own('fold'), c: ['keys'], go: 'folder' },
      { n: 'Add more pages', say: 'extra keys page swipe pagina', steps: ['Click the plus below the keys.', 'You can have up to 10 pages.'], ...own('page'), c: ['keys'], go: 'pages' },
      { n: 'Change keys per program', say: 'smart profile switch app automatically profiel wisselen', steps: ['Open the profile menu under the device name.', 'Choose New Profile and set up its keys.', 'Let it switch by itself when that program is in front.'], ...own('prof'), c: ['keys'], go: 'profile' },
      { n: 'Make the keys brighter or darker', say: 'brightness dim screen light helderheid feller', steps: ['Click the gear in the app.', 'Open the tab Devices.', 'Move the slider Brightness.'], ref: A.firm, c: ['keys'], go: 'prefs' },
      { n: 'Set a screensaver', say: 'idle picture gif sleep schermbeveiliging', steps: ['Open the preferences in the app.', 'Click Set Screensaver...', P.still ? 'Choose a picture and click Set Image. This device does not support moving pictures.' : 'Choose a picture or GIF and click Set Image.'], ref: A.saver, c: ['keys'], go: 'saver' },
      { n: 'Copy, move or delete a key', say: 'remove clear duplicate wissen kopieren', steps: ['Right-click the key in the app.', 'Choose what to do.'], ...own('edit'), c: ['keys'], go: 'main' }] }; };
