/* HDLink and DVI Extender. Positions in mm. HDLink: drawings on pp. 12, 14 and 17 of the manual (228 mm wide when the BNC connectors have their normal size) and the photos in Blackmagic's HDLink brochure (2010).
   DVI Extender: 2.87 x 3.43 in from the specification sheet, positions from the drawing on p. 4 of its manual. */
const HDL_DOC='https://documents.blackmagicdesign.com/UserManuals/HDLinkManual.pdf',HDL_DOCX='https://documents.blackmagicdesign.com/UserManuals/DVIExtenderManual.pdf',HDL_BRO='https://www.fullcompass.com/common/files/12862-BlackmagicDesignHDLinkSeriesBrochure.pdf',HDL_SPEC='https://www.markertek.com/Attachments/ProductSpecs/BMD-HDLink_Specs.pdf',HDL_SPECX='https://shop.ccisolutions.com/StoreFront/jsp/pdf/sppd-BMD-DVIEXTENDER-extedender.pdf';
const HDL_MODELS=[
 {id:'dvi',n:'HDLink Pro DVI',w:'HDLink Pro',tag:'DVI Digital',line:'3 Gb/s SDI monitoring solution for HD and 2K on DVI or HDMI displays',out:'dvi',led:139,x:[[149.2,'ina','SDI IN A'],[164.9,'inb','SDI IN B'],[180.2,'sdo','SDI OUT']]},
 {id:'dp',n:'HDLink Pro 3D DisplayPort',w:'HDLink Pro 3D',tag:'DisplayPort',line:'3 Gb/s SDI monitoring solution for HD, 2K & 3D',out:'dp',led:191.6,x:[[149.2,'ina','SDI IN A'],[164.9,'inb','SDI IN B'],[180.2,'sdo','SDI OUT']]},
 {id:'fiber',n:'HDLink Optical Fiber',w:'HDLink Optical Fiber',tag:'DVI Digital',line:'3 Gb/s SDI monitoring for DVI/HDMI displays',out:'dvi',led:139,x:[[149.4,'ina','SDI IN'],[165.1,'sdo','SDI OUT']],sfp:183},
 {id:'ext',n:'DVI Extender'}];
