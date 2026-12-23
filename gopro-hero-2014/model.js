/* GoPro HERO (2014): the manual. PG(printed pages) gives the sheets of the PDF, which hold two printed pages each. V: H = HERO (2014), P = HERO+, L = HERO+ LCD. */
const V='H',MAN='https://static.gopro.com/content/dam/help/hero/manuals/UM_HERO_ENG_REVB_WEB.pdf',PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
