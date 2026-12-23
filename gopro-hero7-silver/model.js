/* GoPro HERO7 Silver: the manual. PG(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=7,W='Silver',MAN='https://static.gopro.com/content/dam/help/hero7-silver/manuals/HERO7Silver_UM_ENG_REVB.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
