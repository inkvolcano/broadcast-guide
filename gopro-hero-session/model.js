/* GoPro HERO Session: the manual. PG(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=4,MAN='https://static.gopro.com/content/dam/help/hero-session/manuals/UM_HEROSession_ENG_REVC_Web.pdf',PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
