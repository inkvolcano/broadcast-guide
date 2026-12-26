/* Front display of the XCU UXF, drawn after the pictures on pages 26, 27, 28 and 60 (black on white, as printed). One picture = 180 x 120. */
function XDISP(c,W,H,d){d=d&&d.t?d:{t:'num',n:42};c.save();c.setTransform(W/180,0,0,H/120,0,0);const K='#141618',P='#f4f6f3';c.fillStyle=P;c.fillRect(0,0,180,120);c.fillStyle=K;c.textBaseline='middle';
 const f=(s,b)=>c.font=(b?'700 ':'')+s+'px "Helvetica Neue",Arial,sans-serif',T=(s,x,y,a='left',m)=>{c.textAlign=a;c.fillText(s,x,y,m)},L=y=>c.fillRect(0,y,180,1.6),tri=(x,y,r,s=4)=>{c.beginPath();for(const q of [0,2.2,-2.2])c.lineTo(x+Math.cos(q+r)*s,y+Math.sin(q+r)*s);c.fill()},E=0,S=Math.PI/2;
 const foot=s=>{L(100);c.fillRect(0,100,28,20);f(14);c.fillStyle=P;T(d.n,14,111,'center');c.fillStyle=K;T(s,95,111,'center')},rows=(r,x1,x2)=>{f(14);r.forEach(([a,b,y])=>{T(a,x1,y);T(b,x2,y)})};
 const list=(t,r,i,top=0)=>{f(15);T(t,90,9,'center',170);L(18);r.forEach((s,j)=>{const y=29+j*19;if(j==i){c.fillRect(14,y-9,162,18);tri(7,y,E,5);c.fillStyle=P}T(s,16,y,'left',158);c.fillStyle=K});L(101)};
 if(d.t=='num'){f(78,1);T(d.n,90,55,'center');L(101);f(13);T('XF Fiber',90,111,'center')}
 if(d.t=='sel'){list('Make selection:',['Change camera number','Menu (Monitoring)','Menu (XCU Display)'],d.i);tri(8,111,Math.PI,5);f(15);T('Back',16,111);T('Select',163,111,'right');tri(170,111,E,5)}
 if(d.t=='cam'){f(15);T('Camera number',90,9,'center');L(18);f(60,1);T(d.n,90,62,'center');tri(90,26,-S,5);tri(90,94,S,5);L(101);f(15);tri(8,111,Math.PI,5);T('Cancel',16,111);T('Ok',163,111,'right');tri(170,111,E,5)}
 if(d.t=='pad'){f(15);T('XCU Menu control',90,9,'center');L(18);tri(90,30,-S,7);tri(90,92,S,7);tri(56,60,Math.PI,7);tri(124,60,E,7);L(101);T('Hold',80,111,'right');tri(90,111,Math.PI,5);T('to Exit',98,111)}
 if(d.t=='menu'){list(d.title,d.rows,d.i);tri(8,111,Math.PI,5);f(15);if(d.edit){const w=Math.min(120,c.measureText(d.val).width);c.fillRect(170-w,103,w+8,16);c.fillStyle=P}T(d.val??'',174,111,'right',120);c.fillStyle=K}
 if(d.t=='i0'){f(14);[['Fiber A',11],['Fiber B',58]].forEach(([s,y])=>{T(s,8,y);['Cable','Signal'].forEach((q,j)=>{T(q,15,y+15.5+j*16);c.fillRect(64,y+11.5+j*16,53,8);T('OK',122,y+16+j*16)})});foot('Transmission')}
 if(d.t=='i1'){rows([['Extern 1:','Yes',12],['Extern 2:','No',27],['Extern 3:','No',42],['TP:','PAL',57],['Reference:','None',74],['Gen Lock:','No',89]],10,100);foot('Signals')}
 if(d.t=='i2'){rows([['XCU Type:','XCU IP',12],['XCU PID:','02RSJX',27],['Package:','OK',58],['   12NC:','6455',73],[' Version:','v03.17',90]],12,92);foot('Status')}
 const bar=(r,x)=>{f(14);r.forEach(([s,y])=>{T(s,x,y);c.strokeStyle=K;c.lineWidth=1.4;c.strokeRect(80,y-4.5,84,9);c.fillRect(134,y-4.5,1.4,9)})};
 if(d.t=='i3'){bar([['Audio 1',18],['Audio 2',37],['Audio 3',56],['Audio 4',75]],14);foot('Audio')}
 if(d.t=='i4'){bar([['Cam Mic',13],['Trk Mic',32],['Eng Mic',54],['Prod In',73],['Prog In',91]],7);foot('Intercom')}
 c.restore()}
