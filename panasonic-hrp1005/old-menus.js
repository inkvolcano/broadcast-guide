/* AK-HRP1005: the earlier version of the AK-HRP1015. Both manuals were compared line by line: the menus, places and values are the same,
   except for what is changed here. Page numbers go through HRP05_P, from the manual of the 1015 (DVQP2379WA) to that of the 1005 (VQT5M32A). */
window.HRP15_NAME='AK-HRP1005';
(()=>{const PG={"8":9,"9":10,"10":11,"11":13,"12":14,"13":15,"14":16,"15":18,"16":19,"17":20,"18":21,"19":22,"20":23,"21":24,"22":25,"23":26,"24":27,"25":28,"26":29,"27":30,"28":31,"29":32,"30":33,"31":34,"32":35,"33":36,"34":37,"35":38,"36":39,"37":40,"38":41,"39":42,"40":43,"41":44,"42":45,"43":46,"44":47,"45":48,"46":49,"47":50,"48":51,"49":52,"50":53,"51":54,"52":55,"53":56,"54":57,"55":58,"56":59,"57":60,"58":61,"59":62,"60":63,"61":64,"62":65,"63":66,"64":67,"65":68,"66":69,"67":70,"68":71,"69":72,"70":73,"71":74,"72":75,"73":76,"74":77,"75":78,"76":79,"77":80,"78":81,"79":82,"80":83,"81":84,"82":85,"83":87,"84":88,"85":89,"86":90,"87":91,"88":92,"89":93,"90":94,"91":95,"92":96,"93":97,"94":98,"95":99,"96":100,"97":101,"98":102,"99":103,"100":104,"101":105,"102":106,"103":106,"104":107,"105":108,"106":109,"107":110,"108":111,"109":112,"110":113,"111":114,"112":115,"113":116,"114":117,"115":118,"116":119,"117":120,"118":121,"119":122,"120":123,"121":124,"123":125,"124":126,"125":129,"126":130,"127":131,"128":132,"129":133,"130":134,"131":135,"132":136,"133":137,"134":138,"135":139};
window.HRP05_P=p=>Array.isArray(p)?p.map(HRP05_P):PG[p]??p;
const R=ROP15,at=(m,n)=>{for(const pg of R.find(x=>x.no==m).pg)for(const r of pg)for(const c of r.c)if(c[3]==n)return[r,c]},drop=(m,n)=>{const[r,c]=at(m,n);r.c.splice(r.c.indexOf(c),1)};
R.splice(R.findIndex(m=>m.no=='47'),1);
for(const m of R){m.p=HRP05_P(m.p);for(const pg of m.pg)for(const r of pg)for(const c of r.c)if(c[7]?.p)c[7].p=HRP05_P(c[7].p)}
/* 33 SYSTEM CAM: five pages, no HDR SW, TALLY SIGNAL and TALLY CONT MD */
drop('33','HDR SW');drop('33','TALLY SIGNAL');const cam=R.find(m=>m.no=='33');cam.pg.length=5;for(const g of cam.pg[4][1].g)if(g[1]==2)g[1]=1;
/* 38 CONNECT SETTING: which camera needs which kind */
for(const pg of R.find(m=>m.no=='38').pg)for(const r of pg)for(const c of r.c)c[5]+=' Serial and LAN are for the AK-HC5000, AK-UC3000 and AK-UC4000, the kinds with (AK) for the AK-HC3500A and AK-HC3800, those with (AW) for the AK-UB300 with system version 07.0A or later.';
/* where a setting works, stated in this manual only */
const say=(no,t)=>{const m=R.find(x=>x.no==no);m.pg[0].forEach(r=>r.c.forEach(c=>{c[5]+=' '+t}))},cc='With an AK-UC4000 it works in the camera. With other cameras it works in the ',mix='CCU while the system format is UHD, and otherwise in the camera.';
for(const no of ['07','20','23'])say(no,cc+mix);for(const no of ['08','21','24'])say(no,cc+'CCU.');say('22','With an AK-UC4000 the value is fixed and cannot be changed.')
})();
