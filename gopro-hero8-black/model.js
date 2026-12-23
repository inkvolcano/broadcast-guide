/* GoPro HERO8 Black: the manual. P(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=8,MAN='https://static.gopro.com/content/dam/help/hero8-black/manuals/HERO8Black_UM_ENG_REVB.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))],P=(...a)=>PG(a);
