/* Camera menu of the Marshall CV504-WP, from its user manual. It is the menu of the CV504 (../marshall-cv503/menus.js) without the sound page and with a longer DAY/NIGHT page. Printed page numbers differ; two printed pages share every page of the PDF. */
const WPMAN = 'https://marshall-usa.com/pdf/CV504-WP_manual.pdf', WPAGE = p => WPMAN + '#page=' + (Math.floor(p / 2) + 1);
CVPAGE = WPAGE; window.CVXP = { open: 4, exit: 12, reset: 12, combo: 12, ae: 2 };
{
const old = window.CVPOVMENU, R = (n, d, w, o, x) => ({ n, d, w, ...(o ? { o } : {}), ...x }), NR = ' The manual does not give the range.';
const PG = { 'WB CONTROL': 5, 'AE CONTROL': 6, 'DAY/NIGHT': 7, 'IMAGE CONTROL': 8, DNR: 8, SPECIAL: 9, 'PICTURE STYLE': 11, MATRIX: 11, DETAIL: 11, SETUP: 10, COMMUNICATION: 10, 'SYSTEM INFO': 10, RESET: 12 };
window.CVPOVMENU = () => { const M = old(1); delete M.AUDIO; for (const n in M) M[n].p = PG[n];
 M['DAY/NIGHT'].rows = [R('MODE', 'AUTO', 'AUTO changes between day and night by the light. DAY and NIGHT stay as they are.', ['AUTO', 'DAY', 'NIGHT']), R('DELAY [SEC]', '5', 'How long the camera waits before it changes.' + NR), R('D->N LEVEL', '22', 'Light level for the change from day to night.' + NR), R('N->D LEVEL', '12', 'Light level for the change from night to day.' + NR), R('NIGHT COLOR', 'OFF', 'ON keeps the picture in colour.', ['ON', 'OFF']), M['DAY/NIGHT'].rows.find(r => r.back)];
 return M; };
}
