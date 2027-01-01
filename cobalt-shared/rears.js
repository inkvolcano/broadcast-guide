// Rear modules of Cobalt cards, made from the drawings in the manuals. Places are pixels in the drawing; box is the plate in the drawing.
// CBREAR(drawing) gives the rear board for OGCard. c: [id, x, y, name, side of the name (l r t b), extra]. A drawing is not to scale: its width is fitted to the width of an openGear rear module.
function CBREAR(M){const [x0,y0,x1,y1]=M.box,W=M.W||30.5,H=73.9,fx=W/(x1-x0),fy=H/(y1-y0),X=x=>(x-x0)*fx,Y=y=>(y-y0)*fy,big=M.big;
 const items=[...(M.c||[]).map(([id,x,y])=>({t:big?'bnc':'hdb',id,x:X(x),y:Y(y),L:big?12:undefined})),...(M.ph||[]).flatMap(p=>{const n=p.k.length,m=p.ids.length;return p.ids.map((id,i)=>({t:'phx',id,x:X((p.b[0]+p.b[2])/2),y:Y(p.b[1]+(p.b[3]-p.b[1])*(i+.5)/m),n:n/m,h:(p.b[3]-p.b[1])*fy/m-(m>1?.15:0)}))}),...(M.rj||[]).map(([id,b,o])=>({t:'rjs',id,x:X((b[0]+b[2])/2),y:Y((b[1]+b[3])/2),flip:o})),...(M.more?M.more(X,Y,fx,fy):[])];
 const back=OGCard.back({W:30.5}),two=W>31,sh=(l,d)=>l.map(p=>[p[0]+d,p[1]]);
 // a module of double width has two feet, as in the drawing
 const top=two?[...back.outline.slice(0,9),[30.5,0],...sh(back.outline.slice(1,10),30.5)]:back.outline.slice(0,10);
 const bot=[[W,73.9],[0,73.9]],out=[...top,...bot];
 return {W,H,top:4.3,id:'rearm',outline:out,gold:[[...top,[W,2.2],[0,2.2]],[[0,71.6],[W,71.6],...bot]],holes:[],items,art:[['cbrear',{M,X,Y,fx,fy,W,H}]]}}
Object.assign(OGCard.art,{cbrear(q,{M,X,Y,fx,fy,W,H}){const T=(t,x,y,h,o={})=>{q.save();q.translate(X(x),Y(y));if(o.r)q.rotate(o.r*Math.PI/180);q.font=`${o.w||600} ${h*fy/.72}px "Barlow Semi Condensed",Arial Narrow,sans-serif`;q.textAlign=o.a||'center';q.textBaseline='middle';q.fillStyle='#101214';if(M.mw)q.fillText(t,0,h*fy*.06,M.mw*fx);else q.fillText(t,0,h*fy*.06);q.restore()};
 q.fillStyle='#f4f4f1';q.fillRect(.5,2.6,W-1,H-5.4);q.fillStyle='#c9cbcc';for(const g of M.grey||[])q.fillRect(X(g[0]),Y(g[1]),(g[2]-g[0])*fx,(g[3]-g[1])*fy);
 q.fillStyle='#ffffff';for(const g of M.white||[]){q.fillRect(X(g[0]),Y(g[1]),(g[2]-g[0])*fx,(g[3]-g[1])*fy)}q.strokeStyle='#101214';q.lineWidth=.16;for(const l of M.line||[]){q.beginPath();for(let i=0;i<l.length;i+=2)q.lineTo(X(l[i]),Y(l[i+1]));q.stroke()}
 const R=M.R||(M.big?46:22),h0=M.th||15;for(const [,x,y,t,s,o] of M.c||[])if(t){const h=o?.h||h0,g=o?.g??0,q=M.gs||0;s=='l'?T(t,x-R-g-q,y,h,{a:'right'}):s=='r'?T(t,x+R+g+q,y,h,{a:'left'}):s=='t'?T(t,x,y-R-h*.8-g,h):T(t,x,y+R+h*.8+g,h)}
 for(const p of M.ph||[])p.ids.length>1&&p.nos&&p.nos.forEach((n,i)=>T(n,p.b[p.side=='l'?0:2]+(p.side=='l'?-17:17),p.b[1]+(p.b[3]-p.b[1])*(i+.5)/p.ids.length,h0,{r:-90}));
 for(const t of M.t||[])T(t[0],t[1],t[2],t[3]||h0,{r:t[4],a:t[5]})}});
Object.assign(OGCard.rear,{
 // small coax jack, drawn as HD-BNC: gold body, barrel with two lugs
 hdb(P,k,p,{G}){const g=G(),{put,cy,rg,rb,bx,GOLD,WHT,HOLE}=P;g.add(cy(2.3,1.4,GOLD,{seg:28}));put(g,cy(2.1,2,GOLD,{seg:28}),0,0,1.4);put(g,rg(1.95,1.5,4.2,GOLD),0,0,3.4);put(g,cy(1.5,2.4,WHT,{seg:24}),0,0,3.4);put(g,cy(.4,3.4,GOLD,{seg:14}),0,0,3.4);put(g,cy(.2,.05,HOLE,{seg:12}),0,0,6.8);for(const a of [-1,1])put(g,bx(.7,.8,.9,GOLD),a*2.15,0,6.4);return g},
 // socket for a screw terminal block
 phx(P,k,p,{G}){const g=G(),{put,bx,HOLE,NI}=P,n=p.n,w=6.4,h=p.h,m=P.paint('#17191b',.6),c=h/n;g.add(P.holed(P.rr(w,h,.2),Array.from({length:n},(_,i)=>P.rr(w-2.2,c-.7,.15,-.2,(i-(n-1)/2)*c)),9,m,.1));put(g,bx(w-.6,h-.6,.8,m),0,0,.4);for(let i=0;i<n;i++)put(g,bx(.9,.9,6,NI),0,(i-(n-1)/2)*c,3.6);return g},
 // network size jack lying on its side
 rjs(P,k,p,{G}){const g=G(),j=G(),{put,bx,rb,HOLE,NI}=P,w=15.6,h=12.6,d=12,op=[[-5.9,-4.4],[5.9,-4.4],[5.9,2],[3.1,2],[3.1,3.6],[1.7,3.6],[1.7,4.8],[-1.7,4.8],[-1.7,3.6],[-3.1,3.6],[-3.1,2],[-5.9,2]];j.add(P.holed(P.rr(w,h,.4),[op],d,NI,.12));put(j,bx(w-1,h-1,.4,HOLE),0,0,.8);const l=new k.T.InstancedMesh(new k.T.BoxGeometry(P.u(.4),P.u(2.6),P.u(6)),P.GOLD,8),q=new k.T.Matrix4;for(let i=0;i<8;i++){q.makeTranslation(P.u((i-3.5)*1.02),P.u(-2.6),P.u(d-4));l.setMatrixAt(i,q)}j.add(l);
  if(p.flip)for(const s of [-1,1])put(j,rb(2.6,1.6,.3,.2,k.mat('#8b9094',{roughness:.35}),.05),s*5.5,4.4,d);j.scale.setScalar(p.sc||.82);j.rotation.z=p.flip?-Math.PI/2:Math.PI/2;g.add(j);return g}});
