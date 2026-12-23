/* GoPro HERO5 Black: the manual. P(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=5,MAN='https://static.gopro.com/content/dam/help/hero5-black/manuals/HERO5Black_UM_ENG_REVD_Web.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))],P=(...a)=>PG(a);
