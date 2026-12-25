/* GoPro HERO (2018): the manual. P(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=2018,MAN='https://static.gopro.com/content/dam/help/hero-2018/HERO_UM_ENG_REVA.pdf';
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))],P=(...a)=>PG(a);
