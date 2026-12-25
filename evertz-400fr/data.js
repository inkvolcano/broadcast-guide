/* Evertz 400FR with three cards. Each manual has its own block of 100: 0 frame, 100 400DA-AESB, 200 400ADA-AUD, 300 400DA2Q-AESB. Numbers are pages of the PDF. */
const FA={
 ids:[138,4,5,6],nm:['400FR','400DA-AESB','400ADA-AUD','400DA2Q-AESB'],
 U:p=>`https://evertz.com/resources/manuals/?id=${FA.ids[p/100|0]}#page=${p%100}`,L:p=>(p>99?FA.nm[p/100|0]+' ':'')+'p. '+p%100,
 /* cards: name, watts, page of the power value */
 C:{a:['400DA-AESB',5,106],n:['400ADA-AUD',3.6,204],q:['400DA2Q-AESB',1.2,305]}
};
