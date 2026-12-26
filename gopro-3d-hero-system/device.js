/* GoPro 3D HERO System (2010): housing and sync cable for two HD HERO 1080 cameras */
{const MAN='https://static-sl.insales.ru/files/1/626/3482226/original/3D_HERO_System_инструкция_ENG.pdf';
Guide({title:'GoPro 3D HERO System',maker:'GoPro',example:'record 3D video',
intro:'A waterproof housing and a sync cable for two HD HERO 1080 cameras, to record in 3D. The cameras are not in the box. Turn the model and tap any part to read what it does.',
manual:{url:MAN,name:'3D HERO System User Manual',date:'12 pages',page:p=>MAN+'#page='+p,note:'GoPro\'s own manual, in the copy of a Russian shop.'},
sources:[{n:'ecoustics.com: size of the housing',url:'https://www.ecoustics.com/products/gopro-3d-hero-camera-system/'},{n:'HD HERO 1080 Instructions, for the cameras',url:'https://static.gopro.com/content/dam/help/hd-hero/manuals/HD-HERO-UM-ENG-110110.pdf'}],
modelNote:'The manual gives no size. The housing is 130 mm wide and 62 mm high, from a review. The places on the front are measured in the straight drawing on page 3 and match the two cameras inside. The depth of the housing and the shape of the closing bar are read from photos.',
dist:27,center:[0,-1,0],floor:-6.6,
views:{corner:{n:'Overview',az:-24,el:16,d:26},front:{n:'Front',az:0,el:0,d:24.5},back:{n:'Back',az:180,el:4,d:24.5},cable:{n:'Sync cable',az:205,el:14,d:21},under:{n:'Mounts',az:-20,el:-22,d:23},top:{n:'Top',az:0,el:62,d:24}},
extras:[{id:'housing',n:'Housing',on:true},{id:'mount',n:'Center mount',on:true}],
groups:[{id:'house',n:'Housing',zoom:22},{id:'cams',n:'Cameras and cable',zoom:20},{id:'mounts',n:'Mounts',zoom:18}],
controls:[
{id:'master',x:'housing',n:'Master shutter button',g:'house',what:'Starts and stops both cameras at the same time.',use:'It works as one button only with the sync cable in both cameras and the same settings on both.',p:[3,6],k:'record start stop'},
{id:'pr',x:'housing',n:'Power button of the right camera',g:'house',what:'Presses the Power/Mode button of the right camera.',p:[3,6],k:'on off mode'},
{id:'pl',x:'housing',n:'Power button of the left camera',g:'house',what:'Presses the Power/Mode button of the left camera, which is upside down in the housing.',p:[3,6],k:'on off mode'},
{id:'housing',x:'housing',n:'Waterproof housing',g:'house',what:'Holds both cameras side by side.',use:'Tap Housing at the top of the model to look inside.',warn:'Page 12 says that the warranty does not cover a leaking housing.',p:[3,5,9,12],k:'case waterproof underwater'},
{id:'door',x:'housing',n:'Back door',g:'house',what:'Opens to put in the cameras and the cable. It folds down.',warn:'Close it only when the sync cable is fully in and flat against the cameras.',p:[4,5],k:'open close'},
{id:'camr',n:'Right camera',g:'cams',what:'An HD HERO 1080, the right way up. The sync cable sets it to UP.',use:'Its files go into the folder 100G_3D_R and start with 3D_R.',p:[3,5,10],k:'hd hero 1080'},
{id:'caml',n:'Left camera',g:'cams',what:'An HD HERO 1080, upside down. The sync cable sets it to UPd, so the picture is the right way up.',use:'Its files go into the folder 100G_3D_L and start with 3D_L.',p:[3,5,10],k:'hd hero 1080 upside down'},
{id:'syncr',n:'3D HERO Sync Cable, side R',g:'cams',what:'Goes into the HERO BUS port of the right camera.',use:'Pull it out and put it back in to return both cameras to the 3D setting.',warn:'Pull on the connectors, never on the cable between them. Keep it dry outside the housing.',p:[3,5,11],k:'sync connector'},
{id:'syncl',n:'3D HERO Sync Cable, side L',g:'cams',what:'Goes into the HERO BUS port of the left camera.',warn:'Pull on the connectors, never on the cable between them.',p:[3,5,11],k:'sync connector'},
{id:'fingers',x:'housing',n:'Mounting fingers',g:'mounts',what:'Three places for a mount. Use the two outer ones with two quick-release buckles for the most stable video.',p:[3,7],k:'attach buckle'},
{id:'adapter',x:'mount',n:'Center mount adapter',g:'mounts',what:'Fills the space at the outer fingers when you use only the center mount.',use:'Use one center mount for a helmet, chest or suction cup, not where there are hard shocks.',warn:'GoPro does not recommend the center mount for strong shocks or vibration.',p:[3,7,8],k:'spacer'},
{id:'screw',x:'mount',n:'Long thumb screw',g:'mounts',what:'Holds the center mount adapter and the buckle.',p:[8],k:'bolt knob'}],
menus:{tabs:[{n:'Settings that must match',p:[4,5,6],items:[
{n:'Resolution',what:'The same on both cameras. The cameras do not run in sync at different resolutions.',p:[6,9]},{n:'Record mode',what:'The same on both cameras.',p:6},{n:'Frame rate, NTSC or PAL',what:'The same on both cameras.',p:[4,6]},{n:'Exposure',what:'The same on both cameras.',p:4},{n:'Up and upside down',what:'The sync cable sets this by itself: UP on the right camera, UPd on the left.',p:[5,9]},{n:'Photo every X seconds',what:'2, 5, 10, 30 or 60 seconds. Every 1 second does not work in 3D.',opts:'2, 5, 10, 30, 60 seconds',p:6}]}]},
tasks:[
{n:'Put the cameras in the housing',say:'install, assemble, mount, monteren, plaatsen, in elkaar zetten',steps:['Charge both cameras and put an SD card in each. Set both to the same settings.','Open the back door.','Put in the right camera, the right way up.','Put in the left camera, upside down.','Push the sync cable into both HERO BUS ports: R in the right camera, L in the left.','Check that the cable is flat against the cameras. Close the door.'],c:['door','camr','caml','syncr','syncl'],p:[4,5]},
{n:'Record 3D video',say:'film, start, stop, opnemen, filmen',steps:['Turn on both cameras.','Check the resolution, record mode and frame rate on both.','Press the master shutter button.'],c:['pr','pl','master'],p:[6]},
{n:'Take 3D photos',say:'time lapse, foto\'s maken, interval',steps:['Set both cameras to Photo every X seconds, with 2 seconds or more.','Press the master shutter button.'],c:['pr','pl','master'],p:[6]},
{n:'Go back to the 3D settings',say:'reset, sync, herstellen, terugzetten',steps:['Unplug the sync cable from both cameras.','Plug it back in. The right camera goes to UP and the left to UPd.'],c:['syncr','syncl'],p:[5]},
{n:'Take out the sync cable',say:'remove, unplug, verwijderen, kabel losmaken',steps:['Hold each connector firmly.','Lift it straight away from the camera. Do not pull on the cable between the connectors.'],c:['syncr','syncl'],p:[5]},
{n:'Mount the housing',say:'attach, buckle, helmet, car, bevestigen, helm, auto',steps:['For the most stable video, use two quick-release buckles on the outer fingers.','For a helmet, chest or suction cup, use the center fingers with the center mount adapter and the long thumb screw.','Add the extension arms for a curved surface.'],c:['fingers','adapter','screw'],p:[7,8]},
{n:'Make a 3D file of the two videos',say:'edit, convert, software, bewerken, omzetten',steps:['Copy the files of both cameras to your computer.','Import them in GoPro CineForm Studio. It pairs the files into one 3D file.','Watch it with the red and blue glasses, or on a 3D TV.'],p:[2,10]},
{n:'Keep the right distance',say:'eye strain, too close, afstand, te dichtbij',steps:['At 720p and 960p, keep your subject at least 3 feet (about 1 m) away.','At 1080p, keep at least 5 feet (about 1.5 m).','Closer than that, the 3D picture strains your eyes.'],p:[9]}],
gaps:['The screens and the red lights of the two cameras do not have to blink at the same time (page 6).',
'When the battery or the card of one camera runs out, both save their file and stop (page 6).',
'Both cameras need the latest firmware first (page 2). The manual sends you to gopro.com/firmware and gopro.com/3D. I did not check if those downloads still exist.',
'The manual does not say how deep the housing can go, and does not name the black bar that closes the door.',
'The inside of the back door is simplified on the model. The buckles, extension arms and 3D glasses are not on it.',
'The screens on the model show the example from a product photo: file 004, resolution 3.'],
/* 130 x 62 mm, S = 1/10. Cameras: centers 29.5 mm from the middle, 3.7 mm down and up */
build(k){const S=1/10,g=GP(k,S),{put,rb,grp}=g,T=k.T,B=grp(null),BK=k.mat('#121213',{roughness:.35}),MET=k.mat('#c4c6c8',{metalness:.9,roughness:.25}),lcd=(c,w,h)=>HDLCD(c,w,h,{lcd:{t:'004',s:'3',i:['video','bat']}});
 for(const [s,id] of [[1,'camr'],[-1,'caml']]){const c=new T.Group;HDHERO(k,g,c,{v:1,lcd});if(s<0)c.rotation.z=Math.PI;put(B,c,-29.6*s,-3.7*s,0);k.part(id,c,{})}
 /* sync cable */
 for(const [s,id,l] of [[-1,'syncr','R'],[1,'syncl','L']]){const c=new T.Group;c.add(rb(20,37,6,2.4,k.mat('#a5a5a0',{metalness:.2,roughness:.5}),.5));put(c,rb(14,30,.3,1.6,k.mat('#b4b4af',{roughness:.5}),.05),0,0,6);put(c,k.ring(2.6*S,2.25*S,.06*S,'#2a2a2a'),0,s<0?12.5:-12.5,6.3);put(c,k.text(l,{h:3.2*S,color:'#2a2a2a',w:600}),0,s<0?12.4:-12.6,6.36);c.rotation.y=Math.PI;put(B,c,s*10.7,s<0?-3.7:3.7,-15.1);k.part(id,c,{n:[0,0,-1]})}
 put(B,rb(9,9,2.2,1,BK,.3),0,0,-19);
 /* clear housing, open at the lens windows */
 const CL=(o=.2)=>new T.MeshPhysicalMaterial({color:'#dfeaf0',transparent:true,opacity:o,roughness:.08,metalness:0,clearcoat:1,depthWrite:false,side:T.DoubleSide}),H=new T.Group;B.add(H);
 const cir=(x,r)=>g.arc(x,0,r,0,360,48),h=new T.Group;
 const rings=[[-17,126,60,6],[-16.6,127.4,61.4,7],[14,126,60,7]];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2,c=5*(1-Math.cos(a));rings.push([14+5*Math.sin(a),126-2*c,60-2*c,7-c*.4])}
 h.add(g.shell(rings,CL(),{front:1,holes:[cir(-17.9,15.6),cir(17.9,15.6)]}));h.children[0].traverse(m=>m.raycast=()=>{});
 for(const [w,hh,z] of [[130,62,-17.4],[128,61,-13.4]])put(h,k.frame(w*S,hh*S,2.2*S,2*S,7*S,CL(.35)),0,0,z);
 for(const x of [-34,0,34])for(const y of [-30,30])put(h,k.box(1.4*S,1.6*S,26*S,CL(.35)),x,y,0);
 /* frame of the lens windows: a black figure of eight with 10 screws, two glass windows */
 {const f=new T.Group,a0=Math.acos(17.9/18.4)*180/Math.PI+9,o=[...g.arc(-17.9,0,18.4,a0,360-a0,60),...g.arc(17.9,0,18.4,180+a0,540-a0,60)],s=k.shape(o.map(p=>[p[0]*S,p[1]*S]));for(const x of [-17.9,17.9]){const q=new T.Path;q.absarc(x*S,0,13.2*S,0,7,true);s.holes.push(q)}
  put(f,k.mesh(new T.ExtrudeGeometry(s,{depth:4.6*S,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelOffset:-.05,bevelSegments:3,curveSegments:60}),BK),0,0,19);
  for(const m of [-1,1])for(const a of [65,125,180,235,295]){const t=a*Math.PI/180,x=m*(17.9-Math.cos(t)*15.9),y=Math.sin(t)*15.9;put(f,k.cyl(1.15*S,.5*S,MET,{seg:20}),x,y,23.9);put(f,k.cyl(.5*S,.56*S,'#3a3b3d',{seg:6}),x,y,23.9)}
  for(const x of [-17.9,17.9]){put(f,k.cyl(13.3*S,.6*S,new T.MeshPhysicalMaterial({color:'#cfe0e6',transparent:true,opacity:.12,roughness:.02,clearcoat:1,depthWrite:false}),{seg:60}),x,0,22.6);put(f,k.ring(13.6*S,13*S,.3*S,MET),x,0,23.5)}h.add(f)}
 H.add(h);k.part('housing',h,{op:0});
 /* back door */
 {const d=new T.Group;d.add(g.shell([[-22.6,121,53,5],[-22,123,55,6],[-20.4,126,59,7],[-17.6,129,61.6,7]],CL(.22),{back:1}));d.children[0].traverse(m=>m.raycast=()=>{});put(d,k.frame(121*S,53*S,1.4*S,1.6*S,6*S,k.mat('#c9ccca',{roughness:.7})),0,0,-18.6);for(const x of [-34,0,34])put(d,rb(9,6,5,2,CL(.4),.5),x,-31,-23);H.add(d);k.part('door',d,{n:[0,0,-1]})}
 /* closing bar */
 {const b=new T.Group,bar=k.mesh(new T.ExtrudeGeometry(k.shape([[-13,0],[-14,2.2],[-13,4],[-9,5.4],[9,5.4],[14,3.4],[15.4,.6],[15,-1.6],[13.4,-1.6],[13,0]].map(p=>[p[0]*S,p[1]*S])),{depth:82*S,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelOffset:-.05,bevelSegments:2}),BK);bar.rotation.y=Math.PI/2;put(b,bar,-41,31.2,-2);for(const x of [-20,1,22])put(b,k.box(7*S,.7*S,20*S,'#050505'),x,36.5,-1);H.add(b);k.part('housing',b,{})}
 /* plungers */
 const plug=(p,id,x,y,z,r,rot)=>{const e=new T.Group;put(e,k.ring((r+2.2)*S,(r+.4)*S,3*S,CL(.45)),0,0,0);const b=new T.Group;b.add(k.cyl(r*S,4.6*S,MET,{seg:36}));put(b,k.cyl(r*.86*S,.3*S,k.mat('#e4e6e8',{metalness:.9,roughness:.15}),{seg:36}),0,0,4.6);e.add(b);if(rot)e.rotation.x=-Math.PI/2;put(p,e,x,y,z);k.part(id,e,{press:.06})};
 plug(H,'pr',-48.2,-13.6,18.8,3.6);plug(H,'pl',48.2,13.6,18.8,3.6);plug(H,'master',-45.2,30.4,2,3.6,1);
 /* fingers: two prongs on the outer places, two in the middle */
 const fin=(m,w,o=1)=>{const s=new T.Shape;s.moveTo(-7.4*S,0);s.lineTo(-7.4*S,-7.5*S);s.absarc(0,-9.5*S,7.4*S,Math.PI,0,false);s.lineTo(7.4*S,0);s.closePath();const q=new T.Path;q.absarc(0,-9.5*S,2.6*S,0,7,true);s.holes.push(q);const e=k.mesh(new T.ExtrudeGeometry(s,{depth:w*S,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,curveSegments:28}),m);e.rotation.y=Math.PI/2;return e};
 {const f=new T.Group;for(const x of [-37.4,-31.6,-3.2,2.6,31.6,37.4])put(f,fin(CL(.5),2.9),x-1.45,-30.6,0);H.add(f);k.part('fingers',f,{at:[34*S,-38*S,0]})}
 /* center mount: adapter, buckle fork and thumb screw */
 const Q=new T.Group;B.add(Q);{const a=new T.Group;const c=k.mesh(new T.CylinderGeometry(7.2*S,7.2*S,22*S,40),BK);c.rotation.z=Math.PI/2;put(a,c,-17.5,-40.1,0);put(a,rb(17,13,15,2,BK,.4),-34.4,-38.8,-7.5);Q.add(a);k.part('adapter',a,{})}
 {const s=new T.Group,b=k.mesh(new T.CylinderGeometry(2.5*S,2.5*S,82*S,24),MET);b.rotation.z=Math.PI/2;put(s,b,-24,-40.1,0);const n=k.mesh(new T.CylinderGeometry(4.6*S,4.6*S,7*S,6),MET);n.rotation.z=Math.PI/2;put(s,n,16,-40.1,0);
  const kn=k.mesh(new T.CylinderGeometry(4.4*S,6*S,15*S,32),BK);kn.rotation.z=-Math.PI/2;put(s,kn,-57,-40.1,0);for(let i=0;i<3;i++){const a=i*Math.PI*2/3,w=rb(9,5.4,9,2,BK,.6);w.rotation.x=a;put(s,w,-66,-40.1-Math.sin(-a)*5.4,Math.cos(a)*5.4-4.5*Math.cos(a))}Q.add(s);k.part('screw',s,{})}
 {const m=new T.Group;for(const x of [-6.2,-.3,5.6]){const f=fin(BK,2.7);f.rotation.x=Math.PI;f.rotation.y=-Math.PI/2;put(m,f,x+(-1.35),-49.6,0)}put(m,rb(27,34,6,3,BK,.6),0,0,0);m.children[3].rotation.x=-Math.PI/2;m.children[3].position.set(0,-56*S,0);Q.add(m);k.part('adapter',m,{})}
 k.extra('housing',H);k.extra('mount',Q)}})}
