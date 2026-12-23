/* GoPro HERO7 Black: the manual. P(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=7,MAN='https://static.gopro.com/content/dam/help/hero7-black/manuals/HERO7Black_UM_ENG_REVC.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))],P=(...a)=>PG(a);
