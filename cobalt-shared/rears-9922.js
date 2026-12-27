// Rear modules of the 9922-FS, from the drawings in Table 2-1 of its manual (V1.10, PDF pages 32 to 37). All but B are the same drawings as for the 9902-2UDX, so the places come from rears-9902.js (load it first).
const CB9922R=(()=>{const P={as:32,c:33,d:33,e:34,f:34,h:35,j:35,k:36,l:36,ms:37,n:37},o={};
for(const k in P){o[k]={...CB9902R[k],f:CB9902R[k].f.replace('9902-2UDX','9922-FS'),p:P[k]};delete o[k].d;
 if(k=='as')o.b={n:'B',f:'RM20-9922-FS-B',p:32,big:1,th:17,box:[18,12,356,738],line:[[79,181,65,181,65,240],[65,384,65,440,79,440],[221,184,207,184,207,232],[207,390,207,444,221,444]],
  c:[['ina',114,88,'SDI IN A','b'],['o1',266,88,'SDI OUT','b'],['ai1',113,505,'AES IN','b'],['ao1',263,505,'AES OUT','b'],['cvi',113,641,'CVBS IN','b'],['cvo',263,641,'CVBS OUT','b']],
  ph:[{b:[85,188,154,304],k:['G','−','+'],ids:['aai1']},{b:[85,321,154,437],k:['G','−','+'],ids:['aai2']},{b:[228,190,297,306],k:['+','−','G'],ids:['aao1']},{b:[228,323,297,441],k:['+','−','G'],ids:['aao2']}],
  t:[['1',170,246,17,90],['2',170,386,17,90],['1',311,250,17,90],['2',311,387,17,90],['AN-AUD IN',65,312,16,90],['AN-AUD OUT',207,311,16,90]]}}
return o})();
