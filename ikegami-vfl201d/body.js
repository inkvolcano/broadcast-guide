/* VFL201D on its own, built in ikegami-shared/vfl201d.js from the exterior drawing on page E-28 (mm). 1 unit = 22 mm. Second model: the frame around the screen, from the drawing on page 24 of the UHK-430 manual. */
window.VF_BODY=(k,m)=>{
 if(m!='in'){const q=1/22,g=k.group(k.scene,-25*q,0,-50*q);VFL201D(k,q,g,{cable:0,full:1});return}
 VF_BEZEL(k,{x0:602,x1:854,y0:390,y1:612,cx:28,cy:28,w:44.64,s:[631,824,444,558],r:7.5,h:[[637,400],[818.5,400],[637,602],[818.5,602]],l:[['gt',676,429,'#0d5c1e'],['rt',728,429,'#7a1212'],['l3',779,429,'#3a3c3d'],['ex',676,575,'#3a3c3d','!',663.5],['l5',728,575,'#3a3c3d'],['ext',779,575,'#3a3c3d','EXT',803]]})
};
