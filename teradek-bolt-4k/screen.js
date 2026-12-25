/* start screens of the six units, as in the photos */
const B4_START = u => ({ u, scr: u.endsWith('rx') ? 'rx' : 'tx', fq: u.endsWith('rx') ? 5710 : 5510, vf: u.startsWith('xt') ? '4K23*UHD' : '4K30*UHD' });
