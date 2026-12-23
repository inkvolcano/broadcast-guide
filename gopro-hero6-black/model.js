/* GoPro HERO6 Black: the manual. P(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=6,MAN='https://static.gopro.com/content/dam/help/hero6-black/manuals/HERO6Black_UM_ENG_REVB.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))],P=(...a)=>PG(a);
