/* Evertz 3400 series. Page numbers are pages of the PDF (printed number + 10). */
const PO={
 U:p=>`https://evertz.com/resources/manuals/?id=206#page=${p}`,L:p=>'p. '+p,
 /* name, inputs, share of each output in %, highest loss in dB for each share, use, page */
 S:[['3400DS2-4',4,[50,50],{50:4},'Splits four signals, each into two equal outputs.',16],['3400DS4-2',2,[25,25,25,25],{25:8},'Splits two signals, each into four equal outputs.',17],['3400DS8',1,[12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.5],{12.5:11},'Splits one signal into eight equal outputs.',18],
  ['3400MS2-4',4,[95,5],{95:1,5:15},'Taps four signals for measuring. Almost all light goes on.',19],['3400MS2-4-9010',4,[90,10],{90:2,10:16},'Taps four signals for measuring, with some more light for the measuring output.',15],['3400MS4-2',2,[30,30,30,10],{30:6,10:12},'Splits two signals into three equal outputs and one for measuring.',20]],
 /* wavelengths in nm; the plates print the two digits in the middle, 47 for 1470 */
 W:{4:[1510,1530,1550,1570],8:[1470,1490,1510,1530,1550,1570,1590,1610],LB:[1270,1290,1310,1330,1350,1370,1430,1450]},
 loss:{4:4.8,8:5.8,'4+LB':10.6,'8+LB':11.6}
};
