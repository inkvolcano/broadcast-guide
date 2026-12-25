/* Draws the picture in the VF-E900G. The scene is an example, drawn for this guide. v: b, t, c steps of the knobs, l light, m mirror, col colour, direct = seen straight on the display */
{
let pic=null;
const scene=()=>{if(pic)return pic;const c=pic=document.createElement('canvas'),W=c.width=854,H=c.height=480,g=c.getContext('2d'),s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#6fa6c4');s.addColorStop(.62,'#dfe9e4');g.fillStyle=s;g.fillRect(0,0,W,H);g.fillStyle='#5f8a55';g.fillRect(0,300,W,180);g.fillStyle='#8c6a4c';g.fillRect(500,180,190,150);g.fillStyle='#b5452f';g.beginPath();g.moveTo(474,180);g.lineTo(595,100);g.lineTo(716,180);g.fill();g.fillStyle='#ece4c4';g.fillRect(528,218,44,44);g.fillRect(618,218,44,44);g.fillStyle='#6d5138';g.fillRect(222,230,24,110);g.fillStyle='#3f6d42';g.beginPath();g.arc(234,190,72,0,7);g.fill();g.fillStyle='#d9c39a';g.beginPath();g.moveTo(560,330);g.lineTo(632,330);g.lineTo(760,480);g.lineTo(500,480);g.fill();return c};
function drawScreen(g,cw,ch,v){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#050607';g.fillRect(0,0,cw,ch);if(!v||v.off||v.t<=-5){g.restore();return}
 const fx=(v.m=='L/R')!=!!v.direct,fy=v.m=='B/T';g.translate(fx?cw:0,fy?ch:0);g.scale(fx?-1:1,fy?-1:1);
 g.filter=`brightness(${(1+v.b*.07)*({H:1.15,N:1,L:.7}[v.l]||1)}) contrast(${1+v.t*.12}) saturate(${v.col=='Off'?0:1+v.c*.18})`;g.drawImage(scene(),0,0,cw,ch);g.restore()}
globalThis.drawScreen=drawScreen}
