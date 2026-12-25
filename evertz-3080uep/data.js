/* Evertz 3080UEP. Page numbers: 3080UEP manual, PDF (printed number + 8); + 1000: EMX Series Multiframes manual, PDF. */
const UE={U:p=>`https://evertz.com/resources/manuals/?id=${p>1000?674:205}#page=${p%1000}`,L:p=>(p>1000?'EMX p. ':'p. ')+p%1000,
 DB:['','GPI 1','','GPI 2','','','','','','','','','','',''],W:['Red','Green','Blue','Purple','Orange','White','AES A2','Yellow','AES B2','AES B1','AES A1','AES B4','AES B3','AES A4','AES A3']};
