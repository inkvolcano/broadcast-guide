/* What the MD-LX sends where, from the four modes and the colour codes in the maker's brochure. Shared by the page and by menu.html. */
const FLOW = {
  modes: [
    { n: 'Auto Select', what: 'The active input goes to all outputs. If both inputs are active, SDI goes to HDMI and HDMI goes to SDI.' },
    { n: 'HDMI IN to SDI OUT and SDI IN to HDMI OUT', what: 'Two separate conversions at the same time, one in each direction.' },
    { n: 'SDI IN to HDMI and SDI OUT', what: 'The SDI input goes to both outputs.' },
    { n: 'HDMI IN to HDMI and SDI OUT', what: 'The HDMI input goes to both outputs.' }
  ],
  signals: ['No signal', 'SD', 'HD or 3G'],
  lock: ['Orange', 'Red', 'Green'],
  /* returns the input that feeds each output: 'h' (HDMI), 's' (SDI) or '' when neither input is active */
  route(mode, h, s) {
    if (mode == 1) return { hdmi: 's', sdi: 'h' };
    if (mode == 2) return { hdmi: 's', sdi: 's' };
    if (mode == 3) return { hdmi: 'h', sdi: 'h' };
    return h && s ? { hdmi: 's', sdi: 'h' } : h ? { hdmi: 'h', sdi: 'h' } : s ? { hdmi: 's', sdi: 's' } : { hdmi: '', sdi: '' };
  }
};
