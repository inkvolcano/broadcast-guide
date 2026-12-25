/* TriCaster 855, 850, 455 and 450. Backs measured in the photos of the manuals (855/455 p. 23 and 24, 850/450 p. 23 and 24); bodies: ../vizrt-shared/oldtc.js */
function tc85(k,id){const n=id.replace(/\D/g,'');return n[0]=='8'?tcOld4(k,false,{sub:'TCXD'+n,ital:n=='850',psu:n=='850'?'old':'',inside:2}):tcOld2(k,true,{sub:'TCXD'+n,ital:n=='450',pc:'old'})}
