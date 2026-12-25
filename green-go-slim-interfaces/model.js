/* Green-GO slim interfaces, 41 x 95 x 119 mm. Shape and places: Green-GO's technical drawings PRO-GGO-SI2WR, -SI4WR and -RDX (read from the lines in the PDF, in mm). Colours and printing: photos and pictures in the online manual. 1 unit = 9.5 mm. Lies flat: logo up, display to the front (+z). */
function buildSI(k,id){
 const H=HL(k,1/9.5),P=GGP(k,H),root=H.group(null),{front,back:B}=P.slim(root),st=s=>s&&s[id]||SI0(id);
 P.slimFront(front,(c,W,h,s)=>siDraw(c,W,h,st(s)),()=>[SILED,SILED,SILED,SILED]);
 P.D(B,-24,-1.9,'net',P.eth);
 if(id=='si2wr')P.D(B,24.1,-1.9,'line2',P.xf());
 if(id=='si4wr'){P.D(B,0,-1.9,'out',P.xm(P.P3));P.D(B,24.1,-1.9,'in',P.xf())}
 if(id=='rdx'){const g=H.group(B,17,-8.2,0);P.dsub(g);k.part('radio',g,{zoom:4,n:[0,0,1]});
  const s=H.group(B,-4.5,-9.3,0);s.add(H.box(5,10,1.2,.2,k.mat('#0b0c0d'),.05));for(const x of [-1.15,1.15]){H.put(s,H.box(1.9,4.2,.1,.05,'#d9dedf',.01),x,2.5,1.2);H.put(s,H.box(1.7,1.9,1,.1,k.mat('#101213'),.05),x,3.55,1.2)}H.put(s,H.text('1',1.8,'#d9dedf',{w:700}),-1.15,-1.1,1.25);H.put(s,H.text('2',1.8,'#d9dedf',{w:700}),1.15,-1.1,1.25);H.put(s,H.text('ON',1.7,'#d9dedf',{w:700}),-.5,-3.5,1.25);H.put(s,H.text('↓',1.9,'#d9dedf',{w:700}),1.6,-3.5,1.25);k.part('jumpers',s,{zoom:3,n:[0,0,1]})}
 return root}
