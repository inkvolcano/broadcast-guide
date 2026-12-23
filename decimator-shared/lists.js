/* Option lists that the MD-HX (manual version 1.3) and MD-CROSS V2 (manual version 1.3) have in common. Checked against both manuals. */
const DECI = (() => {
  const yn = ['No', 'Yes'], A = 'ANAMORPHIC (IN and OUT have same aspect)';
  const time = ['5 seconds', '15 seconds', '30 seconds', '1 minute', '5 minutes', '10 minutes', '30 minutes', 'Never'];
  const asp = s => [A, ...s.split('|').map(x => { const [i, o] = x.split('>'), w = t => t.replace(/^(\S+) (\S+) (\S+)$/, '$1 with $2 $3'); return `IN=${w(i)},OUT=${w(o)}`; })];
  const sd2sd = asp('16:9 FS>14:9 16:9 LB|16:9 FS>4:3 16:9 LB|16:9 FS>14:9 16:9 CC|16:9 FS>4:3 16:9 CC|16:9 14:9 PB>4:3 14:9 LB|16:9 14:9 PB>4:3 14:9 CC|16:9 14:9 PB>16:9 14:9 ZM|16:9 4:3 PB>14:9 4:3 PB|16:9 4:3 PB>16:9 4:3 ZM|16:9 4:3 PB>14:9 4:3 ZM|14:9 FS>16:9 14:9 PB|14:9 FS>4:3 14:9 LB|14:9 FS>4:3 14:9 CC|14:9 FS>16:9 14:9 ZM|14:9 4:3 PB>16:9 4:3 PB|14:9 4:3 PB>16:9 4:3 ZM|14:9 4:3 PB>14:9 4:3 ZM|14:9 16:9 LB>4:3 16:9 LB|14:9 16:9 LB>14:9 16:9 CC|14:9 16:9 LB>4:3 16:9 CC|4:3 FS>16:9 4:3 PB|4:3 FS>14:9 4:3 PB|4:3 FS>16:9 4:3 ZM|4:3 FS>14:9 4:3 ZM|4:3 16:9 LB>14:9 16:9 LB|4:3 16:9 LB>14:9 16:9 CC|4:3 16:9 LB>4:3 16:9 CC|4:3 14:9 LB>16:9 14:9 PB|4:3 14:9 LB>4:3 14:9 CC|4:3 14:9 LB>16:9 14:9 ZM');
  const sd2hd = asp('16:9 14:9 PB>16:9 14:9 ZM|16:9 4:3 PB>16:9 4:3 ZM|14:9 FS>16:9 14:9 PB|14:9 FS>16:9 14:9 ZM|14:9 4:3 PB>16:9 4:3 PB|14:9 4:3 PB>16:9 4:3 ZM|4:3 FS>16:9 4:3 PB|4:3 FS>16:9 4:3 ZM|4:3 14:9 LB>16:9 14:9 PB|4:3 14:9 LB>16:9 14:9 ZM');
  const hd2sd = asp('16:9 FS>14:9 16:9 LB|16:9 FS>4:3 16:9 LB|16:9 FS>14:9 16:9 CC|16:9 FS>4:3 16:9 CC|16:9 14:9 PB>4:3 14:9 LB|16:9 14:9 PB>4:3 14:9 CC|16:9 14:9 PB>16:9 14:9 ZM|16:9 4:3 PB>14:9 4:3 PB|16:9 4:3 PB>16:9 4:3 ZM|16:9 4:3 PB>14:9 4:3 ZM');
  const hd2hd = asp('16:9 14:9 PB>16:9 14:9 ZM|16:9 4:3 PB>16:9 4:3 ZM');
  const fmt = ['SD 720x487i59.94', 'SD 720x576i50', 'ED 720x487p59.94', 'ED 720x576p50', ...['i60', 'i59.94', 'i50', 'psf30', 'psf29.97', 'psf25', 'psf24', 'psf23.98', 'p30', 'p29.97', 'p25', 'p24', 'p23.98'].map(x => 'HD 1920x1080' + x), ...['60', '59.94', '50', '30', '29.97', '25', '24', '23.98'].map(x => 'HD 1280x720p' + x), '3G 1920x1080p60', '3G 1920x1080p59.94', '3G 1920x1080p50'];
  const pairs = [1, 2, 3, 4].flatMap(g => [1, 2].map(p => `Group ${g} Pair ${p}`)).concat('Off');
  const how = (a, b) => `Shape conversion used when the scaler goes from ${a} to ${b}. The manual names each choice by the shape that comes in and the shape that goes out, with short codes such as LB, PB, CC and ZM. It does not explain the codes.`;
  return { yn, time, A, sd2sd, sd2hd, hd2sd, hd2hd, fmt, pairs, how };
})();
