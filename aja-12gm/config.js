/* AJA 12GM: settings of its Mini-Config window and where the manual v1.16 explains them. Read by the guide and by the working copy.
   k key, n name as in the software, o choices, c/r column and row as in the manual's figures, w what it does, x choices explained, p page. */
const GM_IN=['Auto','Single Link (SDI 1)','Single Link (SDI 2)','Single Link (SDI 3)','Single Link (SDI 4)','Dual Link 1.5G (SDI 1-2)','Dual Link 3G/6G (SDI 1-2)','Quad Link (SDI 1-4)','Dual Stream (SDI 1-2)','Data Stream A (SDI 1)','Data Stream B (SDI 1)','Data Stream A+B (SDI 1)'];
const GM_TABS=[
{t:'Input',p:[12,13,14],w:'Tells the unit what comes in. Auto fits most signals.',f:[
 {k:'in',n:'Input SDI',o:GM_IN,c:0,r:0,p:[12,13],v:1,w:'Chooses which inputs the unit uses together.',x:'Auto uses four inputs together only when they match in every way. Dual Stream joins two separate HD pictures. Data Stream takes one or both pictures out of a 3G Level B Dual Stream signal.'},
 {k:'im',n:'Input Mapping',o:['Auto','2SI','SQD'],c:0,r:1,p:13,v:1,w:'How a 4K picture is divided over four 3G cables.',x:'2SI (Two Sample Interleave) deals out the pixels in turn. SQD (Square Division) gives each cable a quarter of the picture. Auto takes SQD unless the signal says 2SI.'},
 {k:'vf',n:'Video Format',o:['Auto','Progressive','Interlaced','PsF'],c:0,r:2,p:13,v:1,w:'Tells the unit how to read the incoming picture.',x:'Normally leave it on Auto. Choose PsF when you know that the source sends PsF and the unit shows Interlaced.'},
 {k:'ib',n:'Bit Depth',o:['Auto','10 Bit','12 Bit'],c:0,r:3,p:13,v:1,w:'The bit depth of the input signal.',x:'Auto reads it from the signal.'},
 {k:'np',n:'Non-PCM Audio Processing',o:['Auto','Off'],c:1,r:2,p:14,v:1,w:'What the unit does with coded sound, such as Dolby.',x:'Auto processes it. Off leaves it unprocessed.'},
 {k:'un',n:'Unsupported Non-PCM Audio',o:['Mute','Pass'],c:1,r:3,p:14,v:1,w:'What the unit does with coded sound that it does not know.',x:'Mute keeps it out of the output. Pass lets it through.'}]},
{t:'Input Detail',p:[14,15],w:'Shows what each input receives. There is nothing to set. Use it to find out why four cables do not work together.',det:'IN',i:{k:'d',n:'Input details',w:'Status, standard, data rate, mapping, level, sampling, bit depth, RGB range and HDR data of every input.',p:[14,15]}},
{t:'Timing',p:[16,17],w:'Shows if the four cables of a quad link signal arrive together. They may differ by 400 ns at most.',tim:1,i:{k:'d',n:'Link timing',w:'The difference between SDI 1 and the other inputs, in lines, pixels and microseconds. Blue is good. Red means that two or more links are more than 400 ns apart.',p:[16,17]}},
{t:'Output',p:[18,19,20,21],w:'Chooses what goes out.',f:[
 {k:'out',n:'Output SDI',o:['Auto','Single Link (SDI 1)','Dual Link (SDI 1-2)','Quad Link (SDI 1-4)'],c:0,r:0,p:18,v:1,w:'Over how many cables the picture goes out.',x:'Auto joins two or four cables into one, and divides one 4K cable over four.'},
 {k:'om',n:'Output Mapping',o:['Auto','2SI','SQD'],c:0,r:1,p:19,v:1,w:'How a 4K picture is divided over four 3G outputs.',x:'It only counts for four 3G outputs. 12G, 6G and two 3G outputs are always 2SI, four 1.5G outputs are always SQD.'},
 {k:'m3',n:'3G-SDI Mode',o:['Auto','Level A','Level B-DL'],c:0,r:2,p:19,v:1,w:'Which kind of 3G signal goes out.',x:'Use the level that your next device needs. Auto gives Level A from 12G and from Dual Link HD, and turns a single Level A into Level B.'},
 {k:'ob',n:'Bit Depth',o:['Auto','10 Bit','12 Bit'],c:0,r:3,p:20,v:1,w:'The bit depth of the output signal.',x:'The manual gives the choices without more explanation.'},
 {k:'da',n:'DA Function',o:['Off','On'],c:1,r:0,p:20,v:1,w:'Puts copies on the outputs that are free.',x:'One output is copied to 2, 3 and 4. Two outputs are copied to 3 and 4. With four outputs it does nothing.'},
 {k:'ps',n:'P to PsF',o:['Off','On'],c:1,r:1,p:20,v:1,w:'Sends progressive video as PsF.',x:'It works with low frame rates only.'},
 {k:'fr',n:'Frame Rate',o:['Off','Fractional','Integer'],c:1,r:2,p:[20,21],w:'Changes 60 into 59.94 or the other way round.',x:'The unit drops or repeats one picture in about 1000. The sound is not disturbed.'}]},
{t:'Output Detail',p:[21,22],w:'Shows what each output sends. There is nothing to set.',det:'OUT',i:{k:'d',n:'Output details',w:'The same list as Input Detail, for the four outputs.',p:[21,22]}},
{t:'HDR Metadata',p:[22,23],w:'Changes the HDR marks in the output signal. The picture itself does not change.',hdr:1,f:[
 {k:'sdr',n:'SDR/HDR',o:['Auto','SDR','PQ','HLG'],r:0,p:23,v:1,w:'The mark for the brightness curve (Transfer Characteristic).',x:'Auto passes on what comes in.'},
 {k:'clm',n:'Colorimetry',o:['Auto','BT.709','BT.2020'],r:1,p:23,v:1,w:'The mark for the colour space.',x:'Auto passes on what comes in. An unknown value becomes BT.709.'}]},
{t:'Update',p:24,w:'Shows the firmware and installs a new version.',upd:1,i:[{k:'ver',n:'Installed and Desired',w:'Installed is the firmware in the unit. Desired is the version inside the Mini-Config program.',p:24},{k:'go',n:'Update',w:'Puts the Desired version into the unit. The Progress bar shows how far it is.',p:24}]},
{t:'Info',p:25,w:'Shows which unit this is.',inf:1,i:[{k:'name',n:'Name',w:'Type a name and click Set Name. Useful when several units are connected to one computer.',p:25},{k:'ser',n:'Type, Assembly and Serial Number',w:'Set in the factory. AJA Support can ask for the serial number.',p:25}]}];
const GM_MENUS=[{id:'win',n:'Window',p:[10,11],what:'AJA’s free Mini-Config program on a computer, connected with USB.',items:[
 {n:'Port',what:'Chooses the unit when several are connected.',opts:'The name is between brackets',p:11,go:'win/port'},
 {n:'Picture of the unit',what:'Shows the signals next to the connectors. Blue is chosen automatically, black by you, and red means no signal or not possible.',opts:'The Lock lights have the same colours as on the unit',p:[10,11],go:'win/pic'},
 {n:'Save Preset As and Open Preset',what:'Stores all settings in a file on the computer and brings them back.',opts:'In the File menu',p:10,go:'win/save'},
 {n:'Revert to Factory Settings',what:'Puts all settings back to the factory values.',opts:'In the File menu',p:10,go:'win/fac'}]},
 ...GM_TABS.map(t=>({id:t.t.replace(/ /g,'').toLowerCase(),n:t.t,p:t.p,what:t.w,items:t.f?t.f.map(f=>({n:f.n,what:f.w+' '+f.x,opts:f.o.join(', '),p:f.p,go:t.t+'/'+f.k})):[].concat(t.i).map(i=>({n:i.n,what:i.w,p:i.p,go:t.t+'/'+i.k}))}))];
