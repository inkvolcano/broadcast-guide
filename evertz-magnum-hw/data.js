/* Evertz MAGNUM-HW. Page numbers are pages of the PDF (printed number + 6). */
const MH={U:p=>`https://evertz.com/resources/manuals/?id=126#page=${p}`,L:p=>'p. '+p,
 /* drive bays: name, state per generation. Pairs from p. 34. */
 BAY:{1:['mirror','mirror','raid','raid','raid','raid','bat',''],2:['raid','raid','raid','raid','','','bat',''],3:['raid','raid','raid','raid','','','','']},
 PAIR:{1:[[1,2],[3,4],[5,6]],2:[[1,2],[3,4]],3:[[1,2],[3,4]]},
 BP:{1:11,2:15,3:19},RP:{1:12,2:16,3:20},SP:{1:[9,10],2:[13,14],3:[17,18]}};
