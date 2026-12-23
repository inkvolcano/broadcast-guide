// HyperDeck Studio family: which model has what (manual p.5, 6, 11, 12, 18, 30, 31 and the maker's tech specs page).
var HD_MODELS = {
  '4kpro': {id:'4kpro', name:'HyperDeck Studio 4K Pro', panel:'rack', std:'2160p30', top:'2160p60', sdi:'12G-SDI', eth:'10GbE', usb:'10Gb/s', iec:2, m2:1, uhd:1, monitor:1, speaker:1, hdmiIn:1, input:1, remoteOut:1, tc:'XLR', sdiOut:2, slots:['ssd1','ssd2','sd1','sd2']},
  'hdpro': {id:'hdpro', name:'HyperDeck Studio HD Pro', panel:'rack', std:'1080p30', top:'2160p30', sdi:'6G-SDI', eth:'1GbE', usb:'5Gb/s', iec:1, monitor:1, speaker:1, hdmiIn:1, input:1, remoteOut:1, tc:'XLR', sdiOut:2, slots:['ssd1','ssd2','sd1','sd2']},
  'hdplus': {id:'hdplus', name:'HyperDeck Studio HD Plus', panel:'plus', std:'1080p30', top:'2160p30', sdi:'6G-SDI', eth:'1GbE', usb:'5Gb/s', iec:1, monitor:1, speaker:1, hdmiIn:1, input:1, remoteOut:1, tc:'BNC', sdiOut:2, slots:['sd1','sd2']},
  'hdmini': {id:'hdmini', name:'HyperDeck Studio HD Mini', panel:'mini', std:'1080p30', top:'1080p60', sdi:'3G-SDI', eth:'1GbE', usb:'5Gb/s', iec:1, monitor:0, speaker:0, hdmiIn:0, input:0, remoteOut:0, tc:'BNC', sdiOut:1, slots:['sd1','sd2']}
};
