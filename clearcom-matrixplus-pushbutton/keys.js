/* The names on the label strips and the colours of the keys, copied from the photo on page 1 of the Clear-Com datasheet of 1999.
   t: names, upper row then lower row. c: colour of the upper row (Y yellow, R red); the lower row is all red. */
window.PBK=(()=>{const q=s=>s.split(' ');return{
 ics1016:{x0:-144.5,n:16,t:[q('CLEAR CAMS REM-1 REM-2 PPGM-1 PGM-2 PGM-3 PGM-4 PL-1 PL-2 IFB-1 IFB-2 IFB-3 IFB-4 IFB-5 -AIR-'),q('ANSWER CAMS DIR AUDIO TD AD GRAFX VTR PL-1 PL-2 IFB-6 IFB-7 IFB-8 IFB-9 IFB-10 -SA-')],c:'YYYYYYYYYYRRRYRY'},
 ics1008:{x0:-83.7,n:8,t:[q('CLEAR CAMS GRAFX VIDEO -AIR- VTR PL-1 PL-2'),q('ANSWER CAMS DIR AUDIO TD AD PL-1 PL-2')],c:'YRRYYRYY'},
 exp1016:{x0:-144.8,n:16,t:[q('CAM-1 CAM-2 CAM-3 CAM-4 CAM-5 CAM-6 EDIT1 EDIT2 EDIT3 EDIT4 VTR-1 VTR-2 VTR-3 VTR-4 MCR-1 MCR-2'),q('CAM-7 CAM-8 CAM-9 CAM10 CAM11 CAM12 EDIT5 EDIT6 EDIT7 EDIT8 VTR-5 VTR-6 VTR-7 VTR-8 BOC-1 BOC-2')],c:'YRRYYRYYYYYYYYYY'},
 /* colour of key i, counted from the upper left */
 col:(d,i)=>i<d.n?d.c[i]:'R'}})();
