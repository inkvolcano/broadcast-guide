/* The LV 5330 has the same case as the LV 5333 (front drawing on manual p. 17, rear p. 19, top and bottom p. 20): the shared model in leader-lv5333/model.js with the other name, key and connector. */
const LV5330 = k => LV5333(k, { name: 'LV 5330', key: ['vf', 'VIEW', 'FINDER'], bnc: ['vfi', 'INPUT 75Ω\nVIEW FINDER'], watt: '18W max', sn: 'SER.', top: 1 });
