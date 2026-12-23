/* GoPro HERO+: the manual. PG(printed pages) gives the sheets of the PDF, which hold two printed pages each. V: H = HERO (2014), P = HERO+, L = HERO+ LCD. */
const V='P',MAN='https://static.gopro.com/content/dam/help/heroplus/manuals/UM_HEROPlus_ENG_REVA_WEB.pdf',PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
