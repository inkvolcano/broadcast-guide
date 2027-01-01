/* TVLogic LVM-174W, from the Operation Manual v1.2 that it shares with the LVM-212W (printed page = picture number). The menu is in ../tvlogic-classic/grey.js. */
const TV = {
  name: 'LVM-174W', keys: 3, W: 1920, H: 1080, px: 1366, manual: 'https://www.manualsdir.com/manuals/753381/tvlogic-lvm-174w.html', nomh: 1,
  pin: [31, 7], pf: [33, 8], ppw: 7, pmn: [12, 13], ptal: [7, 17], pscan: [34], phot: 8,
  front: [
    { id: 'source', n: 'SOURCE', src: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], list: 1, p: [7, 31], what: 'Opens a list with all inputs. Turn the knob and press it to choose. Press the button again to close the list.', k: 'input sdi hdmi dvi composite component ingang' },
    { id: 'scan', n: 'SCAN', row: 'scan', p: [7, 34], what: 'Changes how much of the picture you see and how large it is. Each press goes to the next one that fits the signal.', k: 'overscan underscan zoom pixel' }, { id: 'aspect', n: 'ASPECT', row: 'asp', p: [8, 33], what: 'Changes the shape of the picture: 16:9, 4:3, 2.35:1, 1.85:1, 15:9, 16:10 or automatic.', k: 'ratio 4:3 16:9 beeldverhouding' }, { id: 'marker', n: 'MARKER', row: 'men', p: [8, 16], what: 'Switches the marker lines on or off. Which lines you see, you choose in the menu under Marker.', k: 'frame lines safe area kader' }],
};
TV_GREY(TV);
