/* DMON-16SL menus: hardware manual for firmware version 1.2, printed pages 2 to 9. The settings are in ../decimator-shared/dmon-menus.js. No GPI, audio meters or graticules on this model. */
const MENU = DmonMenu({
  n: 16, outs: 0, steps: '1 to 4, 5 to 8, 9 to 12 and 13 to 16',
  st: [['1:3GA 1080p59.94', '2:HD 720p50', '3:SD 480i59.94', '4:HD 1080i59.94'], ['5:3GA 1080p60', '6:3GB 1080p50', '7:3GA 1080p60', '8:3GB 1080p59.94'], [' 9:HD 1080p24', '10:HD 720p50', '11:SD 480i59.94', '12:HD 1080i59.94'], ['13:SD 576i50', '14:HD 720p24', '15:SD 480i59.94', '163GB 1080p59.94']],
  pg: { s: '2', c: '2 2 3 3 3 4 4 4 5 5 5', r: '5', k: '6 6 6 6 7 7 7', n: '7 8 8 8', u: '8 8 8 8 9 9 9' },
  no: ['tal', 'ttr', '3gb', 'osa', 'sa', 'st', 'cc'],
  fmt: ['SD 720x487i59.94', 'SD 720x576i50', ...['i60', 'i59.94', 'i50', 'p60', 'p59.94', 'p50', 'p30', 'p29.97', 'p25', 'p24', 'p23.98'].map(x => 'HD 1920x1080' + x), ...['60', '59.94', '50', '30', '29.97', '25'].map(x => 'HD 1280x720p' + x)],
  fmtSay: 'The video format that the multiviewer makes. The manual speaks of 26 formats, but lists these 19.',
  b2s: ['5 seconds', '15 seconds', '30 seconds', '1 minute', '5 minutes', '30 minutes', 'Never']
});
