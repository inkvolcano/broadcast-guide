/* Working copy of the XFly Streamer windows, for cerebrumui.js. Positions and words follow the pictures in the XFlyStreamer user manual 1.08 (April 2015). Texts in our own words. Machine names and serial numbers are replaced by neutral names. Logos and video pictures are left out.
   Page codes: s10 = XFlyStreamer manual, printed page 10. h3 = XFly hardware manual, printed page 3. */
{
const DV=['XFly 1','XFly 2','XFly 3'],XQ=['XFly 1 (Xsquare)','XFly 2 (Xsquare)','XFly 3 (Xsquare)'];
const T1='Avid OPAtom + AAF|Avid OPAtom + Interplay|Avid OPAtom + Proxy + AAF|Avid OPAtom + Proxy + Interplay|Avid OPAtom XDCAMHD + AAF|Avid OPAtom XDCAMHD + Interplay|Avid OPAtom XDCAMHD + Proxy + AAF|Avid OPAtom XDCAMHD + Proxy + Interplay|EVS MXF|MXF OP1a IMX (8 audios)|MXF OP1a SMPTE|MXF OP1a SMPTE + Adobe XMP for Mac|MXF OP1a SMPTE + Adobe XMP for Win|MXF OP1a XDCAMHD|MXF OP1a XDCAMHD + Adobe XMP for Mac|MXF OP1a XDCAMHD + Adobe XMP for Win|QuickTime Movie|QuickTime Movie + FCP XML|QuickTime Reference|QuickTime Reference + FCP XML';
const IT='%XTIP(XT IP)|%CAM(Camera)|%CAMLBL (Camera Label)|%UMID(UmID)|%IDMAT(ID Material)|%VARID(VarID)|%TCIN(TimeCode IN)|%BDATE(Backup Date)|%BYEAR(Backup Year)|%BMONTH(Backup Month)';
const NO='--:--:--;--',PAST='15:00:37;14',FUT='16:30:00;00',NS=' The manual does not show this window.';
const T={
 proc:['Processing device','The computer that does the work: it records the streams and grabs the small pictures. The one that you work on is in bold.','','xsquare computer pc',['s10','s13']],
 gear:['Settings','Opens the window Xsquare User Access. There you choose which list of templates you see.','','options preferences',['s11','s16']],
 stor:['Storage','The device on which the files are saved. XFly units in the network show up by themselves.','','disk drive xfly',['s13','s14']],
 room:['Free space','The free space and the total size of the storage device.','','disk full capacity how much left',['s14']],
 dest:['Destination','The folder for the files. It must be a shared folder, and it may not be empty.','','path folder save location',['s14']],
 brow:['Browse','Choose the folder for the files.'+NS,'','folder',['s14']],
 wrap:['Type of file','The kind of file that the chosen template makes.','','wrapper format',['s14']],
 temp:['Template','What kind of files you want. At the first start it is MXF OP1a SMPTE, later the last one that you used.',T1,'format codec wrapper mxf quicktime avid',['s15','s17']],
 tem2:['Template with two destinations','A template whose name starts with XF2DEST saves every file in two places. Each place gets its own line.','','backup redundancy copy twice',['s17','s21']],
 opts:['Options','Opens the options for the metadata file. Only for the templates that are made for XFly Streamer.','','xml metadata aaf',['s18']],
 pref:['Prefix','The first part of every file name. It stays the same until you change it.','','name start',['s22']],
 fnam:['Auto Filename','How the files get their names. At first that is the camera label, the camera, the date and the start timecode.','','naming rename',['s22']],
 edit:['Edit','Opens the window AutoNaming, where you build the file name.','','naming rename',['s22']],
 help:['Help','Shows the version, how to reach EVS support, and a link to the manual.'+NS,'','about version support',['s12']],
 lock:['Lock','Locks the whole window, so that nobody can change anything by mistake. Press it again to unlock.','','protect unlock key',['s12']],
 lckd:['Locked','The window is locked. Press the red lock at the top right first.','','',['s12']],
 srv:['Servers','All EVS servers that were found in the network. The arrow shows or hides their recorder channels.','','xt xs xtnano list',['s23','s24']],
 sref:['Server for the timecode','The server on the blue bar gives the timecode for all recordings. Right-click another server and choose Select TC Reference. In this copy, tap its name.','','tc reference clock',['s25']],
 chan:['Recorder channel','Tick a channel to record it. It then shows up in the middle of the window. A server with Multicam 14 can show 12 channels.','','camera angle select',['s24','s25']],
 filt:['Filters','Shows or hides the choice of server types.','','',['s26']],
 fam:['Server types','Shows only servers of the types that you tick.','','xt xs xtnano xsnano filter',['s26']],
 clrs:['Clear the list','Removes all filters and empties the list of servers.','','reset',['s26']],
 ipad:['Enter IP address','For a server that was not found. Type its address and press Add. It comes at the end of the list.','','missing server not found',['s26']],
 addb:['Add','Looks for the server with this address and adds it to the list.','','missing server',['s26']],
 maxd:['Max. Duration','The longest time that one file may take, from 1 to 300 minutes. You can still change it while it records.','','length minutes limit',['s11']],
 tseg:['Switch to Segmentation','Changes between one file per stream and several shorter files.','','split chunks segments',['s11','s33']],
 tmax:['Switch to Max. Duration','Changes back to one file per stream.','','single file',['s11']],
 chnk:['Divide in chunk of','The length of each file, in hours, minutes and seconds. It can\'t be longer than Max. Duration.','','split segment length',['s33']],
 over:['With overlap of','Lets every file start a bit before the last one ends, so that nothing is lost.','','overlap',['s33']],
 from:['From','The day and time at which the first file starts. It can be in the past, as long as the server still has the pictures.','','start date',['s33']],
 to:['To','The day and time at which the last file ends.','','end date',['s33','s34']],
 cal:['Calendar','Choose a day.'+NS,'','date',['s33']],
 now:['E/E next to a time','Fills in the timecode of this moment.','','now current time',['s33']],
 stc:['Server TC','The timecode of the server that you chose as the reference. You can\'t change it here.','','clock time',['s29']],
 tcin:['TC IN','The start time. Leave it empty to start now. A time in the past also works, as long as the server still has the pictures. A blue line around it means that the time is still to come.','','start timecode in point schedule past',['s29','s30','s31','s32']],
 tcou:['TC OUT','The end time. You may leave it empty. Then the recording stops at the longest duration.','','stop timecode out point end',['s30']],
 ee:['E/E','Clears TC IN and TC OUT and goes back to the time of now. You can\'t use it during a recording.','','clear reset now',['s30']],
 dura:['Duration','How long the recording takes: from TC IN to TC OUT, or the longest duration if TC OUT is empty.','','length',['s30']],
 cnt:['Segments counter','Which file is being recorded, and how many there will be.','','number of files',['s30']],
 recb:['Record','Starts the recording of all channels in the window. If TC IN is still to come, it plans the recording.','','start rec',['s31','s32']],
 recr:['Record, busy','The button is red: the recording runs. Pressing it does nothing now.','','recording on',['s31']],
 schb:['Schedule','The clock shows that a recording is planned. Pressing it does nothing now.','','planned timer',['s31','s32']],
 stop:['Stop','Stops all channels at the same timecode. The files need a moment to close. Until then the status says Finalizing.','','end finish',['s31','s37']],
 stof:['Stop','Does nothing now, because nothing is being recorded.','','',['s31']],
 snow:['Stop Now','Stops at once. The files can then have different lengths. It asks if you want to keep them.','','abort immediately',['s31','s37']],
 canc:['Cancel Schedule','Cancels the planned recording, after a warning.','','delete planned',['s31','s32']],
 cell:['Channel','One recorder channel: the server, the channel or camera name, the time recorded, the time left and the file name.','','camera status',['s27']],
 thum:['Small picture','A picture grabbed from the stream. The frame is red during a recording. Right-click it for a menu. In this copy, tap it.','','thumbnail preview',['s27','s28','s32']],
 prog:['Progress','How much of the file is recorded, in percent.','','bar',['s27']],
 pre:['Preview file','Opens the program XViewer, so that you can look at the file and check its quality.','','play check',['s28']],
 path:['File Path','Shows where the file is saved.','','folder location',['s28']],
 stat:['Status','Shows what was done, and possible problems.','','log errors messages',['s12']],
 xacc:['Access','XFly Streamer User shows only the templates made for this program. ALL Users shows all templates of the Xsquare.','XFly.Streamer User|ALL Users','template list user',['s16']],
 xtem:['Templates','Choose the template to work with. You can also do this in the main window.',T1,'format',['s16']],
 grab:['AutoGrab','How often a new small picture is made. Less often, or off, spares the processor.','disable the auto grab|5 seconds|10 seconds|60 seconds','thumbnail cpu slow refresh',['s16']],
 save:['Save','Keeps the changes and closes the window.','','ok apply',['s16','s18']],
 cncl:['Cancel','Closes the window without changes.','','close',['s16']],
 gene:['Generate','Choose which metadata file goes with the recordings. EVS XML works with every file type. FCP XML only with QuickTime Movie or QuickTime Reference. Avid AAF only with Avid MXF OPAtom.','','xml aaf xmp final cut premiere adobe avid',['s18','s19']],
 qtlp:['QTLocalPath','The folder on the Mac to which the QuickTime files go. It is written in the FCP XML file.','','mac final cut path volumes',['s19']],
 xmpo:['Windows or Mac OS','The system of the computer that will use the Adobe file.','','premiere',['s19']],
 xmpl:['LocalPath','Only for Mac OS: the folder on the Mac to which the files go. It starts with /Volumes/.','','mac path',['s19']],
 avmf:['Save files to \'Avid MediaFiles folder\'','Makes and shares the folders that Avid expects (Avid MediaFiles, MXF, 1), and saves the files there.','','media composer',['s20']],
 chkn:['Check In to AVID','Sends the files and their data to Avid Interplay.','','interplay',['s20']],
 avst:['Settings','Opens the window AVID Settings, for the login to Interplay.','','interplay login',['s20']],
 tape:['AVID Tape Name Format String','Saves a tape name in the AAF file. Use at most 31 characters, because the rest is cut off. Start with something unique.','','name',['s20','s21']],
 clip:['AVID Clip Name Format String','Saves a clip name in the AAF file. Use at most 31 characters, because the rest is cut off. Start with something unique.','','name',['s21']],
 rset:['Reset','Puts back the first setting of the name.','','default',['s23']],
 item:['Available Items','The parts that you can put in the name. Choose one and press Append.',IT,'camera date timecode',['s23']],
 appd:['Append','Adds the chosen part to the end of the name.','','add',['s23']],
 bstr:['Backup Filename Format String','The parts of the file name, in order. You can delete, cut and paste them.','','rename',['s23']],
 okb:['OK','Keeps the name and closes the window.','','save',['s23']],
 iusr:['Interplay User','The user name for Avid Interplay.','','login',['s20']],
 ipwd:['Password','The password for Avid Interplay.','','login',['s20']],
 iweb:['Web Service Host','The address of the Interplay web service.','','server',['s20']],
 iuri:['Interplay URI','The place in Interplay to which the files and their data go.','','folder workgroup',['s20']],
 keep:['Yes, keep the partial files','Stops the recording. The files made so far are kept. They can have different lengths.','','save',['s37']],
 dele:['Yes, delete the files','Stops the recording and deletes all files of it.','','remove',['s37']],
 icnc:['Cancel','Goes back. The recording goes on.','','',['s37']],
 pair:['Pair of channels (TwinRec)','With TwinRec, a server records two channels per codec module. They are always chosen together, and their files get (a) or (b) behind the name.','','twinrec double channels',['s2','s3','s25']]
};
const SV=[['XTnano 1',['REC1'],['A']],['XTnano 2',['REC1','REC2'],['A','B']],['XS3',['REC1','REC2','REC3','REC4','REC5'],['A','B','C']],['XT3',['REC1','REC2','REC3','REC4','REC5','REC6'],[]]];
const L='ABCDEFGHIJKL',BG='#333333',PN='#484848',LN='#5c5c5c',TX='#d6d6d6',DM='#8a8a8a',FD='#626262',BLU='#4a78c8';
const X=x=>(x-130)/2,Y=y=>(y-111)/2,z=8.7;
const lit=(d,x,y,w,h,v,k,o={})=>{d.use(k);d.r(x,y,w,h,FD,o.s||'#707070',1,o.sw||1);d.t(x+4,y+h/2+.5,v,{z:o.z||z,c:o.dis?'#999':o.c||'#eee',w:w-6,b:o.b});if(!o.off)d.hot(x,y,w,h,T[k][0]+': '+v,o.a||'h:'+k)};
/* a choice list */
const dd=(d,x,y,w,h,id,def,k,o={})=>{d.use(k);const v=d.S.v[id]??def;d.r(x,y,w,h,FD,o.s||'#707070',1);d.t(x+(o.i?14:4),y+h/2+.5,v,{z:o.z||z,c:o.dis?'#999':'#eee',b:o.b,w:w-(o.i?26:16)});if(o.i){d.r(x+4,y+3,6,h-6,o.i,'#222',1,.6)}d.raw(`<path d="M${x+w-10} ${y+h/2-1.5}h5l-2.5 3z" fill="#bbb"/>`);if(!o.off){d.hot(x,y,w,h,T[k][0]+': '+v,`d:${id}:${k}`);if(d.S.open==id)d.S.pop={x,y:y+h,w,k,id,v,opts:o.opts||T[k][2].split('|')}}return v};
const bt=(d,x,y,w,h,t,k,a,o={})=>{d.use(k);d.r(x,y,w,h,o.f||'#444',o.s||'#666',1);if(t)d.t(x+w/2,y+h/2+.5,t,{a:'middle',z:o.z||z,c:o.dis?'#888':'#ddd',w:w-3});if(!o.off)d.hot(x,y,w,h,t&&t!=T[k][0]?t+', '+T[k][0]:T[k][0],a||'h:'+k)};
const chk=(d,x,y,on,c='#ddd')=>{d.r(x,y,7,7,'#707070','#999',.5,.5);if(on)d.l([[x+1,y+3.5],[x+3,y+5.6],[x+6,y+1.2]],c,1.2)};
const hd=(d,x,y,s)=>d.t(x,y,s,{z:9.2,b:1,c:'#767676'});
const arr=(d,x,y,open)=>{d.c(x,y,4.6,'#2e2e2e','#777',.6);d.l(open?[[x-2,y+1],[x,y-1],[x+2,y+1]]:[[x-2,y-1],[x,y+1],[x+2,y-1]],'#ddd',1)};
const isOn=(V,i,j)=>(V['c'+i+j]??(SV[i][2].includes(L[j])?'on':'off'))=='on';
/* state of the main window: idle, rec, sch. seg = segments, two = two destinations */
const MAIN=(d,{st='idle',seg,two}={})=>{const S=d.S,V=S.v,busy=st!='idle',me=d.sc.id;const D=V.lock=='on',off=busy;
 /* title bar and heading */
 d.r(0,0,749,528,'#bcd3ec');d.r(4,18,741,505,BG);d.r(6,5,8,9,'#4aa3d8',0,1);d.t(18,10,'XFly Streamer',{c:'#222',z:9});for(const [i,q] of [[0,'–'],[1,'▫'],[2,'×']]){d.r(681+i*21.5,5,19,10,i==2?'#c4483a':'#d5e2f0','#7d90a8',2,.7);d.t(690.5+i*21.5,10,q,{a:'middle',z:9,c:i==2?'#fff':'#333'})}
 d.t(712,36,'XFly Streamer',{a:'end',z:19,c:'#cfcfcf'});
 dd(d,X(155),Y(168),X(355)-X(155),14.5,'proc',XQ[0],'proc',{opts:XQ,i:'#4aa3d8',b:1,off,dis:off});
 bt(d,X(375),Y(170),12,13,'','gear','g:acc:gear',{off});d.c(X(387),Y(183),2.8,0,off?'#888':'#ddd',1.6);
 bt(d,X(1577),Y(174),10,10,'?','help');
 /* storage lines */
 d.r(X(142),Y(212),X(1555)-X(142),Y(355)-Y(212),PN,LN);hd(d,X(160),Y(231),'Storage');hd(d,X(367),Y(231),'Destination');hd(d,X(768),Y(231),'Template');hd(d,X(1190),Y(231),'Auto Filename');
 for(let i=0;i<(two?2:1);i++){const y=Y(244+i*57);const v=dd(d,X(160),y,X(352)-X(160),13,'stor'+i,DV[i],'stor',{opts:DV,i:'#7fb4d6',b:!i,off,dis:off});d.use('room');const gx=X(158),gy=Y(276+i*57);d.raw(`<defs><linearGradient id="g${me}${i}"><stop offset="0" stop-color="#16d48f"/><stop offset=".5" stop-color="#1c7a55"/><stop offset=".6" stop-color="#3a2a2a"/><stop offset="1" stop-color="#7a1c28"/></linearGradient></defs><rect x="${gx}" y="${gy}" width="38" height="5" fill="url(#g${me}${i})"/>`);d.t(X(239),Y(282+i*57),i?'8G/79G':'2980G/6496G',{z,c:TX});d.hot(gx,gy-3,96,11,T.room[0],'h:room');
  lit(d,X(366),Y(242+i*57),X(683)-X(366),13.5,`\\\\${v}\\xfly_streamer\\AV_files`,'dest',{off,dis:off});bt(d,X(696),Y(242+i*57),30,14.5,'Browse','brow',0,{off,dis:off});
  d.use('wrap');d.t(X(684),Y(282+i*57),two?(i?'Backup - QT Movie':'EVS MXF'):(V.temp||'MXF OP1a SMPTE').split(' + ')[0],{a:'end',z,c:TX});d.hot(X(500),Y(273+i*57),92,10,T.wrap[0],'h:wrap')}
 if(two){d.use('tem2');d.r(X(768),Y(244),X(1097)-X(768),13,FD,'#707070',1);d.r(X(776),Y(250),6,7,'#4cb94a');d.t(X(798),Y(257.5),'XF 2 Dest - EVS MXF + QT Mov',{z,c:'#eee'});d.raw(`<path d="M${X(1078)} ${Y(254)}h5l-2.5 3z" fill="#bbb"/>`);d.hot(X(768),Y(244),X(1097)-X(768),13,T.tem2[0],'h:tem2')}else dd(d,X(768),Y(244),X(1097)-X(768),13,'temp','MXF OP1a SMPTE','temp',{i:'#4cb94a',off,dis:off});
 bt(d,X(1109),Y(242),33,14.5,'Options','opts','g:opt:opts',{off,dis:off});
 lit(d,X(1188),Y(242),X(1280)-X(1188),13.5,V.pref||'EVS-','pref',{off,dis:off});d.use('fnam');d.t(X(1292),Y(253),'%CAMLBL %CAM %BD…',{z,c:off?DM:TX,w:76});if(!off)d.hot(X(1286),Y(243),82,13,T.fnam[0],'h:fnam');bt(d,X(1466),Y(243),25,14,'Edit','edit','g:nam:edit',{off,dis:off});
 /* servers and filters */
 d.r(X(150),Y(374),X(355)-X(150),Y(995)-Y(374),PN,LN);hd(d,X(163),Y(393),'Servers');d.r(X(156),Y(413),X(353)-X(156),Y(830)-Y(413),PN,'#5a5a5a');
 {let y=Y(433);const lim=Y(seg?800:822);SV.forEach(([n,ch],i)=>{if(y>lim)return;const op=(V['e'+i]??(i<3?'on':'off'))=='on',any=ch.some((_,j)=>isOn(V,i,j)),ref=(V.ref??1)==i;d.use('sref');d.use('srv');if(ref)d.r(X(164),y-7,94,14,'#6f9bd2');arr(d,X(179),y,op);d.t(X(197),y+.5,n,{z:8.8,b:any,c:any?'#1717e0':'#eee'});d.hot(X(166),y-7,14,14,`${n}, ${op?'hide':'show'} its channels`,`s:e${i}:${op?'off':'on'}:srv`);d.hot(X(196),y-7,76,14,`${n}, use its timecode`,'f:ref:'+i);y+=14;
   if(op)ch.forEach((c,j)=>{if(y>lim)return;const on=isOn(V,i,j);d.use('chan');chk(d,X(198),y-4,on,off?'#999':'#ddd');d.t(X(219),y,`${L[j]}-${c}`,{z,c:off?DM:TX});if(!off)d.hot(X(192),y-6,80,12,`${n} ${L[j]}-${c}, ${on?'on':'off'}`,`s:c${i}${j}:${on?'off':'on'}:chan`);y+=11.6});y+=4})}
 if(!seg){const o=V.fil!='off';d.use('filt');arr(d,X(174),Y(848),o);hd(d,X(197),Y(849),'Filters');d.hot(X(160),Y(836),90,12,T.filt[0],`s:fil:${o?'off':'on'}:filt`);if(o){d.use('fam');[['XT',185,883],['XT nano',264,883],['XS',185,913],['XS nano',264,913]].forEach(([n,a,b],i)=>{const on=V['f'+i]!='off';chk(d,X(a-7),Y(b-7),on);d.t(X(a+14),Y(b+1),n,{z,c:TX});d.hot(X(a-9),Y(b-10),36,12,`${n}, ${on?'on':'off'}`,`s:f${i}:${on?'off':'on'}:fam`)});
  bt(d,X(163),Y(955),12,12,'⌃','clrs');lit(d,X(195),Y(955),58,12,'Enter IP address','ipad',{c:'#a9a9a9',z:7.8});d.use('addb');d.t(X(334),Y(967),'Add',{a:'middle',z,c:'#aaa'});d.hot(X(317),Y(955),18,13,T.addb[0],'h:addb')}}
 /* channels */
 const CH=[];SV.forEach(([n,ch],i)=>ch.forEach((c,j)=>isOn(V,i,j)&&CH.push([n,`${L[j]}-${c}`,c,L[j]])));const red='#e01818',pc=[44,56,56,34,34,34,45,53,51];
 CH.slice(0,9).forEach(([n,c,cn,l],q)=>{const x=X([380,771,1168][q%3]),y=Y([372,581,790][q/3|0]),w=189,h=101,run=st=='rec';d.r(x,y,w,h,PN,LN);d.use('cell');d.t(x+5,y+14,n,{z,c:TX});d.t(x+5,y+27,c,{z,c:TX});d.t(x+5,y+42,'Recorded:'+(run?' 00:0'+(3+q%3)+':24':''),{z,c:TX,w:73});d.t(x+5,y+57,'Remain:'+(run?' 00:0'+(6-q%3)+':36':''),{z,c:TX,w:73});d.t(x+5,y+72,'FileName:'+(run?` ${V.pref||'EVS-'} ${cn} ${l} 02-DEC-2013 15h00m37…`:''),{z,c:TX,w:180});d.hot(x+2,y+3,76,60,`${n} ${c}, ${T.cell[0]}`,'h:cell');
  d.use('thum');d.r(x+82,y+7,99,55,'#1d2126',run?red:'#cfcfcf',0,1.4);d.raw(`<path d="M${x+124} ${y+26}l16 8.5-16 8.5z" fill="#3a4048"/>`);d.hot(x+82,y+7,99,55,T.thum[0]+' '+n+' '+c,run?`s:ctx:${V.ctx==''+q?'':q}:thum`:'h:thum');
  d.use('prog');d.r(x+5,y+82,158,10,FD);if(run){d.r(x+5,y+82,158*pc[q]/100,10,BLU);d.t(x+164,y+87.5,pc[q]+'%',{z,c:TX})}d.hot(x+5,y+79,176,15,T.prog[0],'h:prog')});
 if(!CH.length)d.t(X(965),Y(680),'Choose a recorder channel in the list on the left.',{a:'middle',c:'#777',z:10});
 if(st=='rec'&&V.ctx>=0&&V.ctx!==''&&CH[V.ctx]){const q=+V.ctx,x=X([380,771,1168][q%3])+Math.min(60,q%3==2?-60:60),y=Y([372,581,790][q/3|0])+40;d.r(x,y,64,26,'#5a5a5a','#999');[['Preview file','pre'],['File Path','path']].forEach(([t,k],i)=>{d.use(k);d.t(x+8,y+7+i*13,t,{z});d.t(x+58,y+7+i*13,'▸',{z,a:'middle'});d.hot(x,y+i*13,64,13,t,k=='path'?'f:path:'+q:'h:pre')})}
 /* duration or segments */
 if(!seg){d.r(X(148),Y(1056),X(360)-X(148),45,PN,LN);hd(d,X(160),Y(1071),'Max. Duration');bt(d,X(330),Y(1060),14,11,'[·]','tseg','g:seg:tseg',{off,f:'#484848',s:'#484848'});lit(d,X(197),Y(1098),20,12,V.maxd||'60','maxd');d.t(X(251),Y(1111),'Min.',{z,c:TX})}
 else{const x=6,y=404,c=off?DM:'#eee';d.r(x,y,122,117,PN,LN);hd(d,x+6,y+9,'Segmentation');bt(d,x+104,y+3,14,11,'[–]','tmax','g:main:tmax',{off,f:'#484848',s:'#484848'});d.t(x+10,y+24,'Divide in chunk of:',{z:8,c,w:66});lit(d,x+79,y+18,34,12,busy?'00:10:00':'01:00:00','chnk',{off,dis:off});d.use('over');chk(d,x+18,y+36,V.over!='off');d.t(x+29,y+40,'With overlap of:',{z:8,c,w:58});if(!off)d.hot(x+15,y+33,72,13,T.over[0],`s:over:${V.over=='off'?'on':'off'}:over`);lit(d,x+90,y+34,23,12,'01:00','over',{off,dis:off});
  [['From:','from',50,busy&&st=='sch'?'21:33:03;10':'19:41:50;18'],['To:','to',84,busy&&st=='sch'?'23:33:03;10':'20:41:50;18']].forEach(([t,k,q,tc])=>{d.t(x+10,y+q+6,t,{z,c});lit(d,x+34,y+q,52,12,'27 Apr 2015',k,{off,dis:off});bt(d,x+90,y+q,13,12,'15','cal',0,{f:'#ddd',off});d.r(x+90,y+q,13,3.5,'#3b8ad0');lit(d,x+34,y+q+16,52,12,tc,k,{off,dis:off,s:st=='sch'&&k=='from'?'#5b8df0':0});d.use('now');d.t(x+91,y+q+22,'E/E',{z,b:1,c:BLU});if(!off)d.hot(x+88,y+q+15,20,14,T.now[0],'h:now')})}
 /* recording commands */
 {const x0=seg?129:X(376);d.r(x0,Y(1007),X(758)-x0,69,PN,LN);const tin=st=='sch'?(seg?'21:33:03;10':FUT):st=='rec'?(seg?'19:41:50;18':V.tcin&&V.tcin!=NO&&V.tcin!=FUT?V.tcin:PAST):seg?NO:V.tcin||NO;
  d.t(X(470),Y(1043),'Server TC',{a:'end',z:9,c:TX,w:39});d.use('stc');d.r(X(483),Y(1018),77,17,FD);d.t(X(487),Y(1035),seg?(st=='sch'?'20:33:52;21':'19:44:17;25'):'15:06:33;03',{z:14,c:'#eee',w:70});d.hot(X(400),Y(1018),118,17,T.stc[0],'h:stc');
  d.t(X(470),Y(1081),'TC IN',{a:'end',z,c:TX});const fut=st=='sch'||(!seg&&V.tcin==FUT);if(busy||seg)lit(d,X(484),Y(1062),58,16,tin,'tcin',{z:9.6,s:fut?'#5b8df0':0,sw:fut?1.6:1});else{dd(d,X(484),Y(1062),58,16,'tcin',NO,'tcin',{z:9.6,s:fut?'#5b8df0':0,opts:[NO,PAST,FUT]})}
  if(tin!=NO){bt(d,X(620),Y(1068),20,13,'','ee',busy?0:'f:ee',{f:PN,s:PN});d.t(X(638),Y(1081),'E/E',{a:'middle',z:9,b:1,c:BLU})}
  d.t(X(470),Y(1123),'TC OUT',{a:'end',z,c:TX});lit(d,X(484),Y(1104),58,16,st=='idle'?NO:seg?(st=='sch'?'21:43:03;10':'19:51:50;18'):NO,'tcou',{z:9.6});
  if(busy){d.use('dura');d.t(X(612),Y(1123),seg?'00:10:00;00':'01:00:00;00',{z:8,c:'#5b9be8',w:47});d.hot(X(608),Y(1112),48,12,T.dura[0],'h:dura');if(seg){d.use('cnt');d.t(X(712),Y(1123),st=='sch'?'1/12':'1/6',{z,b:1});d.hot(X(708),Y(1112),20,12,T.cnt[0],'h:cnt')}}
  const rx=X(811),sx2=X(897),y=Y(1024);
  if(st=='sch'){bt(d,rx,y,26,26,'','schb',0,{f:'#0f62a6'});d.c(rx+13,y+13,8,0,'#a9d4f5',1.8);d.l([[rx+13,y+8],[rx+13,y+13],[rx+17,y+13]],'#a9d4f5',1.6);bt(d,sx2,y,26,26,'','canc','f:cancel');d.l([[sx2+7,y+7],[sx2+19,y+19]],'#aaa',3.4);d.l([[sx2+19,y+7],[sx2+7,y+19]],'#aaa',3.4)}
  else if(st=='rec'){bt(d,rx,y,26,26,'','recr',0,{f:'#b8431f'});d.c(rx+13,y+13,7,'#ff5a35');bt(d,sx2,y,26,26,'','stop',`f:stop:${seg?'seg':two?'two':'main'}`,{f:'#0f62a6'});d.r(sx2+7,y+7,12,12,'#8fd0ff');bt(d,sx2,Y(1095),26,17,'','snow','g:inf:snow');d.r(sx2+6,Y(1095)+5,14,7,'#7fb0cc');d.l([[sx2+10,Y(1095)+5.5],[sx2+16,Y(1095)+11.5]],'#111',1.6);d.l([[sx2+16,Y(1095)+5.5],[sx2+10,Y(1095)+11.5]],'#111',1.6)}
  else{bt(d,rx,y,26,26,'','recb',`f:rec:${seg?'seg':two?'two':'main'}`);d.c(rx+13,y+13,7,'#ff4a22');bt(d,sx2,y,26,26,'','stof');d.r(sx2+7,y+7,12,12,'#a9a9a9')}}
 /* status */
 d.use('stat');d.r(X(995),Y(1007),X(1602)-X(995),69,PN,LN);hd(d,X(1006),Y(1022),'Status');(V.fin&&!busy?['Finalizing...']:st=='rec'?CH.slice(0,5).map(c=>`Channel ${c[1][0]} of ${c[0]} is Recording`):[]).forEach((s,i)=>d.t(X(1012),Y(1051+i*18.4),s,{z,c:TX}));d.hot(X(995),Y(1007),X(1602)-X(995),69,T.stat[0],'h:stat');
 if(D){d.r(4,18,741,505,'#00000055');d.use('lckd');d.hot(4,18,741,505,T.lckd[0],'h:lckd')}
 bt(d,X(1575),Y(235),16,16,'','lock',`s:lock:${D?'off':'on'}:lock`,{f:D?'#c5371f':'#444'});d.lock(X(1591),Y(248),1,'#ddd')};
/* window frame of the settings windows */
const WIN=(d,t)=>{const {w,h}=d.sc;d.r(0,0,w,h,'#bcd3ec');d.r(6,27,w-12,h-33,BG);d.r(10,8,11,13,'#4aa3d8',0,1);d.t(27,16,t,{c:'#222',z:12});d.r(w-37,9,28,14,'#c4483a','#7a2a20',2);d.t(w-23,16,'×',{a:'middle',z:13});d.hot(w-40,5,34,20,'Close','x')};
const W=12,B=(d,x,y,w,t,k,a)=>bt(d,x,y,w,20,t,k,a,{z:11.5});
const radio=(d,x,y,on)=>{d.c(x,y,5,'#707070','#999',.8);if(on)d.c(x,y,2.4,'#eee')};
CEF.board({text:T,page:p=>`${p[0]=='h'?'hardware':'Streamer'} manual, page ${p.slice(1)}`,hello:'Tap a button or a field. Where the program uses a right-click, this copy reacts to a tap.',
 fn:{ref:(S,[i])=>{S.v.ref=+i;return`${SV[i][0]} now gives the timecode for all recordings, and Server TC follows it. In the program: right-click the server and choose Select TC Reference (Streamer manual, page 25).`},
  ee:S=>{delete S.v.tcin;return'TC IN and TC OUT are empty again. A recording now starts at once (Streamer manual, page 30).'},
  path:(S,[q])=>'File Path shows the folder and the file name, for example \\\\XFly 1\\xfly_streamer\\AV_files\\EVS- REC3 C 02-DEC-2013 12h42m35s17.mxf (Streamer manual, page 28).',
  rec:(S,[m])=>{const f=m=='main'&&S.v.tcin==FUT;S.p=f?'sch':{main:'rec',seg:'segr',two:'recd'}[m];S.v.fin=0;S.v.ctx='';return f?'The recording is planned. It starts by itself at TC IN. The Record button is now a clock, and Stop is now a cross to cancel (Streamer manual, page 32).':m=='seg'?'The first of 6 files is being recorded. Every next file starts by itself (Streamer manual, page 34).':'All channels are being recorded. Each picture has a red frame, and you can\'t change the settings now (Streamer manual, page 32).'},
  stop:(S,[m])=>{S.p={main:'main',seg:'seg',two:'two'}[m];S.v.fin=1;return'All channels stop at the same timecode. The files need a moment to close. Until then the status says Finalizing (Streamer manual, page 37).'},
  cancel:S=>{S.p=S.p=='segs'?'seg':'main';delete S.v.tcin;return'The program first shows a warning, and you have to confirm. The planned recording is then canceled. The manual does not show that warning (Streamer manual, page 32).'},
  keep:S=>{S.back=[];S.p='main';return'The recording stops at once, and the files made so far are kept. They can have different lengths (Streamer manual, page 37).'},
  dele:S=>{S.back=[];S.p='main';return'The recording stops at once, and all files of it are deleted (Streamer manual, page 37).'},
  app:(S,[k])=>{const q=S.v[k+'i'];if(!q)return'First choose a part in the list Available Items.';S.v[k]=(S.v[k]??(k=='nam'?'':'%PREFIX ')+'%CAMLBL %CAM %BDATE %TCIN')+' '+q.split(/[ (]/)[0];return`${q.split(/[ (]/)[0]} is added to the end of the name (Streamer manual, page 23).`},
  rst:(S,[k])=>{delete S.v[k];delete S.v[k+'i'];return'The name is back to %CAMLBL %CAM %BDATE %TCIN'+(k=='nam'?'':', with %PREFIX in front')+' (Streamer manual, pages 21 to 23).'}},
 nav:[['Main window','main'],['Settings windows','acc'],['Servers list','lst']],
 screens:[
 {id:'main',tab:'Main window',n:'One file per stream',p:['s10','s11','s12'],what:'The main window. Choose the storage, the template and the channels, and press Record.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d)},
 {id:'rec',tab:'Main window',n:'While it records',p:['s31','s32'],what:'A recording runs: the pictures have a red frame, and the settings are blocked. The bars show how far each file is.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d,{st:'rec'})},
 {id:'sch',tab:'Main window',n:'Planned recording',p:['s32'],what:'A recording is planned: TC IN has a blue line, and the Record button is a clock.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d,{st:'sch'})},
 {id:'seg',tab:'Main window',n:'Several files (segments)',p:['s33','s34'],what:'Cuts each stream into several files. Set the length of a file, the overlap, and the start and end.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d,{seg:1})},
 {id:'segr',tab:'Main window',n:'While it records segments',p:['s34','s35'],what:'The first of 6 files is being recorded. The counter behind the duration shows this.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d,{st:'rec',seg:1})},
 {id:'segs',tab:'Main window',n:'Planned segments',p:['s35','s36'],what:'A recording in several files is planned for a later time.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d,{st:'sch',seg:1})},
 {id:'two',tab:'Main window',n:'Two destinations',p:['s21'],what:'With a template that starts with XF2DEST, every file is saved in two places. Each place has its own line.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d,{two:1})},
 {id:'recd',tab:'Main window',n:'While it records to two places',p:['s21','s32'],what:'A recording runs, and every file is saved twice.',w:749,h:528,min:700,bg:BG,draw:d=>MAIN(d,{st:'rec',two:1})},
 {id:'inf',tab:'Main window',dlg:1,own:1,n:'Question at Stop Now',p:['s37'],what:'Asks if you want to keep the files that are not complete.',w:336,h:166,bg:PN,draw(d){d.r(0,0,336,26,'#0b0b0b');d.t(10,14,'Information',{z:12.5});d.t(320,13,'×',{a:'middle',z:16});d.hot(306,0,30,26,'Close','x');d.c(48,79,16,'#1d5fc4');d.t(48,80,'i',{a:'middle',z:20,b:1});d.p(82,63,245,'The files recorded until now might have different durations. Are you sure you want to stop the recording(s)?',{z:10.5});bt(d,28,139,122,18,'Yes, keep the partial files','keep','f:keep',{z:10});bt(d,156,139,96,18,'Yes, delete the files','dele','f:dele',{z:10});bt(d,259,139,69,18,'Cancel','icnc','x',{z:10})}},
 {id:'acc',tab:'Settings windows',n:'XSquare User Access',p:['s16'],own:1,dlg:0,what:'Choose the Xsquare, the list of templates and how often a small picture is made.',w:507,h:262,bg:BG,draw(d){WIN(d,'XSquare User Access');[['XSquare',73],['Access',109],['Templates',143],['AutoGrab',176]].forEach(([t,y])=>d.t(40,y,t,{z:W}));dd(d,152,63,312,19,'proc',XQ[0],'proc',{opts:XQ,z:W,b:1,i:'#4aa3d8'});const a=d.S.v.acc||'XFly.Streamer User';d.use('xacc');[['XFly.Streamer User',157],['ALL Users',296]].forEach(([t,x])=>{radio(d,x,109,a==t);d.t(x+11,109,t,{z:W});d.hot(x-8,100,t.length*6.6+22,18,t,`s:acc:${t}:xacc`)});dd(d,152,133,312,19,'temp','MXF OP1a SMPTE','xtem',{z:W,i:'#6a4ab8'});dd(d,152,167,312,18,'grab','5 seconds','grab',{z:W});B(d,162,201,70,'Save','save','tab:main');B(d,273,201,70,'Cancel','cncl','tab:main')}},
 {id:'opt',tab:'Settings windows',n:'Options for metadata',p:['s18','s19','s20'],own:1,dlg:1,what:'Choose which metadata file goes with the recordings. Each choice can show more fields.',w:680,h:400,min:560,bg:BG,draw(d){WIN(d,'Options');const V=d.S.v,g=V.gen||'';d.t(62,51,'Template',{z:W});dd(d,140,42,250,20,'temp','MXF OP1a SMPTE','temp',{z:W,i:'#4cb94a'});d.t(62,96,'Generate',{z:W});d.use('gene');
   [['EVS XML metadata',96],['FCP XML metadata',128],['Adobe XMP metadata',160],['AVID AAF metadata',192]].forEach(([t,y])=>{radio(d,146,y,g==t);d.t(157,y+.5,t,{z:W});d.hot(138,y-10,130,20,t,`s:gen:${t}:gene`)});
   if(g[0]=='F'){d.t(284,128,'QTLocalPath',{z:W});lit(d,352,118,150,20,'\\Volumes','qtlp',{z:W})}
   if(g[1]=='d'){d.use('xmpo');const o=V.xos||'Windows';[['Windows',290],['Mac OS',380]].forEach(([t,x])=>{radio(d,x,160,o==t);d.t(x+11,160.5,t,{z:W});d.hot(x-8,150,70,20,t,`s:xos:${t}:xmpo`)});if(o=='Mac OS'){d.t(450,160.5,'LocalPath',{z:W});lit(d,508,150,120,20,'/Volumes','xmpl',{z:W})}}
   if(g[0]=='A'&&g[1]=='V'){d.use('avmf');d.use('chkn');const a=V.avmf=='on',b=V.chkn!='off';d.r(290,188,9,9,'#707070','#999');if(a)d.l([[291,192],[294,195],[298,189]],'#eee',1.6);d.t(304,192.5,"Save files to 'Avid MediaFiles folder'",{z:11,w:176});d.hot(286,183,196,18,T.avmf[0],`s:avmf:${a?'off':'on'}:avmf`);d.r(492,188,9,9,'#707070','#999');if(b)d.l([[493,192],[496,195],[500,189]],'#eee',1.6);d.t(506,192.5,'Check In to AVID',{z:11});d.hot(488,183,104,18,T.chkn[0],`s:chkn:${b?'off':'on'}:chkn`);if(b)B(d,602,182,60,'Settings','avst','g:avi:avst');
    [['AVID Tape Name Format String','tape',208],['AVID Clip Name Format String','clip',276]].forEach(([t,k,y])=>{d.r(140,y,524,62,0,'#888');d.r(150,y+7,9,9,'#707070','#999');d.l([[151,y+11],[154,y+14],[158,y+8]],'#eee',1.6);d.t(166,y+12,t,{z:11});d.hot(146,y+3,190,17,t,'h:'+k);lit(d,360,y+4,200,17,V[k]||'%PREFIX %CAMLBL %CAM %BDATE %TCIN',k,{z:9});bt(d,570,y+3,84,18,'Reset','rset','f:rst:'+k,{z:11});d.t(166,y+44,'Available Items',{z:11});dd(d,360,y+35,200,17,k+'i','','item',{z:10});bt(d,570,y+34,84,18,'Append','appd','f:app:'+k,{z:11})})}
   B(d,206,358,70,'Save','save','x');B(d,331,358,70,'Cancel','cncl','x')}},
 {id:'avi',tab:'Settings windows',n:'AVID Settings',p:['s20'],own:1,dlg:1,what:'The login to Avid Interplay, and the place to which the files go.',w:582,h:304,min:460,bg:BG,draw(d){WIN(d,'');[['Interplay User','iusr','LoginInterplay',76],['Password','ipwd','•••••••••••',119],['Web Service Host','iweb','http://[ip]:[port]/services/Assets',162],['Interplay URI','iuri','interplay://[Workgroup]/Incoming Media/',205]].forEach(([t,k,v,y])=>{d.t(66,y,t,{z:W});lit(d,177,y-11,336,22,v,k,{z:11.5})});B(d,199,239,70,'Save','save','x');B(d,311,239,70,'Cancel','cncl','x')}},
 {id:'nam',tab:'Settings windows',n:'AutoNaming',p:['s22','s23'],own:1,dlg:1,what:'Build the names of the files from parts, such as the camera, the date and the timecode.',w:556,h:344,min:460,bg:BG,draw(d){WIN(d,'AutoNaming');const V=d.S.v;d.t(18,61,'Prefix:',{z:W});lit(d,62,49,158,22,V.pref||'EVS-','pref',{z:11.5});B(d,452,53,65,'Reset','rset','f:rst:nam');d.r(18,93,520,227,PN,'#aaa');d.t(36,124,'Backup Filename Format String',{z:W});lit(d,124,141,392,18,V.nam||'%CAMLBL %CAM %BDATE %TCIN','bstr',{z:11});d.t(36,191,'Available Items',{z:11,w:84});dd(d,124,184,312,18,'nami','','item',{z:11});B(d,466,183,65,'Append','appd','f:app:nam');B(d,373,282,65,'OK','okb','x');B(d,452,282,65,'Cancel','cncl','x')}},
 {id:'lst',tab:'Servers list',n:'12 channels',p:['s24'],own:1,what:'The list of a server with Multicam 14. It can show up to 12 recorder channels.',w:260,h:280,min:260,bg:PN,draw(d){d.t(12,14,'Servers',{z:14,b:1,c:'#767676'});d.r(8,28,244,244,PN,'#666');arr(d,22,46,1);d.t(34,47,'XS3',{z:12.5,b:1,c:'#1717e0'});d.use('srv');d.hot(12,36,90,20,T.srv[0],'h:srv');d.use('chan');for(let i=0;i<12;i++){const y=66+i*17,on=(d.S.v['l'+i]??(i<6?'on':'off'))=='on';d.r(40,y-5,10,10,'#707070','#999');if(on)d.l([[41.5,y],[44.5,y+3],[48.5,y-3]],'#eee',1.6);d.t(57,y+.5,`${L[i]} - Camlabel ${i+1}`,{z:12});d.hot(36,y-8,150,16,`${L[i]} - Camlabel ${i+1}, ${on?'on':'off'}`,`s:l${i}:${on?'off':'on'}:chan`)}}},
 {id:'twin',tab:'Servers list',n:'TwinRec pairs',p:['s25'],own:1,what:'The list of a server in TwinRec mode. The channels go in pairs, (a) and (b).',w:300,h:170,min:280,bg:PN,draw(d){arr(d,16,16,1);d.t(28,17,'XS3',{z:12.5,b:1,c:'#1717e0'});d.use('srv');d.hot(6,6,90,20,T.srv[0],'h:srv');d.use('pair');for(let i=0;i<6;i++){const y=42+i*20,c=L[i]+'-REC'+(i+1),on=(d.S.v['t'+i]??(i<3?'on':'off'))=='on';d.r(34,y-5,10,10,'#707070','#999');if(on)d.l([[35.5,y],[38.5,y+3],[42.5,y-3]],'#eee',1.6);d.t(52,y+.5,`${c} (a)  -  ${c} (b)`,{z:12});d.hot(30,y-9,180,18,`${c}, both channels, ${on?'on':'off'}`,`s:t${i}:${on?'off':'on'}:pair`)}}}
 ]});
}
