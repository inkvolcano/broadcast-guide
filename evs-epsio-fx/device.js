/* EVS Epsio FX. The model is a drawing of its screens, cut into areas (screens.js). Pages: 1 to 24 = printed page of the user manual 1.2, July 2015 (file page = printed + 8). i1 to i13 = printed page of the installation manual 1.00, March 2014 (file page = printed + 6). */
{
const U='https://archive.org/download/manualzilla-id-5967298/5967298.pdf',V='https://archive.org/download/manualzilla-id-5734099/5734099.pdf',{S,T:X,RG,svg}=EFX,T=(n,say,steps,c,p,go)=>({n,say,steps,c,p,...(go&&{go})}),I=(k,go)=>({n:X[k][0],...(go&&{go}),p:X[k][2],what:X[k][1]});
const GR={work:'Work screen',info:'Information window',serv:'Connection: EVS server',epsi:'Connection: Epsio server',sett:'Epsio FX settings',card:'Effects in the lists',bnc:'Connectors'},POS={
 el:[['Gray box with a line','No Epsio effect'],['Small round picture','A clip effect'],['Picture with a wheel','The playlist is on air. The effect starts when you go back to Edit on the LSM remote'],['Your own picture','An overlay'],['Orange with !','The overlay does not work here: too long for the clip, or on the first transition']],
 show:[['Blue cell','You can change it with the keyboard'],['Gray cell','Normal'],['Orange cell','Warning'],['Red cell','Error']],
 edit:[['Clip: picture','3 places for a still picture'],['Clip: series','3 places for a series of pictures'],['Transition','4 places, already filled']]};
Guide({
title:'EVS Epsio FX',maker:'EVS',example:'logo on a transition',
intro:'Epsio FX puts video effects on the playlists of an EVS XT3 replay server: a look on a clip, or a moving logo on a transition. The operator works on the LSM tablet. A separate server makes the effects. It is mainly software, so this page shows drawings of its screens. Choose a screen and tap an area to read what it is for.',
manual:{url:U,name:'Epsio FX 1.2 user manual (EVS), at archive.org',date:'issue 1.2.A, July 2015',word:'Manual',page:p=>/^i/.test(p)?V+'#page='+(+p.slice(1)+6):U+'#page='+(+p+8),label:p=>/^i/.test(p)?'installation p. '+p.slice(1):'p. '+p,note:'EVS’s own manuals, kept at the Internet Archive.'},
sources:[{n:'Epsio FX 1.00 installation manual (EVS), March 2014',url:V}],
models:Object.keys(GR).map(id=>({id,n:GR[id]})),
dist:22,center:[0,0,0],floor:-6.6,views:{three:{n:'Angle',az:-15,el:8,d:23.5},front:{n:'Front',az:0,el:0,d:19.5}},
groups:[{id:'sys',n:'About Epsio FX',zoom:20},...Object.keys(GR).map(id=>({id,n:GR[id],zoom:id=='work'||id=='sett'?9:7,m:[id]}))],
start:{n:'Tap an area',what:'Choose a screen above the drawing, then tap an area.'},
controls:[
{id:'s-need',n:'What you need',g:'sys',k:'requirements version multicam hardware tablet',what:'An XT3 server, an LSM tablet with LSM Connect and an Epsio server.',spec:[['XT3','Multicam 11.02 or higher'],['LSM Connect','2.02 or higher'],['Epsio server','3U, with a PCX3 board and an NVIDIA Quadro FX 2000'],['System','Windows 7 Pro, 64 bits'],['License','XSecure option 10']],use:'The first Epsio hardware does not work with it.',p:[2]},
{id:'s-lim',n:'What it cannot do',g:'sys',k:'limits 1080p 4k uhd delay loop merge',what:'Know these limits before a show.',pos:[['Output','Only PGM 1'],['Formats','No 1080p and no 4K'],['Delay','6 frames later than the EVS server'],['Loops','Playlists in a loop do not work'],['Playlists','Only local ones. If you merge two, their effects are lost'],['Overlay','Half its length may not be longer than the next clip']],p:[3]},
...Object.keys(RG).flatMap(m=>RG[m].map(([k])=>({id:m+'-'+k,g:m,n:X[k][0],m:[m],what:X[k][1],p:X[k][2],k:X[k][3],...(POS[k]&&{pos:POS[k]}),try:[['Open it in the copy',m]]})))
],
tasks:[
T('Put an effect on a clip','look, color, kleur, brightness, black and white, add effect',['On the tablet, open a layout with Clips on the left and the playlist on the right.','Open the playlist and tap the clip.','The effects appear on the left. Tap the one you want.'],['work-el','work-fx'],[18,23],'work'),
T('Put a logo on a transition','stinger, wipe, overlay, animated logo, bug',['Tap the clip after the transition. You select both together.','Tap the overlay under TRANSITION EFFECTS.','Not on the first transition: that one does not work.'],['work-el','work-tr'],[22,23],'work'),
T('Put one effect on the whole playlist','all clips, alles',['Tap the playlist button at the top of the list.','Tap the effect. An overlay goes on every transition except the first.'],['work-all','work-fx'],[24],'work'),
T('Remove an effect','delete, undo, weghalen, wissen',['Select the clips or transitions.','Tap REMOVE CLIP EFFECT or REMOVE TRANSITION EFFECT.','For the whole playlist: tap the playlist button, then Remove All Epsio Effect.'],['work-rc','work-rt','work-all'],[24],'work'),
T('Load my own logo or animation','upload png, tga, own picture, eigen plaatje',['Make 32-bit .png files. Number a series without gaps: IMG_000, IMG_001 and so on.','In the settings, open Epsio FX, then Clip FX or Transition FX.','Tap the pencil of an overlay and choose the picture, or one picture of the series.','Tap the star, so that it turns blue.'],['card-edit','card-fav','sett-tfx'],[13,16],'card'),
T('Choose which effects I see','favorites, star, hide effects',['In the settings, open Epsio FX, then Clip FX or Transition FX.','Tap the star of each effect that you want. Blue is on.'],['card-fav','sett-fall'],[15,16],'card'),
T('Copy my favorites to another tablet','export, import, fav file',['Tap Export Favorites List and type a name.','Copy the .fav file from storage/sdcard0/LsmTablet to the other tablet.','On that tablet, tap Import Favorites List and choose the file.'],['sett-exp','sett-imp'],[16,17],'sett'),
T('Connect the tablet to the Epsio server','set up, ip address, verbinden, start',['Start Epsio FX on the Epsio server and read the address at NIC1.','In LSM Connect, first connect to the EVS server.','Tap Epsio Connection, type the address and tap Connect.','Wait until all four lights are green.'],['info-nic','serv-srv','epsi-conn'],[9],'epsi'),
T('Find out why a connection light is red','not connected, error, fault, storing, rood',['First light or second light: is Epsio FX running, and is everything on the same PC LAN?','Genlock: check the reference cable of the Epsio server.','Video Status: wait until the Epsio server has restarted, then connect again.'],['epsi-st1','epsi-st3','epsi-st4'],[10,11],'epsi'),
T('Set the EVS server up for Epsio FX','multicam, atc vitc, timecode insertion, regeneration',['In the Multicam configuration, page Channel (advanced view), set ATC-VITC for PGM1 to LTC. You find it under Timecode Insertion, HD OUT.','In the playlist window (F10), set the timecode regeneration to Off.','Do not use 1080p or 4K.'],['s-need','s-lim'],[5]),
T('Connect the cables','bnc, sdi, genlock, pgm, aansluiten',['PGM 1 of the XT3 goes to IN 1 of the Epsio server.','Genlock goes to the reference input.','OUT 1 gives the program with the effects.','Put the XT3, the Epsio server and the tablet on the same network.'],['bnc-bin1','bnc-bref','bnc-bou1'],[1,3],'bnc'),
T('Install the program and the license','xsecure, key, setup, installeren',['Run Setup EpsioFx on the Epsio server. Choose EpsioFx Server, PCX3 and XSecure Manager.','In XSecure, click Request and send the file to EVS support.','Click Import Key File and choose the file that you get back.','Make the FTP site EpsioFx, with the folder EpsioFxFtp. The tablet sends its pictures there.'],['s-need'],['i3','i4','i8','i9','i11','i12'])
],
menus:{title:'Practice copy of the screens',intro:'Try it: select a clip, tap an effect, and look at the picture next to the clip. The texts are from the manual, in our own words.',frame:'menu.html',tabs:Object.keys(GR).filter(m=>m!='bnc').map(m=>({n:GR[m],p:X[RG[m][0][0]][2][0],items:RG[m].map(([k])=>I(k,m))}))},
gaps:['The Epsio server itself has no picture or drawing in these manuals, only the five BNC connectors. So there is no 3D model of it.','The manual does not show the whole lists Clip FX and Transition FX, the File Manager or the box where you type the address.','Names of servers and addresses in the pictures are replaced.','EVS’s logo is plain letters.'],
unsure:['The small pictures of the effects are simple copies. Some names are cut off on the picture in the manual.'],
modelNote:'These are flat drawings of the screens. The places and sizes follow the pictures in the manual.',
build:(k,m)=>{const {w:W,h:H}=S[m],s=Math.min(16/W,11.6/H),h=H*s,g=k.face(null,'left',0,0,0),im=new Image;let ok=0;
 const pic=(x,y,w,q,px)=>k.screen(w*s,q*s,Math.max(64,Math.round(w*px)),(c,cw,ch)=>{c.fillStyle='#1f2024';c.fillRect(0,0,cw,ch);if(ok)c.drawImage(im,x*2,y*2,w*2,q*2,0,0,cw,ch)});
 k.put(g,k.rbox(W*s+.3,h+.3,.18,.08,'#15181a'),0,0,-.2);k.put(g,pic(0,0,W,H,1.2),0,0,.001);
 for(const [id,x,y,w,q] of RG[m]){const p=k.group(g,(x+w/2-W/2)*s,h/2-(y+q/2)*s,.004);p.add(k.box(w*s+.05,q*s+.05,.05,'#565b60'));k.put(p,pic(x,y,w,q,2),0,0,.027);k.part(m+'-'+id,p,{press:0})}
 im.onload=()=>{ok=1;k.screens.forEach(r=>r());dispatchEvent(new Event('resize'))};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(m,null,2))}
});
}
