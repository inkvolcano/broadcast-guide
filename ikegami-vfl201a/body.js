/* VFL201A: same body as the VFL201D (ikegami-shared/vfl201d.js), see the exterior drawing on page JE-30. Second model: the frame around the screen, from the drawing on page E-3, scaled to the 44.64 mm wide screen of page E-26. */
window.VF_BODY=(k,m)=>{
 if(m!='in'){const q=1/22,g=k.group(k.scene,-25*q,0,-50*q);VFL201D(k,q,g,{cable:0,full:1,a:1});return}
 VF_BEZEL(k,{x0:248,x1:387,y0:446,y1:569,cx:19.5,cy:19,w:44.64,s:[264,373,475,539],r:3.9,h:[[270,452],[366,452],[270,563],[366,563]],l:[['gt',289,469,'#0d5c1e'],['rt',318,469,'#7a1212'],['batt',347,469,'#8a4a08','BATT',359],['ex',289,546,'#8a4a08','!',283.5],['rb',318,546,'#7a1212'],['ext',347,546,'#8a4a08','EXT',357.5]]})
};
