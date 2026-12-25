/* The KUMO models in this guide. n = inputs = outputs (no = outputs where that differs), ru = height in rack units. */
window.KU_MODELS={
 'cp2':{t:'KUMO CP2',panel:32,ru:2,d:33.02,kg:'1.0 kg',watt:'4 W typical, 9.6 W max',sp:90,rtr:'6464-12g'},
 'cp':{t:'KUMO CP',panel:16,ru:1,d:33.02,kg:'0.6 kg',watt:'2.5 W typical, 6 W max',sp:91,rtr:'3232-12g'},
 '1616-12g':{t:'KUMO 1616-12G',n:16,ru:1,d:39.12,kg:'0.7 kg',watt:'16 W typical, 18 W max',sp:85,g12:1,cp:'cp2'},
 '3232-12g':{t:'KUMO 3232-12G',n:32,ru:2,d:39.12,kg:'2.1 kg',watt:'24 W typical, 25.2 W max',sp:82,g12:1,cp:'cp2',sn:'1RT833015'},
 '6464-12g':{t:'KUMO 6464-12G',n:64,ru:4,d:39.37,kg:'4.2 kg',watt:'50 W typical, 72 W max',sp:78,g12:1,cp:'cp2'},
 '1604':{t:'KUMO 1604',n:16,no:4,ru:1,d:39.12,kg:'0.6 kg',watt:'7 W typical, 9.6 W max',sp:88,cp:'cp2'},
 '1616':{t:'KUMO 1616',n:16,ru:1,d:39.12,kg:'0.7 kg',watt:'13 W typical, 21.6 W max',sp:87,cp:'cp2'},
 '3232':{t:'KUMO 3232',n:32,ru:2,d:39.12,kg:'2.1 kg',watt:'18 W typical, 43.2 W max',sp:84,cp:'cp2'},
 '6464':{t:'KUMO 6464',n:64,ru:4,d:39.12,kg:'4.2 kg',watt:'32 W typical, 36 W max',sp:80,cp:'cp2'}
};
