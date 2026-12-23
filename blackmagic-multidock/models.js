/* Blackmagic MultiDock: positions read from Blackmagic's size picture (1324 px = 482.6 mm) and, for the first model, from the photos in the manual (p. 5), brought to the same scale. */
const MD_DOC='https://documents.blackmagicdesign.com/UserManuals/BlackmagicMultiDockManual.pdf',MD_SPEC='https://www.blackmagicdesign.com/products/blackmagicmultidock/techspecs',MD_OLD='https://www.markertek.com/product/bmd-mdock4-tb2/blackmagic-design-multidock-2-rack-mountable-four-disk-docking-station';
const MD_BAYS=[102,386,691,975];
const MD_MODELS=[
 {id:'10g',n:'Blackmagic MultiDock 10G',H:122,L:393,fc:'#2b2e30',rc:'#292c2e',rx:[48,1278],iec:[101.5,65,83,94],usb:[[191,98],[249,98]],sw:[303,94]},
 {id:'tb2',n:'Blackmagic MultiDock',H:122,L:386,fc:'#434a4c',rc:'#474b4d',rx:[80,1247],iec:[128.5,66.5,87,95],tb:[[1124,84.5],[1177,84.5]]}];
