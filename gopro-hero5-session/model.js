/* GoPro HERO5 Session: the manual. PG(printed pages) gives the sheets of the PDF, which hold two printed pages each. */
const V=5,MAN='https://static.gopro.com/content/dam/help/hero5-session/manuals/HERO5Session_UM_ENG_REVD_WEB.pdf',PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
