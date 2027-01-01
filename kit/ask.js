/* Search by what you want to do: "I want to lower gain", "picture too dark", "beeld te donker".
   Used by every guide in the site and by the search over all devices.
   It reads the controls and menu settings that a guide already has. A guide can add its own `tasks` (see CONVENTIONS.md, "Search by task").
   To teach it a new everyday word, add it to TOPICS or PROBLEMS below. */
(()=>{
/* id: [words people type (English and Dutch), what the control or setting is called, what it must not be] */
const SOUND='audio|mic|mics|microphone|headphone|headset|phones|xlr|intercom|talkback|speaker|sound|channel \\d|ch ?\\d|preamp|trim',
TOPICS={
 gain:['gain|iso|asa|sensitivity|amplification|gevoeligheid|versterking|lichtgevoeligheid','gain|iso|sensitivity|ei|exposure index|agc',SOUND+'|detail|[rgb] gain|gain [rgb]\\b|white gain|output gain|display|indicator|offset'],
 iris:['iris|aperture|diafragma|f ?stop|t ?stop|f number|depth of field|scherptediepte','iris|aperture|auto iris','gain|compensation|display'],
 shutter:['shutter|shutter ?speed|shutter angle|sluitertijd|sluiter|motion blur|bewegingsonscherpte','shutter|ecs|clear ?scan|synchro','count'],
 nd:['nd|nd filter|neutral density|grijsfilter|filter wheel|filterwiel','nd|nd filter|filter wheel|filter|optical filter|cc filter','flicker|noise'],
 exposure:['exposure|belichting|exposed','exposure|auto exposure|ae|iris|gain|iso|shutter|nd filter',SOUND+'|detail'],
 zebra:['zebra|overexposed|overexposure|overbelicht|clipping highlights','zebra|false colou?r|histogram|waveform',''],
 wb:['white ?balance|wit ?balans|awb|abb|colou?r temperature|kleurtemperatuur|kelvin|tint','white ?bal(ance)?|awb|auto w/?b|wht bal|w/?b|colou?r temp(erature)?|wb|awc|tint|preset white','' ],
 black:['black ?balance|zwart ?balans|black level|zwart ?niveau|pedestal|master black|blacks','black|pedestal|master black|abb|flare','fade|black burst|video black|to black'],
 gamma:['gamma|knee|hdr|hlg|log|dynamic range|dynamisch bereik|highlights?|contrast','gamma|knee|hdr|hlg|dynamic range|white clip|contrast|log','login'],
 saturation:['saturation|verzadiging|matrix|colou?rs?|kleur(en)?','saturation|matrix|hue|colou?r correct\\w*|chroma level|colou?r','bars|temperature|button|false|key'],
 detail:['detail|sharpness|sharpen(ing)?|scherpte ?niveau','detail|sharp(ness|ening)','audio'],
 skin:['skin|skin ?tone|huid|huidskleur','skin',''],
 focus:['focus(ing)?|scherpstellen|scherp stellen|scherpstelling|autofocus|peaking|focus assist','focus|peaking|autofocus|af|push auto','flange'],
 zoom:['zoom(ing)?|inzoomen|uitzoomen|zoom in|zoom out','zoom|extender|servo','focus zoom'],
 backfocus:['back ?focus|flange|flens','back ?focus|flange|f\\.?f|macro',''],
 stabil:['stabili[sz](er|ation|e|ing)|shake|shaky|gyro|stabilisatie','stabili[sz]\\w*|ois|horizon|gimbal|steady|gyro',''],
 flicker:['flicker(ing)?|flikker(en|t)?|banding','flicker|shutter|ecs|clear ?scan|synchro',''],
 guides:['guides?|frame guides?|safe area|safe zone|markers?|kaderlijnen|center cross|grid','guides?|markers?|safe|grid|center|frame','frame rate|keyframe'],
 bars:['colou?r ?bars?|kleurenbalk(en)?|test ?(signal|pattern|picture)|testbeeld|tone','bars?|test (pattern|signal|picture)|tone|pattern generator','toolbar|bar graph|t-bar|fader bar|level bar'],
 screen:['screen brightness|lcd brightness|(dim|dimmer|brighten) (the )?(screen|display|lcd|viewfinder)|schermhelderheid|viewfinder brightness|scherm','bright(ness)?|dimmer|lcd|backlight|screen|display|peaking','tally'],
 light:['button light|panel light|illumination|verlichting|backlight','light|illuminat\\w*|dimmer|led|backlight|brightness','tally|status'],
 tally:['tally|on ?air|red light|rode lamp','tally|on ?air',''],
 ret:['return( video| picture| feed)?|retour(beeld)?|program return','ret(urn)?|return video|program button|pgm button|vtr/?ret','noise return|aux return'],
 headvol:['headphones?|headset volume|koptelefoon|hoofdtelefoon|earphone|ear ?piece|phones','(head|ear)?phones?|headset|monitor(ing)? (level|volume)|h phone|volume','side ?tone|smartphone|microphone'],
 talk:['talkback|intercom|talk|ptt|comms?|communication|spreekverbinding|crew|director|regie','talk ?back|intercom|ptt|talk|call|headset|party ?line|listen',''],
 call:['call (button|signal)|roep|oproep','call',''],
 mic:['mic|mics|microphones?|microfoons?','mic|mics|microphone|xlr|phantom|input gain|preamp|head ?amp','intercom'],
 phantom:['phantom power|phantom|48 ?v(olt)?|\\+48|fantoom(voeding)?|condenser','phantom|48 ?v|\\+48',''],
 audio:['audio|sound|geluid|volume|audio level|geluidsniveau|loudness','audio|level|volume|fader|gain knob|mic|xlr|input level|ch ?\\d','video level|black level|white level|zebra|detail|marker|knee|skin'],
 mute:['mute|unmute|dempen|silence|stil','mute|off button|cut',"mix cut|cut button"],
 solo:['solo|pfl|afl|listen to one|voorluisteren','solo|pfl|afl',''],
 eq:['eq|equali[sz]er|bass|treble|low ?cut|high ?pass|lage tonen|hoge tonen','eq|equali[sz]er|low ?cut|high ?pass|filter','nd|optical'],
 dyn:['compressor|compress|limiter|noise gate|gate|dynamics','compress\\w*|limiter|gate|dynamics','video'],
 monitormix:['monitor mix|in ?ear|stage monitor|bus sends?|sends|aux send','bus|sends?|mix|monitor','video|multi'],
 delay:['audio delay|lip ?sync|lipsync|out of sync|delay|vertraging','delay|lip ?sync|sync offset','' ],
 record:['record(ing)?|rec|opnemen|opname|start recording|stop recording','rec|record|recording|start/stop|trigger','record run|voice'],
 play:['play ?back|play|replay|afspelen|terugkijken|watch (a )?clip|review','play|playback|review|replay|clips?|jog|shuttle','display|player level'],
 slowmo:['slow ?mo(tion)?|high frame rate|hfr|off ?speed|vertraagd','slow|hfr|off ?speed|frame rate|high (speed|frame)|jog|shuttle|variable',''],
 loop:['loop|repeat|herhalen|lus','loop|repeat','sdi loop|loop out|hdmi loop'],
 card:['card|memory card|sd ?card|cfast|ssd|disk|drive|media|geheugenkaart|kaart|schijf','card|slot|media|storage|ssd|disk|drive|usb','card reader'],
 format:['(format|erase|wipe|formatteren|wissen)( .*)?(card|disk|drive|ssd|media|kaart|schijf)|formatteren','format|erase|initiali[sz]e','video format|input format|output format|format conversion'],
 timecode:['time ?code|tijdcode|tc|jam ?sync','time ?code|tc|record run|jam','' ],
 genlock:['gen ?lock|reference|sync|synchroni[sz]e|black ?burst|tri ?level|referentie','gen ?lock|ref(erence)?|sync|black burst','lip|audio|preference'],
 resolution:['resolution|resolutie|video (format|standard|mode)|output format|1080\\w*|4k|uhd|2160\\w*|720\\w*','video (format|standard|mode)|resolution|format|standard|system format|output format|codec','format (card|disk|drive)|formatting'],
 fps:['frame ?rate|fps|frames per second|beeldsnelheid|50 ?hz|60 ?hz','frame ?rate|fps|video (standard|format|mode)|system frequency|format',''],
 codec:['codec|bit ?rate|quality|kwaliteit|prores|braw|raw|h\\.?26[45]','codec|quality|bit ?rate|compression|raw|h\\.?26[45]','audio'],
 lut:['luts?|look|film look','lut|look|3d lut|film',''],
 power:['power|turn (it )?on|switch (it )?on|turn off|aanzetten|uitzetten|voeding|stroom|start ?up','power|dc in|mains|battery|on/off','phantom'],
 battery:['battery|batteries|accu|batterij|charg(e|ing)|opladen','battery|power|charg\\w*',''],
 fan:['fan|noisy camera|ventilator|overheat(ing)?|te warm|too hot','fan|cooling|temperature|vent','colou?r temp'],
 assign:['assign|custom button|user button|function button|shortcut|program a button|knop toewijzen|snelkoppeling|macro','assign\\w*|function|user|custom|f\\d|macro|shortcut|programmable','' ],
 menu:['menu|settings|instellingen','menu|settings?|set','' ],
 reset:['reset|factory|default settings|fabrieksinstellingen|restore','reset|factory|default|initiali[sz]e|restore','' ],
 save:['save|store|preset|scene|snapshot|opslaan|bewaren','save|store|preset|scene|snapshot|memory|user file|register','memory card'],
 load:['load|recall|laden|terughalen|oproepen','load|recall|preset|scene|snapshot|user file','' ],
 lock:['lock|unlock|vergrendel(en)?|ontgrendel(en)?|protect','lock|hold','gen ?lock|sdi lock|v-?lock|reference lock'],
 network:['network|ip|ip address|ethernet|wi-?fi|netwerk|internet|lan','network|ip|ethernet|wi-?fi|lan|address|gateway|subnet|dhcp','clip'],
 stream:['stream(ing)?|youtube|twitch|facebook|rtmp|srt|live ?stream|go live|uitzenden','stream\\w*|on air|rtmp|srt|encoder|platform',''],
 firmware:['firmware|update|software version|bijwerken','firmware|update|version|usb','' ],
 lang:['language|taal','language',''],
 remote:['remote|remote control|rcp|ccu|afstandsbediening|control panel','remote|rcp|ccu|rs-?422|lanc|control','' ],
 cut:['cut|hard cut|switch (camera|input|source)s?|snijden|schakelen|take|omschakelen|change camera','cut|program|preview|take|source buttons?|input buttons?','low cut|fan'],
 mix:['transition|dissolve|mix|wipe|overgang|crossfade|auto transition','auto|mix|transition|wipe|dip|fader bar|t-?bar|rate|duration','auto iris|auto focus|auto white|audio|bus'],
 ftb:['fade to black|ftb|to black|naar zwart','ftb|fade to black',''],
 key:['key(er|ing)?|chroma ?key|green ?screen|blue ?screen|groen scherm|overlay|title|lower third|titel|logo|graphics?|dsk','key\\w*|dsk|chroma|luma|overlay|fill','keyboard|key light|keypad'],
 pip:['pip|picture in picture|beeld in beeld|split ?screen|super ?source|dve','pip|picture in picture|super ?source|dve|split','splitter'],
 preview:['preview|voorvertoning|voorbeeld','preview|pvw|prev|cue','previous'],
 aux:['aux|auxiliary|output routing|which picture on (a|the) (monitor|output)','aux|output|destination|video out','audio|send'],
 route:['route|routing|router|source to|send .+ to|destination|input to output|bron|uitgang|ingang|doorverbinden','route|routing|source|dest\\w*|output|input|take|crosspoint','audio'],
 multiview:['multi ?view(er)?|all cameras|quad','multi ?view\\w*|quad|layout','' ],
 connect:['connect|plug|cable|aansluiten|kabel|connector|where do i|waar','','' ],
 output:['output|sdi out|hdmi out|external monitor|uitgang|extern scherm','(sdi|hdmi|video|monitor|bnc) ?out\\w*|output|monitor','audio out|headphone'],
 clean:['clean (feed|output)|hide (the )?(text|info|overlay|menu)|remove (the )?(text|overlay)|schoon beeld|tekst weg','clean|overlay|status text|display|indicator|character|output','' ],
 flip:['flip|upside ?down|mirror|rotate|ondersteboven|spiegelen|draaien','flip|mirror|rotat\\w*|invert|orientation|scan','' ],
 pan:['pan|tilt|move the camera|camera bewegen','pan|tilt|joystick|p/t|home','panel|audio|company'],
 lens:['lens|mount|objectief|lens wisselen|change lens','lens|mount','lens file'],
 tripod:['tripod|statief|mount(ing)? plate|shoulder','tripod|plate|mount(ing)? (hole|thread|point)|shoulder|screw',''],
};
/* A problem only points to the controls and settings that have to do with it. What to do comes from the guide itself, never from here.
   what goes wrong, or what someone wants to see: [words, the subject shown as heading, topics in order; + raise, - lower] */
const PROBLEMS=[
 [`(picture|image|video|shot|beeld|it|its|camera)?.{0,12}(too|te|to|very|erg) (dark|donker)|underexposed|onderbelicht|brighter|lichter|(low|weinig|not enough) (light|licht)|more light|(dark|donker) (picture|image|beeld)`,'Picture brightness',['iris+','gain+','nd-','shutter-']],
 [`(too|te|to|very|erg) (bright|light|licht)|over ?exposed|overbelicht|blown out|burn(t|ed) out|uitgebeten|darker|donkerder|less light`,'Picture brightness',['nd+','iris-','gain-','shutter+','zebra']],
 [`nois(y|e)|grain(y)?|ruis|korrel(ig)?`,'Picture noise',['gain-','iris+'],'gate|audio|sound|hum|geluid|fan'],
 [`(too|te) (blue|orange|yellow|green|warm|cold|blauw|oranje|geel|groen|koud)|colou?rs? (are |look |is )?(wrong|off|bad)|wrong colou?rs?|kleuren kloppen niet|skin looks`,'Colour',['wb','skin','saturation']],
 [`blurr?y|blur|soft|out of focus|not sharp|unsharp|onscherp|niet scherp|wazig`,'Focus and sharpness',['focus','backfocus','detail+']],
 [`background blur|blurr?y background|onscherpe achtergrond`,'Iris and light',['iris+','nd+']],
 [`(can ?not|cant|dont|do not|no|geen|cannot|niets?) .{0,14}(hear|sound|audio|geluid|horen)`,'Sound and listening level',['headvol+','audio+','mute','mic','phantom']],
 [`(too|te) (loud|hard)|distort(ed|ion)?|clipping|vervormd|oversturen|overstuurd`,'Sound level',['audio-','headvol-','mic-']],
 [`(too|te) (quiet|soft|zacht|stil)|louder|harder`,'Sound level',['audio+','headvol+','mic+']],
 [`no (picture|image|video|signal)|black (screen|picture)|geen (beeld|signaal)|zwart beeld`,'Outputs, format and sync',['output','resolution','genlock','power']],
 [`(picture|image|beeld) (rolls|jumps|glitch\\w*|springt)|glitch(es|ing)?`,'Sync and format',['genlock','resolution']],
 [`shak(y|ing|es)|trilt|schokkerig|bibbert`,'Stabilization',['stabil+']],
 [`talk to|speak (to|with)|praten met|spreken met`,'Talkback and intercom',['talk','call','mic']],
 [`show .{0,20}(title|name|logo)|put .{0,20}(title|name|logo)`,'Keyers and graphics',['key']],
 [`(card|disk|drive|media|kaart|schijf) (is )?(full|vol)`,'Cards and recording',['card','format','codec']],
 [`(wont|does ?nt|doesnt|does not|will not|cant|not|niet) .{0,10}(record|opnemen|recording)`,'Cards and recording',['card','record','format','codec']],
 [`(wont|does ?nt|doesnt|does not|will not|not|niet) .{0,10}(turn on|start|aan)`,'Power',['power','battery']],
];
const UP='raise|increase|higher|up|more|boost|open|louder|brighter|add|verhogen?|hoger|omhoog|meer|harder|opendraaien|enable',DOWN='lower|decrease|reduce|down|less|cut down|turn down|close|quieter|darker|dim|verlagen?|lager|omlaag|minder|zachter|dichtdraaien|verminderen',
 STOP=new Set(`i i'd id im i'm want need would like to how do does can could you please the a an my our your on in of for with it is are be this that there some make get set change adjust put use using when what where which way me we something someone ik wil hoe kan moet je de het een mijn van voor met is aan op in naar te zetten doen maken krijg krijgen stel instellen aanpassen veranderen graag even bij als er dat dit too very erg turn go have has at and or en of so not niet`.split(/\s+/));
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/\s+/g,' ').trim(),
 rx=s=>s?new RegExp('(^|[^a-z0-9])('+s+')(?![a-z0-9])'):null,T={};
for(const i in TOPICS){const [s,n,x]=TOPICS[i];T[i]={say:rx(s),name:rx(n),not:rx(x)}}
const P=PROBLEMS.map(([s,t,l,x])=>({say:rx(s),t,l,not:rx(x)})),up=rx(UP),down=rx(DOWN);
const RAISE=/\b(rais\w*|increas\w*|higher|up|more|open\w*|brighter|louder|boost\w*|positive|adds?)\b/i,FALL=/\b(lower\w*|decreas\w*|reduc\w*|down|less|clos\w*|darker|quieter|negative|cuts?)\b/i;

/* what someone typed: words, direction, topics */
function read(q){
 const s=norm(q),all=s.split(/[^a-z0-9+/&.-]+/).filter(Boolean),r={s,all,words:all.filter(w=>!STOP.has(w)),dir:0,topics:[],title:''};if(!s)return r;
 const p=P.find(p=>p.say.test(s)&&!p.not?.test(s));
 if(p){r.title=p.t;r.prob=p;r.picture=/^(Picture|Colour|Focus|Iris)/.test(p.t);r.topics=p.l.map((x,i)=>{const d=x.endsWith('+')?1:x.endsWith('-')?-1:0;return {id:x.replace(/[+-]$/,''),dir:d,w:1-i*.09}})}
 r.dir=down.test(s)?-1:up.test(s)?1:0;
 const said=Object.keys(T).filter(i=>T[i].say.test(s)).map(i=>{const m=s.match(T[i].say),a=m.index+m[1].length;return {id:i,dir:r.dir,w:p?.95:1,n:m[2].length,a,b:a+m[2].length}});
 /* the longest words win: "white balance" before "balance" */
 said.sort((a,b)=>b.n-a.n);for(const t of said)if(!said.some(o=>o.n>t.n&&o.a<=t.a&&o.b>=t.b)&&!r.topics.some(x=>x.id==t.id)){if(!p&&said[0].n>t.n+3)t.w=.7;r.topics.push(t)}
 r.body=r.words.filter(w=>!up.test(w)&&!down.test(w));if(!r.body.length)r.body=r.words;
 r.plain=!r.topics.length||(!r.dir&&!p&&r.words.length==all.length);return r}

/* rows of one guide, for one model. Same filter and same order as the kit, so ti.i is the kit's own data-item. */
function rows(D,model){
 const m=(D.models||[]).find(x=>x.id==model)||(D.models||[])[0],o=m?.over||{},ok=x=>!x.m||!m||[].concat(x.m).includes(m.id),gs=Object.fromEntries((o.groups||D.groups).map(g=>[g.id,g])),out=[];
 const st=x=>[...(x.pos||[]).map(p=>[String(p[0]),String(p[1])])],pg=p=>[].concat(p??[]);
 for(const t of (o.tasks||D.tasks||[]).filter(ok))out.push({kind:'task',id:'task:'+t.n,n:t.n,label:'',g:'How to',what:t.what||'',k:[].concat(t.say||[]).join(', '),steps:[].concat(t.steps||[]),p:pg(t.p),src:t});
 for(const c of (o.controls||D.controls).filter(ok))out.push({kind:'part',id:c.id,n:c.n,label:c.label||'',g:gs[c.g]?.n||'',what:c.what||'',use:c.use||'',k:c.k||'',pos:st(c),spec:JSON.stringify(c.spec||'').replace(/[\[\]"{}]/g,' '),p:pg(c.p)});
 const tabs=((o.menus===undefined?D.menus:o.menus)?.tabs||[]).filter(ok).map(t=>({...t,items:t.items.filter(ok)})).filter(t=>t.items.length);
 tabs.forEach((t,ti)=>t.items.forEach((x,i)=>out.push({kind:'menu',id:'menu:'+t.n+'|'+x.n,n:x.n,label:'',g:'Menu, '+t.n+(x.at?', '+x.at:''),what:x.what||'',k:x.k||'',opts:x.opts||'',item:ti+'.'+i,p:pg(x.p??t.p)})));
 for(const x of window.__quirks?.items||[])if(!x.m||x.m.includes(m?m.id:model))out.push({kind:'quirk',id:'quirk:'+x.id,n:x.n,label:'',g:'Known quirks (user reports)',what:x.what||'',k:'',p:[]});
 return out}

/* a question about the picture is for devices with camera controls, not for a sound mixer */
const CAM=/\b(iris|shutter|nd filter|white ?bal\w*|exposure|zebra|aperture)\b/;
const starts=(s,w)=>s.split(/[^a-z0-9+]+/).some(z=>z.startsWith(w));
/* score one row; 0 means it does not fit. The best line to show comes back as tip. */
function score(r,row){
 row._n??=norm(row.n);row._l??=norm(row.label);row._k??=norm(row.k);row._g??=norm(row.g);row._w??=norm([row.what,row.use,(row.pos||[]).flat().join(' '),row.spec,row.opts].join(' '));
 const nl=row._n+' '+row._l,t=nl+' '+row._k+' '+row._g+' '+row._w;let s=0,dir=r.dir;
 /* the words themselves */
 const lit=l=>l.length&&l.every(w=>t.includes(w))?l.reduce((a,w)=>a+(nl.split(/[^a-z0-9+]+/).includes(w)?4:starts(nl,w)?3:nl.includes(w)?2:row._k.includes(w)?2:.5),0)/l.length+(row._n==r.s||row._l==r.s?4:0)+(row._n.startsWith(l.join(' '))?1:0):0;
 const a=Math.max(lit(r.all),lit(r.body)*.9);
 for(const {id,dir:d,w} of r.topics){const T1=T[id],own=T1.say.test(r.s)&&row.kind=='task';if(T1.not&&T1.not.test(row._n+' '+row._l+' '+row._g))continue;let v=0;
  if(T1.name){if(T1.name.test(row._n))v=row._n.replace(T1.name,'').replace(/\b(button|switch|knob|dial|wheel|level|value|control|settings?|select|auto)\b/g,'').trim().length<3?6.2:4.6;else if(T1.name.test(row._l))v=5;else if(T1.name.test(row._k)||T1.say.test(row._k))v=4;else if(T1.name.test(row._w.slice(0,140)))v=1.6}
  if(own)v=Math.max(v,T1.say.test(row._n)?6:0);v*=w;if(v>s){s=v;dir=d}}
 if(r.topics.length&&!r.plain)s+=a*.35;else s=Math.max(s*.8,a)+(a&&s?.6:0);
 /* a guide's own task says how: put it first when it fits */
 if(row.kind=='task'){const say=row._n+', '+row._k,hit=r.body.filter(w=>starts(say,w)).length/(r.body.length||1),phrase=row._k.split(/\s*,\s*/).some(p=>p&&(p==r.s||p.length>5&&r.s.includes(p)));const against=r.dir&&(r.dir>0?down:up).test(row._n)&&!(r.dir>0?up:down).test(row._n);s=against?0:phrase?14:hit>=1||r.prob&&(r.prob.say.test(row._n)||row._k.split(/\s*,\s*/).some(p=>r.prob.say.test(p)))?10:hit>=.5&&s>3?7:s>5?6.5:0;if(r.dir&&(r.dir>0?up:down).test(row._n))s+=s?2:0}
 if(row.kind=='quirk')s*=.55;else if(r.dir&&row.kind!='task'&&s>3){if((row.pos||[]).some(p=>(dir>0?RAISE:FALL).test(p.join(' '))))s+=.8;if(/\b(display|shows? or hides?|indicator)\b/.test(row._g+' '+row._w))s-=1.5}
 if(row.kind=='part'&&s>4)s+=.4;
 return s<1.2&&(!r.plain||!a)?0:s<=0?0:(row._dir=dir,s)}
/* one line on how: the gesture that goes the right way, else how it is used */
function tip(row){if(row.kind=='task')return row.steps?.length?row.steps.length==1?row.steps[0]:row.steps.length+' steps':row.what;const p=row._dir&&(row.pos||[]).find(p=>(row._dir>0?RAISE:FALL).test(p[1])||(row._dir>0?RAISE:FALL).test(p[0])&&!(row._dir>0?FALL:RAISE).test(p[1]));return p?p[0]+': '+p[1]:''}
function rank(q,list){const r=typeof q=='string'?read(q):q;if(!r.all.length||r.picture&&!list.some(x=>CAM.test(norm(x.n))))return [];return list.map(row=>({row,s:score(r,row)})).filter(x=>x.s).sort((a,b)=>b.s-a.s).map(x=>({...x,tip:(x.row._dir=x.row._dir||0,score(r,x.row),tip(x.row))}))}
/* the best ones, without the long tail */
function best(q,list,n=12){const l=rank(q,list),top=l[0]?.s||0;if(!l.length||top<2.4&&!(q.all?q:read(q)).plain)return [];return l.filter(x=>x.s>=top*.42).slice(0,n)}
window.ASK={read,rows,rank,best,tip,TOPICS,PROBLEMS};
})();
