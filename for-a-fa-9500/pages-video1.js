// FA-9500 menus, video part 1 (manual pages 36 to 52). Form of the rows: see pages-video2.js.
(function(){
const avo=()=>g('36.1'),sep=()=>g('5.1')=='SEPIA'&&avo()=='OFF';
P(1,'VIDEO PROC AMP','PROCESS',36,[{l:'VIDEO LEVEL :',r:[0,200,.1],u:'%',f:1,w:6,d:100},{l:'CHROMA LEVEL:',r:[0,200,.1],u:'%',f:1,w:6,d:100},{l:'SETUP/BLACK :',r:[-20,100,.1],u:'%',f:1,w:6,d:0},{l:'HUE         :',r:[-179.8,180,.2],u:'\u00b0',f:1,w:6,d:0}]);
[[2,'WHITE LEVEL',36],[3,'BLACK LEVEL',37],[4,'GAMMA LEVEL',37]].forEach(([n,t,p])=>P(n,t,'CC',p,()=>{
 if(avo()=='AUTO')return ['RED  :NOT ADJUST','GREEN:NOT ADJUST','BLUE :NOT ADJUST','AVO IS USING IT'];
 if(sep())return n==4?[{l:'SEPIA:',r:[0,200,.5],u:'%',f:1,w:6,d:100,k:'4.2'}]:['RED  :NOT ADJUST','GREEN:NOT ADJUST','BLUE :NOT ADJUST','C.C MODE IS SEPIA'];
 return [...['RED  :','GREEN:','BLUE :'].map((l,i)=>({l,r:[0,200,.5],u:'%',f:1,w:6,d:100,k:n+'.'+(i+1)})),{l:'GROUP ADJUST',grp:[n+'.1',n+'.2',n+'.3'],step:.5,max:200,gd:100}]}));
P(5,'COLOR CORRECT','CC',38,()=>avo()!='OFF'?['MODE :NOT ADJUST','CURVE:NOT ADJUST','AVO IS USING IT']:[{l:'MODE :',o:['BALANCE','DIFFERENTIAL','SEPIA'],d:'BALANCE',k:'5.1',set:()=>{}},{l:'CURVE:',o:['CENTER','BLACK','WHITE'],d:'CENTER',k:'5.2'},...(ST['5.1']=='SEPIA'?[{l:'SEPIA LEVEL:',r:[0,100,.1],u:'%',f:1,w:6,d:25,k:'5.3'},{l:'SEPIA COLOR:',r:[-179.8,180,.2],u:'\u00b0',f:1,w:6,d:-160,k:'5.4'}]:[])]);
const A1=['AFD(4:3)','AFD-ALT(4:3)','AFD(16:9)','AFD-ALT(16:9)','4:3 L 16:9 T','4:3 L 14:9 T','4:3 L>16:9','4:3 F 4:3','4:3 L16:9PRTD','4:3 L 14:9','4:3 F ALT14:9','4:3 L ALT14:9','4:3 L ALT 4:3','16:9 L>16:9','16:9 F 16:9','16:9 P 4:3','16:9 F PRTD','16:9 P 14:9','16:9P ALT14:9','16:9F ALT14:9','16:9F ALT4:3'],
 A2=['AFD','AFD-ALT','16:9 L>16:9','16:9 F 16:9','16:9 P 4:3','16:9 F PRTD','16:9 P 14:9','16:9P ALT14:9','16:9F ALT14:9','16:9F ALT4:3'];
const an=[8,7,6,5,4,3,2,1].map(i=>'WEAK'+i).concat('NORMAL',[1,2,3,4,5,6,7,8].map(i=>'STRONG'+i));
[1,2].forEach(c=>{const n=c==1?6:21,b='CONV'+c,q=(a,z)=>c==1?a:z,no=t=>()=>byp(b)?(t||'NOT ADJUST'):null,m=()=>g(n+'.1');
 P(n,b+' U/D MODE',b,q(41,48),[{l:b+' :',o:['BY-PASS','SD','1080i','720p','1080PsF','1080p(3G)'],d:'BY-PASS'},()=>({l:'ASPECT:',o:m()=='SD'?A1:A2,d:m()=='SD'?'AFD(4:3)':'AFD',k:n+'a'+(m()=='SD'?'S':'H')}),'',()=>inFmt()+'>>'+outFmt(b)]);
 P(n+1,b+' SIZE/POS',b,q(43,49),[{l:'H SIZE:',r:[50,150,.1],u:'%',f:1,w:6,d:100,na:no()},{l:'V SIZE:',r:[50,150,.1],u:'%',f:1,w:6,d:100,na:no()},{l:'H POS :',r:[-960,960,2],u:'PIXEL',w:5,d:0,na:no()},{l:'V POS :',r:[-540,540,1],u:'LINE',w:5,d:0,na:no()}]);
 P(n+2,b+' CROPPING',b,q(44,50),[{l:'LEFT  :',r:[0,960,2],u:'PIXEL',w:4,d:0,na:no()},{l:'RIGHT :',r:[0,960,2],u:'PIXEL',w:4,d:0,na:no()},{l:'TOP   :',r:[0,540,1],u:'LINE',w:4,d:0,na:no()},{l:'BOTTOM:',r:[0,540,1],u:'LINE',w:4,d:0,na:no()}]);
 P(n+3,b+' IMPROVE',b,q(45,51),[{l:'MOTION:',o:['FIELD','ADAPTIVE','FRM(ODD 1st)','FRM(EVEN 1st)'],d:'ADAPTIVE',k:'motion'},{l:'ANTIALIAS H:',o:an,d:'NORMAL',na:no('NOT ADJ')},{l:'ANTIALIAS V:',o:an,d:'NORMAL',na:no('NOT ADJ')},{l:'ENHANCE :',o:[0,1,2,3,4,5,6,7,8].map(i=>'LEVEL'+i),d:'LEVEL0',na:no()}]);
 P(n+4,b+' SIDE RGB',b,q(46,52),[...['RED  :','GREEN:','BLUE :'].map(l=>({l,r:[0,255,1],w:3,d:0,na:no()})),()=>byp(b)?'':{l:'GROUP ADJUST',grp:[1,2,3].map(i=>(n+4)+'.'+i),step:1,max:255,gd:0}]);
});
})();
