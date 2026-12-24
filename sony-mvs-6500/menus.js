/* Sony MVS-6500 series menus. Source: MVS-6500 System User's Guide. Menu Tree p. 376-395, pages of the text in C. Printed page = PDF page. */
const TOPS=[["M/E-1",[[1,"Key1",0,[[1,"Type","1111"],[2,"Edge","1112"],[3,"Main Mask","1113"],[5,"Processed Key","1115"],[6,"Transition","1116"]]],[2,"Key2",0,[]],[3,"Key3",0,[]],[4,"Key4",0,[]],[5,"Wipe",0,[[1,"Main Pattern","1151"],[4,"Edge/Direction","1154"],[5,"Main Modify","1155"],[7,"Wipe Snapshot","1157"]]],[6,"DME Wipe",0,[[1,"1ch","1161"],[2,"2ch","1162"],[4,"Edge/Direction","1164"],[5,"Modify","1165"],[7,"DME Wipe Snapshot","1167"]]],[7,"Misc",0,[[1,"Transition","1171"],[3,"Key Priority","1173"],[4,"Next Key Priority","1174"],[6,"Clip Transition","1176"],[7,"Snapshot","1177"]]]],[],0],["PGM/PST",[[1,"DSK1",0,[[1,"Type","1411"],[2,"Edge","1412"],[3,"Main Mask","1413"],[5,"Processed Key","1415"],[6,"Transition","1416"]]],[2,"DSK2",0,[]],[3,"DSK3",0,[]],[4,"DSK4",0,[]],[5,"Wipe",0,[[1,"Main Pattern","1451"],[4,"Edge/Direction","1454"],[5,"Main Modify","1455"],[7,"Wipe Snapshot","1457"]]],[6,"DME Wipe",0,[[1,"1ch","1461"],[2,"2ch","1462"],[4,"Edge/Direction","1464"],[5,"Modify","1465"],[7,"DME Wipe Snapshot","1467"]]],[7,"Misc",0,[[1,"Transition","1471"],[3,"Key Priority","1473"],[4,"Next Key Priority","1474"],[6,"Clip Transition","1476"],[7,"Snapshot","1477"]]]],[],0],["Color Bkgd",[[1,"Color Bkgd1","2210",[]],[2,"Color Bkgd2","2220",[]]],[],0],["AUX",[[1,"Aux Bus","2311",[]]],[],0],["Frame Memory",[[1,"Still",0,[[1,"Recall","2511"],[2,"Freeze/Store","2512"],[4,"Animation Record","2514"],[5,"Create Key Frame","2515"]]],[2,"Clip",0,[[1,"Recall","2521"],[2,"Play","2522"],[3,"Record","2523"],[5,"Ancillary Enable","2525"]]],[3,"Reposition/Lock",0,[[1,"Reposition","2531"],[2,"Lock","2532"]]],[4,"File",0,[[1,"Pair Recombination","2541"],[2,"Auto Extraction","2542"],[4,"Move","2544"],[5,"Delete","2545"],[6,"Rename","2546"]]],[5,"Folder","2551",[]],[6,"External Device",0,[[1,"Ext HDD Format","2561"],[2,"Ext HDD Backup/Restore","2562"],[4,"Backup to DDR/VTR","2564"],[5,"Restore from DDR/VTR","2565"]]]],[],0],["Copy/Swap",[[1,"Copy/Swap",0,[[1,"M/E","3111"],[2,"Key","3112"],[3,"Wipe","3113"],[4,"DME Wipe","3114"],[5,"Matte","3115"],[6,"Color","3116"],[7,"DME","3117"]]],[2,"Copy",0,[[1,"Format Converter","3121"]]]],[],0],["Misc",[[1,"Enable",0,[[1,"Port Enable","3211"],[3,"Side Flags","3213"]]],[2,"Safe Title","3221",[]],[3,"Transition",0,[[1,"Key/ME/FTB","3231"],[2,"Aux Mix","3232"]]]],[],0],["Status",[[1,"DME Status","3311",[]]],[],0],["DME",[[1,"Edge",0,[[1,"Border/Crop","4111"],[2,"Beveled Edge","4112"],[3,"Key Border","4113"],[4,"Art Edge","4114"],[5,"Flex/Drop Shadow","4115"],[6,"Wipe Crop","4116"],[7,"Color Mix","4117"]]],[2,"Video Modify",0,[[1,"Defocus/Blur","4121"],[2,"Multi Move","4122"],[3,"Color Modify","4123"],[4,"Mosaic","4124"],[7,"Mask","4127"]]],[3,"Freeze",0,[[1,"Freeze","4131"]]],[4,"Non Linear/Corner Pin",0,[[1,"Non Linear","4141"],[2,"Corner Pinning","4142"]]],[5,"Light/Trail",0,[[1,"Lighting","4151"],[2,"Trail","4152"],[3,"Motion Decay","4153"],[4,"KF Strobe","4154"],[5,"Wind","4155"],[6,"Spot Lighting","4156"]]],[6,"Input/Output",0,[[1,"Bkgd","4161"],[2,"Video/Key","4162"],[3,"Process","4163"],[4,"Graphic","4164"]]],[7,"Enhanced Video Modify",0,[[1,"Sketch","4171"],[2,"Metal","4172"],[3,"Dim & Fade","4173"],[4,"Glow","4174"]]]],[],"4100"],["Global Effect",[[1,"Ch1-Ch2",0,[[1,"Combiner Priority","4211"],[3,"Shadow","4213"]]],[2,"Ch5-Ch8",0,[[1,"Combiner Priority","4221"],[2,"Brick","4222"],[3,"Shadow","4223"],[7,"Combine Gp Select","4227"]]]],[],"4200"],["Router",[[1,"Router Control",0,[[1,"Router Control","5111"]]]],[],0],["Device",[[1,"GPI Timeline",0,[[1,"GPI Timeline","5311"]]],[2,"P-Bus Timeline",0,[[1,"P-Bus Timeline","5321"]]],[3,"DDR/VTR",0,[[1,"Cueup & Play","5331"],[2,"Timeline","5332"],[3,"File List","5333"]]]],[],0],["Macro",[[1,"Register",0,[[2,"Lock","5412"],[3,"Copy","5413"],[6,"Delete","5416"],[7,"Rename","5417"]]],[2,"Attachment","5421",[]],[3,"Menu Macro Register",0,[[1,"Recall & Run","5431"],[2,"Lock","5432"],[3,"Copy","5433"],[6,"Delete","5436"],[7,"Rename","5437"]]],[4,"Timeline",0,[[1,"Timeline","5441"]]]],[],0],["Key Frame",[],[[1,"Time Line","6111"],[3,"Path","6113"],[4,"DME User PGM","6114"],[5,"Timeline Assign","6115"],[7,"Region Select","6117"]],0],["Effect",[[1,"Master Timeline",0,[[1,"Store","6211"],[2,"Lock","6212"],[3,"Copy","6213"],[4,"Move","6214"],[5,"Swap","6215"],[6,"Delete","6216"],[7,"Rename","6217"]]],[2,"Effect 1-99",0,[[1,"Attribute","6221"],[2,"Lock","6222"],[3,"Copy/Merge","6223"],[4,"Move","6224"],[5,"Swap","6225"],[6,"Delete","6226"],[7,"Rename","6227"]]],[3,"User DME Wipe Effect 101-199",0,[[1,"Attribute","6231"],[2,"Lock","6232"],[3,"Copy/Merge","6233"],[4,"Move","6234"],[5,"Swap","6235"],[6,"Delete","6236"],[7,"Rename","6237"]]],[4,"User DME Wipe Effect 201-299",0,[[1,"Attribute","6241"],[2,"Lock","6242"],[3,"Copy/Merge","6243"],[4,"Move","6244"],[5,"Swap","6245"],[6,"Delete","6246"],[7,"Rename","6247"]]],[6,"DEV/PBUS Effect 1-250",0,[[2,"Lock","6262"],[3,"Copy/Merge","6263"],[4,"Move","6264"],[5,"Swap","6265"],[6,"Delete","6266"],[7,"Rename","6267"]]]],[],"6200"],["Snapshot",[[1,"Master Snapshot",0,[[1,"Store","6311"],[2,"Lock","6312"],[3,"Copy","6313"],[4,"Move","6314"],[5,"Swap","6315"],[6,"Delete","6316"],[7,"Rename","6317"]]],[2,"Snapshot",0,[[1,"Attribute","6321"],[2,"Lock","6322"],[3,"Copy","6323"],[4,"Move","6324"],[5,"Swap","6325"],[6,"Delete","6326"],[7,"Rename","6327"]]],[3,"Wipe Snapshot",0,[[2,"Lock","6332"],[3,"Copy","6333"],[4,"Move","6334"],[5,"Swap","6335"],[6,"Delete","6336"],[7,"Rename","6337"]]],[4,"DME Snapshot",0,[[2,"Lock","6342"],[3,"Copy","6343"],[4,"Move","6344"],[5,"Swap","6345"],[6,"Delete","6346"],[7,"Rename","6347"]]],[5,"Key Snapshot",0,[[1,"Attribute","6351"],[2,"Lock","6352"],[3,"Copy","6353"],[4,"Move","6354"],[5,"Swap","6355"],[6,"Delete","6356"],[7,"Rename","6357"]]]],[],"6300"],["Shotbox",[[1,"Register",0,[[1,"Store/Recall","6411"],[2,"Lock","6412"],[3,"Copy","6413"],[4,"Move","6414"],[5,"Swap","6415"],[6,"Delete","6416"],[7,"Rename","6417"]]]],[],0],["File",[[1,"Setup, Init, KMem",0,[[1,"Setup","7111"],[2,"Initial Status","7112"],[3,"Key Memory","7113"],[5,"User Setup","7115"],[6,"Export User Source Name","7116"],[7,"Import User Source Name","7117"]]],[2,"Effect",0,[[1,"Effect 1-99","7121"],[2,"User DME Wipe Effect 101-199","7122"],[3,"User DME Wipe Effect 201-299","7123"],[5,"DEV/PBUS Effect 1-250","7125"]]],[3,"Snapshot",0,[[1,"Snapshot","7131"],[2,"Wipe Snapshot","7132"],[3,"DME Snapshot","7133"],[4,"Key Snapshot","7134"]]],[4,"Shotbox, Macro",0,[[1,"Shotbox","7141"],[2,"Macro","7142"],[3,"Macro Attachment","7143"],[4,"Menu Macro","7144"]]],[5,"Frame Mem",0,[[1,"Frame Memory","7151"],[2,"Frame Memory Folder","7152"],[3,"File Name Data","7153"]]],[6,"All, External File",0,[[1,"All","7161"],[2,"Import/Export","7162"]]],[7,"Configure",0,[[1,"Directory","7171"],[2,"Unit ID Copy","7172"],[3,"Group ID Copy","7173"]]]],[],0],["User Setup",[[1,"Source Patch",0,[[1,"User Source Name","7211"],[2,"Patch Table","7212"]]]],[],0],["Engineering Setup",[[1,"System",0,[[1,"Network Config","7311"],[3,"Format","7313"],[4,"Start Up","7314"],[5,"Initialize","7315"],[6,"Install/Unit Config","7316"],[7,"Maintenance","7317"]]],[2,"Panel",0,[[1,"Config","7321"],[2,"Xpt Assign","7322"],[3,"Router Remote","7323"],[4,"Prefs/Utility","7324"],[5,"Device Interface","7325"],[6,"Operation","7326"],[7,"Maintenance","7327"]]],[3,"Switcher",0,[[1,"Config","7331"],[2,"Input","7332"],[3,"Output","7333"],[4,"Transition","7334"],[5,"Key/Wipe/FM/CCR","7335"],[6,"Link","7336"],[7,"Device Interface","7337"]]],[4,"DME",0,[[1,"Input","7341"],[3,"Output","7343"],[4,"Device Interface","7344"]]],[5,"DCU",0,[[1,"Input Config","7351"],[2,"GPI Input Assign","7352"],[3,"Output Config","7353"],[4,"GPI Output Assign","7354"],[5,"Serial Port Assign","7355"]]],[6,"Router/Tally",0,[[1,"Router","7361"],[2,"Group Tally","7362"],[3,"Wiring","7363"],[4,"Tally Enable","7364"],[5,"Tally Copy","7365"],[6,"Parallel Tally","7366"],[7,"Serial Tally","7367"]]]],[],0],["Diag",[[1,"Error Info",0,[[1,"Error Status","7411"],[2,"Error Log","7412"]]],[3,"System Info",0,[[1,"LAN Status","7431"]]]],[],0]];
const PG={"1111":["Type",2,0,["Key1","Type"],["1111.1","1111.2","1116.2","1111.3","1173"],377,0],"1111.1":["Chroma Adjust",2,0,["Key1","Type","Chroma Adjust"],[],377,"1111"],"1111.2":["Matte Adjust",1,0,["Key1","Type","Matte Adjust"],["1116.2","1116.1"],377,"1111"],"1116.2":["Pattern Select",1,0,["Key1","Transition","Wipe Adjust","Pattern Select"],[],377,"1116.1"],"1116.1":["Wipe Adjust",2,0,["Key1","Transition","Wipe Adjust"],["1116.2"],377,"1116"],"1111.3":["Signal Select",1,0,["Key1","Type","Signal Select"],[],377,"1111"],"1173":["Key Priority",0,0,["Misc","Key Priority"],[],378,0],"1112":["Edge",1,0,["Key1","Edge"],["1112.1","1112.3","1112.4"],377,0],"1112.1":["Matte Adjust",2,0,["Key1","Edge","Matte Adjust"],["1112.2"],377,"1112"],"1112.2":["Mix Ptn Select",1,0,["Key1","Edge","Matte Adjust","Mix Ptn Select"],[],377,"1112.1"],"1112.3":["Zabton Adjust",1,0,["Key1","Edge","Zabton Adjust"],["1116.2","1112.2","1113","1112.1","1116.1"],377,"1112"],"1113":["Main Mask",2,0,["Key1","Main Mask"],["1113.1"],377,0],"1112.4":["Key Delay Mode",1,0,["Key1","Edge","Key Delay Mode"],[],377,"1112"],"1113.1":["Mask Ptn Select",1,0,["Key1","Main Mask","Mask Ptn Select"],[],377,"1113"],"1115":["Processed Key",1,0,["Key1","Processed Key"],["1115.1","1115.2","1115.3","1115.4"],377,0],"1115.1":["Monitor",1,0,["Key1","Processed Key","Monitor"],[],377,"1115"],"1115.2":["Border/Crop",1,0,["Key1","Processed Key","Border/Crop"],[],377,"1115"],"1115.3":["Resizer Process",1,0,["Key1","Processed Key","Resizer Process"],[],377,"1115"],"1115.4":["Enhanced Effect",1,0,["Key1","Processed Key","Enhanced Effect"],[],377,"1115"],"1116":["Transition",2,0,["Key1","Transition"],["1116.1","1116.3"],377,0],"1116.3":["DME Wipe Adjust",1,0,["Key1","Transition","DME Wipe Adjust"],["1116.4","1116.5","1116.7"],377,"1116"],"1116.4":["1ch Pattern Select",1,0,["Key1","Transition","DME Wipe Adjust","1ch Pattern Select"],[],377,"1116.3"],"1116.5":["2ch Pattern Select",1,0,["Key1","Transition","DME Wipe Adjust","2ch Pattern Select"],[],377,"1116.3"],"1116.7":["Remove From Begin",1,0,["Key1","Transition","DME Wipe Adjust","Remove From Begin"],[],377,"1116.3"],"1151":["Main Pattern",1,0,["Wipe","Main Pattern"],[],377,0],"1154":["Edge/Direction",2,0,["Wipe","Edge/Direction"],["1154.1"],377,0],"1154.1":["Matte Adjust",2,0,["Wipe","Edge/Direction","Matte Adjust"],["1154.2"],377,"1154"],"1154.2":["Mix Ptn Select",1,0,["Wipe","Edge/Direction","Matte Adjust","Mix Ptn Select"],[],377,"1154.1"],"1155":["Main Modify",2,0,["Wipe","Main Modify"],[],377,0],"1157":["Wipe Snapshot",0,0,["Wipe","Wipe Snapshot"],["1167"],377,0],"1167":["DME Wipe Snapshot",0,0,["DME Wipe","DME Wipe Snapshot"],["1157"],378,0],"1161":["1ch",1,0,["DME Wipe","1ch"],[],378,0],"1162":["2ch",1,0,["DME Wipe","2ch"],[],378,0],"1164":["Edge/Direction",2,0,["DME Wipe","Edge/Direction"],[],378,0],"1165":["Modify",1,0,["DME Wipe","Modify"],["1165.1"],378,0],"1165.1":["Remove From Begin",1,0,["DME Wipe","Modify","Remove From Begin"],[],378,"1165"],"1171":["Transition",2,0,["Misc","Transition"],["1176"],378,0],"1176":["Clip Transition",1,0,["Misc","Clip Transition"],["1176.1","1171","1177"],378,0],"1176.1":["Clip",1,0,["Misc","Clip Transition","Clip"],[],378,"1176"],"1177":["Snapshot",0,0,["Misc","Snapshot"],[],378,0],"1174":["Next Key Priority",0,0,["Misc","Next Key Priority"],[],378,0],"1411":["Type",2,1,["DSK1","Type"],["1411.1","1411.2","1416.2","1411.3","1473"],379,0],"1411.1":["Chroma Adjust",2,1,["DSK1","Type","Chroma Adjust"],[],379,"1411"],"1411.2":["Matte Adjust",1,1,["DSK1","Type","Matte Adjust"],["1416.2","1416.1"],379,"1411"],"1416.2":["Pattern Select",1,1,["DSK1","Transition","Wipe Adjust","Pattern Select"],[],379,"1416.1"],"1416.1":["Wipe Adjust",2,1,["DSK1","Transition","Wipe Adjust"],["1416.2"],379,"1416"],"1411.3":["Signal Select",1,1,["DSK1","Type","Signal Select"],[],379,"1411"],"1473":["Key Priority",0,1,["Misc","Key Priority"],[],380,0],"1412":["Edge",1,1,["DSK1","Edge"],["1412.1","1412.3","1412.4"],379,0],"1412.1":["Matte Adjust",2,1,["DSK1","Edge","Matte Adjust"],["1412.2"],379,"1412"],"1412.2":["Mix Ptn Select",1,1,["DSK1","Edge","Matte Adjust","Mix Ptn Select"],[],379,"1412.1"],"1412.3":["Zabton Adjust",1,1,["DSK1","Edge","Zabton Adjust"],["1416.2","1412.2","1413","1412.1","1416.1"],379,"1412"],"1413":["Main Mask",2,1,["DSK1","Main Mask"],["1413.1"],379,0],"1412.4":["Key Delay Mode",1,1,["DSK1","Edge","Key Delay Mode"],[],379,"1412"],"1413.1":["Mask Ptn Select",1,1,["DSK1","Main Mask","Mask Ptn Select"],[],379,"1413"],"1415":["Processed Key",1,1,["DSK1","Processed Key"],["1415.1","1415.2","1415.3","1415.4"],379,0],"1415.1":["Monitor",1,1,["DSK1","Processed Key","Monitor"],[],379,"1415"],"1415.2":["Border/Crop",1,1,["DSK1","Processed Key","Border/Crop"],[],379,"1415"],"1415.3":["Resizer Process",1,1,["DSK1","Processed Key","Resizer Process"],[],379,"1415"],"1415.4":["Enhanced Effect",1,1,["DSK1","Processed Key","Enhanced Effect"],[],379,"1415"],"1416":["Transition",2,1,["DSK1","Transition"],["1416.1","1416.3"],379,0],"1416.3":["DME Wipe Adjust",1,1,["DSK1","Transition","DME Wipe Adjust"],["1416.4","1416.5","1416.7"],379,"1416"],"1416.4":["1ch Pattern Select",1,1,["DSK1","Transition","DME Wipe Adjust","1ch Pattern Select"],[],379,"1416.3"],"1416.5":["2ch Pattern Select",1,1,["DSK1","Transition","DME Wipe Adjust","2ch Pattern Select"],[],379,"1416.3"],"1416.7":["Remove From Begin",1,1,["DSK1","Transition","DME Wipe Adjust","Remove From Begin"],[],379,"1416.3"],"1451":["Main Pattern",1,1,["Wipe","Main Pattern"],[],379,0],"1454":["Edge/Direction",2,1,["Wipe","Edge/Direction"],["1454.1"],379,0],"1454.1":["Matte Adjust",2,1,["Wipe","Edge/Direction","Matte Adjust"],["1454.2"],379,"1454"],"1454.2":["Mix Ptn Select",1,1,["Wipe","Edge/Direction","Matte Adjust","Mix Ptn Select"],[],379,"1454.1"],"1455":["Main Modify",2,1,["Wipe","Main Modify"],[],379,0],"1457":["Wipe Snapshot",0,1,["Wipe","Wipe Snapshot"],["1467"],379,0],"1467":["DME Wipe Snapshot",0,1,["DME Wipe","DME Wipe Snapshot"],["1457"],380,0],"1461":["1ch",1,1,["DME Wipe","1ch"],[],380,0],"1462":["2ch",1,1,["DME Wipe","2ch"],[],380,0],"1464":["Edge/Direction",2,1,["DME Wipe","Edge/Direction"],[],380,0],"1465":["Modify",1,1,["DME Wipe","Modify"],["1465.1"],380,0],"1465.1":["Remove From Begin",1,1,["DME Wipe","Modify","Remove From Begin"],[],380,"1465"],"1471":["Transition",2,1,["Misc","Transition"],["1476"],380,0],"1476":["Clip Transition",1,1,["Misc","Clip Transition"],["1476.1","1471","1477"],380,0],"1476.1":["Clip",1,1,["Misc","Clip Transition","Clip"],[],380,"1476"],"1477":["Snapshot",0,1,["Misc","Snapshot"],[],380,0],"1474":["Next Key Priority",0,1,["Misc","Next Key Priority"],[],380,0],"2210":["Color Bkgd1",2,2,["Color Bkgd1"],["2210.1"],380,0],"2210.1":["Mix Ptn Select",1,2,["Color Bkgd1","Mix Ptn Select"],[],380,"2210"],"2220":["Color Bkgd2",2,2,["Color Bkgd2"],["2220.1"],380,0],"2220.1":["Mix Ptn Select",1,2,["Color Bkgd2","Mix Ptn Select"],[],380,"2220"],"2311":["Aux Bus",1,3,["Aux Bus"],[],380,0],"2511":["Recall",0,4,["Still","Recall"],[],381,0],"2512":["Freeze/Store",1,4,["Still","Freeze/Store"],[],381,0],"2514":["Animation Record",0,4,["Still","Animation Record"],[],381,0],"2515":["Create Key Frame",0,4,["Still","Create Key Frame"],[],381,0],"2521":["Recall",0,4,["Clip","Recall"],[],381,0],"2522":["Play",0,4,["Clip","Play"],[],381,0],"2523":["Record",0,4,["Clip","Record"],[],381,0],"2525":["Ancillary Enable",0,4,["Clip","Ancillary Enable"],[],381,0],"2531":["Reposition",1,4,["Reposition/Lock","Reposition"],[],381,0],"2532":["Lock",0,4,["Reposition/Lock","Lock"],[],381,0],"2541":["Pair Recombination",0,4,["File","Pair Recombination"],["2511","2521"],381,0],"2542":["Auto Extraction",0,4,["File","Auto Extraction"],[],381,0],"2544":["Move",0,4,["File","Move"],[],381,0],"2545":["Delete",0,4,["File","Delete"],[],381,0],"2546":["Rename",0,4,["File","Rename"],[],381,0],"2551":["Folder",0,4,["Folder"],[],381,0],"2561":["Ext HDD Format",0,4,["External Device","Ext HDD Format"],[],381,0],"2562":["Ext HDD Backup/Restore",0,4,["External Device","Ext HDD Backup/Restore"],[],381,0],"2564":["Backup to DDR/VTR",0,4,["External Device","Backup to DDR/VTR"],["7153"],381,0],"7153":["File Name Data",0,17,["Frame Mem","File Name Data"],["7153.1"],390,0],"2565":["Restore from DDR/VTR",0,4,["External Device","Restore from DDR/VTR"],["7153"],381,0],"3111":["M/E",0,5,["Copy/Swap","M/E"],[],381,0],"3112":["Key",0,5,["Copy/Swap","Key"],[],381,0],"3113":["Wipe",0,5,["Copy/Swap","Wipe"],[],381,0],"3114":["DME Wipe",0,5,["Copy/Swap","DME Wipe"],[],381,0],"3115":["Matte",0,5,["Copy/Swap","Matte"],[],381,0],"3116":["Color",0,5,["Copy/Swap","Color"],[],381,0],"3117":["DME",0,5,["Copy/Swap","DME"],[],381,0],"3121":["Format Converter",0,5,["Copy","Format Converter"],[],381,0],"3211":["Port Enable",0,6,["Enable","Port Enable"],[],382,0],"3213":["Side Flags",0,6,["Enable","Side Flags"],["7331.7","7322.10"],382,0],"7331.7":["Side Flags",0,19,["Switcher","Config","Side Flags"],["3213","7322.10"],393,"7331"],"7322.10":["Side Flags Button Assign",0,19,["Panel","Xpt Assign","Side Flags Button Assign"],[],392,"7322"],"3221":["Safe Title",0,6,["Safe Title"],[],382,0],"3231":["Key/ME/FTB",0,6,["Transition","Key/ME/FTB"],[],382,0],"3232":["Aux Mix",0,6,["Transition","Aux Mix"],[],382,0],"3311":["DME Status",0,7,["DME Status"],[],382,0],"4100":["Status",0,8,["Status"],[],382,0],"4111":["Border/Crop",1,8,["Edge","Border/Crop"],[],382,0],"4112":["Beveled Edge",1,8,["Edge","Beveled Edge"],[],382,0],"4113":["Key Border",1,8,["Edge","Key Border"],[],382,0],"4114":["Art Edge",1,8,["Edge","Art Edge"],[],382,0],"4115":["Flex/Drop Shadow",1,8,["Edge","Flex/Drop Shadow"],[],382,0],"4116":["Wipe Crop",1,8,["Edge","Wipe Crop"],["4116.1"],382,0],"4116.1":["Pattern Select",1,8,["Edge","Wipe Crop","Pattern Select"],[],382,"4116"],"4117":["Color Mix",1,8,["Edge","Color Mix"],["4117.1"],382,0],"4117.1":["Mix Pattern Select",1,8,["Edge","Color Mix","Mix Pattern Select"],[],382,"4117"],"4121":["Defocus/Blur",1,8,["Video Modify","Defocus/Blur"],["4127"],382,0],"4127":["Mask",1,8,["Video Modify","Mask"],[],382,0],"4122":["Multi Move",1,8,["Video Modify","Multi Move"],[],382,0],"4123":["Color Modify",1,8,["Video Modify","Color Modify"],["4127"],382,0],"4124":["Mosaic",1,8,["Video Modify","Mosaic"],["4127"],382,0],"4131":["Freeze",1,8,["Freeze","Freeze"],[],382,0],"4141":["Non Linear",1,8,["Non Linear/Corner","Non Linear"],["4141.1","4141.2","4141.3","4141.4","4141.5","4141.7","4141.8","4141.9","4141.10","4141.11","4141.12","4141.13","4141.14","4141.15","4141.16","4141.17","4141.18","4141.19","4141.20","4141.21","4141.22","4141.25","4141.26","4141.27","4141.28"],383,0],"4141.1":["Wave",1,8,["Non Linear/Corner","Non Linear","Wave"],[],383,"4141"],"4141.2":["Mosaic Glass",1,8,["Non Linear/Corner","Non Linear","Mosaic Glass"],[],383,"4141"],"4141.3":["Flag",1,8,["Non Linear/Corner","Non Linear","Flag"],[],383,"4141"],"4141.4":["Twist",1,8,["Non Linear/Corner","Non Linear","Twist"],[],383,"4141"],"4141.5":["Ripple",1,8,["Non Linear/Corner","Non Linear","Ripple"],[],383,"4141"],"4141.7":["Rings",1,8,["Non Linear/Corner","Non Linear","Rings"],[],383,"4141"],"4141.8":["Broken Glass",1,8,["Non Linear/Corner","Non Linear","Broken Glass"],[],383,"4141"],"4141.9":["Flying Bars",1,8,["Non Linear/Corner","Non Linear","Flying Bars"],[],383,"4141"],"4141.10":["Blind",1,8,["Non Linear/Corner","Non Linear","Blind"],[],383,"4141"],"4141.11":["Split",1,8,["Non Linear/Corner","Non Linear","Split"],[],383,"4141"],"4141.12":["Split Slide",1,8,["Non Linear/Corner","Non Linear","Split Slide"],[],383,"4141"],"4141.13":["Mirror",1,8,["Non Linear/Corner","Non Linear","Mirror"],[],383,"4141"],"4141.14":["Multi Mirror",1,8,["Non Linear/Corner","Non Linear","Multi Mirror"],[],383,"4141"],"4141.15":["Kaleidoscope",1,8,["Non Linear/Corner","Non Linear","Kaleidoscope"],[],383,"4141"],"4141.16":["Lens",1,8,["Non Linear/Corner","Non Linear","Lens"],[],383,"4141"],"4141.17":["Circle",1,8,["Non Linear/Corner","Non Linear","Circle"],[],383,"4141"],"4141.18":["Panorama",1,8,["Non Linear/Corner","Non Linear","Panorama"],[],383,"4141"],"4141.19":["Page Turn",1,8,["Non Linear/Corner","Non Linear","Page Turn"],[],383,"4141"],"4141.20":["Roll",1,8,["Non Linear/Corner","Non Linear","Roll"],[],383,"4141"],"4141.21":["Cylinder",1,8,["Non Linear/Corner","Non Linear","Cylinder"],[],383,"4141"],"4141.22":["Sphere",1,8,["Non Linear/Corner","Non Linear","Sphere"],[],383,"4141"],"4141.25":["Explosion",1,8,["Non Linear/Corner","Non Linear","Explosion"],[],383,"4141"],"4141.26":["Swirl",1,8,["Non Linear/Corner","Non Linear","Swirl"],[],383,"4141"],"4141.27":["Melt",1,8,["Non Linear/Corner","Non Linear","Melt"],[],383,"4141"],"4141.28":["Character Trail",1,8,["Non Linear/Corner","Non Linear","Character Trail"],[],383,"4141"],"4142":["Corner Pinning",1,8,["Non Linear/Corner Pin","Corner Pinning"],["4111","4211","4221"],383,0],"4211":["Combiner Priority",1,9,["Ch1-Ch2","Combiner Priority"],[],384,0],"4221":["Combiner Priority",1,9,["Ch5-Ch8","Combiner Priority"],[],384,0],"4151":["Lighting",1,8,["Light/Trail","Lighting"],[],384,0],"4152":["Trail",1,8,["Light/Trail","Trail"],["4117"],384,0],"4153":["Motion Decay",1,8,["Light/Trail","Motion Decay"],[],384,0],"4154":["KF Strobe",1,8,["Light/Trail","KF Strobe"],[],384,0],"4155":["Wind",1,8,["Light/Trail","Wind"],["4117"],384,0],"4156":["Spot Lighting",1,8,["Light/Trail","Spot Lighting"],["4156.1","4156.2","4156.3","4156.5","4156.7"],384,0],"4156.1":["Texture Ptn Select",1,8,["Light/Trail","Spot Lighting","Texture Ptn Select"],[],384,"4156"],"4156.2":["Copy/Swap",1,8,["Light/Trail","Spot Lighting","Copy/Swap"],[],384,"4156"],"4156.3":["Light1",1,8,["Light/Trail","Spot Lighting","Light1"],["4156.4"],384,"4156"],"4156.4":["Light Color Adjust",1,8,["Light/Trail","Spot Lighting","Light1","Light Color Adjust"],[],384,"4156.3"],"4156.5":["Light2",1,8,["Light/Trail","Spot Lighting","Light2"],["4156.6"],384,"4156"],"4156.6":["Light Color Adjust",1,8,["Light/Trail","Spot Lighting","Light2","Light Color Adjust"],[],384,"4156.5"],"4156.7":["Light3",1,8,["Light/Trail","Spot Lighting","Light3"],["4156.8"],384,"4156"],"4156.8":["Light Color Adjust",1,8,["Light/Trail","Spot Lighting","Light3","Light Color Adjust"],[],384,"4156.7"],"4161":["Bkgd",1,8,["Input/Output","Bkgd"],["4117"],384,0],"4162":["Video/Key",1,8,["Input/Output","Video/Key"],[],384,0],"4163":["Process",1,8,["Input/Output","Process"],[],384,0],"4164":["Graphic",1,8,["Input/Output","Graphic"],[],384,0],"4171":["Sketch",1,8,["Enhanced Video","Sketch"],["4127"],384,0],"4172":["Metal",1,8,["Enhanced Video Modify","Metal"],["4127"],384,0],"4173":["Dim & Fade",1,8,["Enhanced Video Modify","Dim & Fade"],[],384,0],"4174":["Glow",1,8,["Enhanced Video Modify","Glow"],["4127"],384,0],"4200":["Status",0,9,["Status"],[],384,0],"4213":["Shadow",1,9,["Ch1-Ch2","Shadow"],[],384,0],"4222":["Brick",1,9,["Ch5-Ch8","Brick"],[],384,0],"4223":["Shadow",1,9,["Ch5-Ch8","Shadow"],[],384,0],"4227":["Combine Gp Select",0,9,["Ch5-Ch8","Combine Gp Select"],[],384,0],"5111":["Router Control",0,10,["Router Control","Router Control"],["5111.1"],385,0],"5111.1":["Change Xpt",0,10,["Router Control","Router Control","Change Xpt"],[],385,"5111"],"5311":["GPI Timeline",0,11,["GPI Timeline","GPI Timeline"],["5311.1"],385,0],"5311.1":["Rewind Action",0,11,["GPI Timeline","GPI Timeline","Rewind Action"],[],385,"5311"],"5321":["P-Bus Timeline",0,11,["P-Bus Timeline","P-Bus Timeline"],["5321.1"],385,0],"5321.1":["Rewind Action",0,11,["P-Bus Timeline","P-Bus Timeline","Rewind Action"],[],385,"5321"],"5331":["Cueup & Play",0,11,["DDR/VTR","Cueup & Play"],[],385,0],"5332":["Timeline",0,11,["DDR/VTR","Timeline"],["5332.1"],385,0],"5332.1":["Rewind Action",0,11,["DDR/VTR","Timeline","Rewind Action"],[],385,"5332"],"5333":["File List",0,11,["DDR/VTR","File List"],[],385,0],"5412":["Lock",0,12,["Register","Lock"],["7142.2","7142.3"],385,0],"7142.2":["On Line Edit",0,17,["Shotbox, Macro","Macro","File Edit","On Line Edit"],[],389,"7142.1"],"7142.3":["Off Line Edit",0,17,["Shotbox, Macro","Macro","File Edit","Off Line Edit"],[],389,"7142.1"],"5413":["Copy",0,12,["Register","Copy"],[],385,0],"5416":["Delete",0,12,["Register","Delete"],["7142.2","7142.3"],385,0],"5417":["Rename",0,12,["Register","Rename"],["7142.2","7142.3"],385,0],"5421":["Attachment",0,12,["Attachment"],[],385,0],"5431":["Recall & Run",0,12,["Menu Macro","Recall & Run"],["7144.2"],385,0],"7144.2":["Menu Macro Edit",0,17,["Shotbox, Macro","Menu Macro","File Edit","Menu Macro Edit"],[],389,"7144.1"],"5432":["Lock",0,12,["Menu Macro Register","Lock"],["7144.2"],385,0],"5433":["Copy",0,12,["Menu Macro Register","Copy"],[],385,0],"5436":["Delete",0,12,["Menu Macro Register","Delete"],["7144.2"],385,0],"5437":["Rename",0,12,["Menu Macro Register","Rename"],["7144.2"],385,0],"5441":["Timeline",0,12,["Timeline","Timeline"],["5441.1"],385,0],"5441.1":["Rewind Action",0,12,["Timeline","Timeline","Rewind Action"],[],385,"5441"],"6111":["Time Line",0,13,["Time Line"],[],386,0],"6113":["Path",1,13,["Path"],["6113.1","6113.4","6113.5","6113.6","6113.7","6113.8","6113.9","6113.10","6113.11","6113.12","6113.13","6113.14","6113.15","6113.16"],386,0],"6113.1":["M/E-1",1,13,["Path","M/E-1"],[],386,"6113"],"6113.4":["P/P",1,13,["Path","P/P"],[],386,"6113"],"6113.5":["User1",1,13,["Path","User1"],[],386,"6113"],"6113.6":["User2",1,13,["Path","User2"],[],386,"6113"],"6113.7":["User3",1,13,["Path","User3"],[],386,"6113"],"6113.8":["User4",1,13,["Path","User4"],[],386,"6113"],"6113.9":["User5",1,13,["Path","User5"],[],386,"6113"],"6113.10":["User6",1,13,["Path","User6"],[],386,"6113"],"6113.11":["User7",1,13,["Path","User7"],[],386,"6113"],"6113.12":["User8",1,13,["Path","User8"],[],386,"6113"],"6113.13":["DME 3D Trans Local",1,13,["Path","DME 3D Trans Local"],[],386,"6113"],"6113.14":["DME 3D Trans Global",1,13,["Path","DME 3D Trans Global"],[],386,"6113"],"6113.15":["DME Effect",1,13,["Path","DME Effect"],[],386,"6113"],"6113.16":["DME Global Effect",1,13,["Path","DME Global Effect"],[],386,"6113"],"6114":["DME User PGM",0,13,["DME User PGM"],[],386,0],"6115":["Timeline Assign",0,13,["Timeline Assign"],[],386,0],"6117":["Region Select",0,13,["Region Select"],["7321.7"],386,0],"7321.7":["Region Button Assign",0,19,["Panel","Config","Region Button Assign"],[],391,"7321"],"6200":["Status",0,14,["Status"],[],386,0],"6211":["Store",0,14,["Master Timeline","Store"],["6211.1"],386,0],"6211.1":["Edit",0,14,["Master Timeline","Store","Edit"],[],386,"6211"],"6212":["Lock",0,14,["Master Timeline","Lock"],[],386,0],"6213":["Copy",0,14,["Master Timeline","Copy"],[],386,0],"6214":["Move",0,14,["Master Timeline","Move"],[],386,0],"6215":["Swap",0,14,["Master Timeline","Swap"],[],386,0],"6216":["Delete",0,14,["Master Timeline","Delete"],[],386,0],"6217":["Rename",0,14,["Master Timeline","Rename"],[],386,0],"6221":["Attribute",0,14,["Effect 1-99","Attribute"],[],386,0],"6222":["Lock",0,14,["Effect 1-99","Lock"],[],386,0],"6223":["Copy/Merge",0,14,["Effect 1-99","Copy/Merge"],[],386,0],"6224":["Move",0,14,["Effect 1-99","Move"],[],386,0],"6225":["Swap",0,14,["Effect 1-99","Swap"],[],386,0],"6226":["Delete",0,14,["Effect 1-99","Delete"],[],386,0],"6227":["Rename",0,14,["Effect 1-99","Rename"],[],386,0],"6231":["Attribute",0,14,["User DME Wipe","Attribute"],[],387,0],"6232":["Lock",0,14,["User DME Wipe Effect 101-199","Lock"],[],387,0],"6233":["Copy/Merge",0,14,["User DME Wipe Effect 101-199","Copy/Merge"],[],387,0],"6234":["Move",0,14,["User DME Wipe Effect 101-199","Move"],[],387,0],"6235":["Swap",0,14,["User DME Wipe Effect 101-199","Swap"],[],387,0],"6236":["Delete",0,14,["User DME Wipe Effect 101-199","Delete"],[],387,0],"6237":["Rename",0,14,["User DME Wipe Effect 101-199","Rename"],[],387,0],"6241":["Attribute",0,14,["User DME Wipe","Attribute"],[],387,0],"6242":["Lock",0,14,["User DME Wipe Effect 201-299","Lock"],[],387,0],"6243":["Copy/Merge",0,14,["User DME Wipe Effect 201-299","Copy/Merge"],[],387,0],"6244":["Move",0,14,["User DME Wipe Effect 201-299","Move"],[],387,0],"6245":["Swap",0,14,["User DME Wipe Effect 201-299","Swap"],[],387,0],"6246":["Delete",0,14,["User DME Wipe Effect 201-299","Delete"],[],387,0],"6247":["Rename",0,14,["User DME Wipe Effect 201-299","Rename"],[],387,0],"6262":["Lock",0,14,["DEV/PBUS Effect","Lock"],[],387,0],"6263":["Copy/Merge",0,14,["DEV/PBUS Effect 1-250","Copy/Merge"],[],387,0],"6264":["Move",0,14,["DEV/PBUS Effect 1-250","Move"],[],387,0],"6265":["Swap",0,14,["DEV/PBUS Effect 1-250","Swap"],[],387,0],"6266":["Delete",0,14,["DEV/PBUS Effect 1-250","Delete"],[],387,0],"6267":["Rename",0,14,["DEV/PBUS Effect 1-250","Rename"],[],387,0],"6300":["Status",0,15,["Status"],[],387,0],"6311":["Store",0,15,["Master Snapshot","Store"],["6311.1"],387,0],"6311.1":["Edit",0,15,["Master Snapshot","Store","Edit"],[],387,"6311"],"6312":["Lock",0,15,["Master Snapshot","Lock"],[],387,0],"6313":["Copy",0,15,["Master Snapshot","Copy"],[],387,0],"6314":["Move",0,15,["Master Snapshot","Move"],[],387,0],"6315":["Swap",0,15,["Master Snapshot","Swap"],[],387,0],"6316":["Delete",0,15,["Master Snapshot","Delete"],[],387,0],"6317":["Rename",0,15,["Master Snapshot","Rename"],[],387,0],"6321":["Attribute",0,15,["Snapshot","Attribute"],["6321.1","6321.2"],387,0],"6321.1":["Xpt Hold",0,15,["Snapshot","Attribute","Xpt Hold"],[],387,"6321"],"6321.2":["Clip Event",0,15,["Snapshot","Attribute","Clip Event"],["2522"],387,"6321"],"6322":["Lock",0,15,["Snapshot","Lock"],[],387,0],"6323":["Copy",0,15,["Snapshot","Copy"],[],387,0],"6324":["Move",0,15,["Snapshot","Move"],[],387,0],"6325":["Swap",0,15,["Snapshot","Swap"],[],387,0],"6326":["Delete",0,15,["Snapshot","Delete"],[],387,0],"6327":["Rename",0,15,["Snapshot","Rename"],[],387,0],"6332":["Lock",0,15,["Wipe Snapshot","Lock"],[],388,0],"6333":["Copy",0,15,["Wipe Snapshot","Copy"],[],388,0],"6334":["Move",0,15,["Wipe Snapshot","Move"],[],388,0],"6335":["Swap",0,15,["Wipe Snapshot","Swap"],[],388,0],"6336":["Delete",0,15,["Wipe Snapshot","Delete"],[],388,0],"6337":["Rename",0,15,["Wipe Snapshot","Rename"],[],388,0],"6342":["Lock",0,15,["DME Snapshot","Lock"],[],388,0],"6343":["Copy",0,15,["DME Snapshot","Copy"],[],388,0],"6344":["Move",0,15,["DME Snapshot","Move"],[],388,0],"6345":["Swap",0,15,["DME Snapshot","Swap"],[],388,0],"6346":["Delete",0,15,["DME Snapshot","Delete"],[],388,0],"6347":["Rename",0,15,["DME Snapshot","Rename"],[],388,0],"6351":["Attribute",0,15,["Key Snapshot","Attribute"],[],388,0],"6352":["Lock",0,15,["Key Snapshot","Lock"],[],388,0],"6353":["Copy",0,15,["Key Snapshot","Copy"],[],388,0],"6354":["Move",0,15,["Key Snapshot","Move"],[],388,0],"6355":["Swap",0,15,["Key Snapshot","Swap"],[],388,0],"6356":["Delete",0,15,["Key Snapshot","Delete"],[],388,0],"6357":["Rename",0,15,["Key Snapshot","Rename"],[],388,0],"6411":["Store/Recall",0,16,["Register","Store/Recall"],["6411.1"],388,0],"6411.1":["Edit",0,16,["Register","Store/Recall","Edit"],[],388,"6411"],"6412":["Lock",0,16,["Register","Lock"],[],388,0],"6413":["Copy",0,16,["Register","Copy"],[],388,0],"6414":["Move",0,16,["Register","Move"],[],388,0],"6415":["Swap",0,16,["Register","Swap"],[],388,0],"6416":["Delete",0,16,["Register","Delete"],[],388,0],"6417":["Rename",0,16,["Register","Rename"],[],388,0],"7111":["Setup",0,17,["Setup, Init, KMem","Setup"],["7111.1"],389,0],"7111.1":["File Edit",0,17,["Setup, Init, KMem","Setup","File Edit"],[],389,"7111"],"7112":["Initial Status",0,17,["Setup, Init, KMem","Initial Status"],["7112.1"],389,0],"7112.1":["File Edit",0,17,["Setup, Init, KMem","Initial Status","File Edit"],[],389,"7112"],"7113":["Key Memory",0,17,["Setup, Init, KMem","Key Memory"],["7113.1"],389,0],"7113.1":["File Edit",0,17,["Setup, Init, KMem","Key Memory","File Edit"],[],389,"7113"],"7115":["User Setup",0,17,["Setup, Init, KMem","User Setup"],["7115.1"],389,0],"7115.1":["File Edit",0,17,["Setup, Init, KMem","User Setup","File Edit"],[],389,"7115"],"7116":["Export User Source Name",0,17,["Setup, Init, KMem","Export User Source Name"],["7116.1"],389,0],"7116.1":["File Edit",0,17,["Setup, Init, KMem","Export User Source Name","File Edit"],[],389,"7116"],"7117":["Import User Source Name",0,17,["Setup, Init, KMem","Import User Source Name"],["7117.1"],389,0],"7117.1":["File Edit",0,17,["Setup, Init, KMem","Import User Source Name","File Edit"],[],389,"7117"],"7121":["Effect 1-99",0,17,["Effect","Effect 1-99"],["7121.1"],389,0],"7121.1":["File Edit",0,17,["Effect","Effect 1-99","File Edit"],[],389,"7121"],"7122":["User DME Wipe Effect 101-199",0,17,["Effect","User DME Wipe Effect 101-199"],["7122.1"],389,0],"7122.1":["File Edit",0,17,["Effect","User DME Wipe Effect 101-199","File Edit"],[],389,"7122"],"7123":["User DME Wipe Effect 201-299",0,17,["Effect","User DME Wipe Effect 201-299"],["7123.1"],389,0],"7123.1":["File Edit",0,17,["Effect","User DME Wipe Effect 201-299","File Edit"],[],389,"7123"],"7125":["DEV/PBUS Effect 1-250",0,17,["Effect","DEV/PBUS Effect 1-250"],["7125.1"],389,0],"7125.1":["File Edit",0,17,["Effect","DEV/PBUS Effect 1-250","File Edit"],[],389,"7125"],"7131":["Snapshot",0,17,["Snapshot","Snapshot"],["7131.1"],389,0],"7131.1":["File Edit",0,17,["Snapshot","Snapshot","File Edit"],[],389,"7131"],"7132":["Wipe Snapshot",0,17,["Snapshot","Wipe Snapshot"],["7132.1"],389,0],"7132.1":["File Edit",0,17,["Snapshot","Wipe Snapshot","File Edit"],[],389,"7132"],"7133":["DME Snapshot",0,17,["Snapshot","DME Snapshot"],["7133.1"],389,0],"7133.1":["File Edit",0,17,["Snapshot","DME Snapshot","File Edit"],[],389,"7133"],"7134":["Key Snapshot",0,17,["Snapshot","Key Snapshot"],["7134.1"],389,0],"7134.1":["File Edit",0,17,["Snapshot","Key Snapshot","File Edit"],[],389,"7134"],"7141":["Shotbox",0,17,["Shotbox, Macro","Shotbox"],["7141.1"],389,0],"7141.1":["File Edit",0,17,["Shotbox, Macro","Shotbox","File Edit"],[],389,"7141"],"7142":["Macro",0,17,["Shotbox, Macro","Macro"],["7142.1"],389,0],"7142.1":["File Edit",0,17,["Shotbox, Macro","Macro","File Edit"],["7142.2","7142.3"],389,"7142"],"7143":["Macro Attachment",0,17,["Shotbox, Macro","Macro Attachment"],["7143.1"],389,0],"7143.1":["File Edit",0,17,["Shotbox, Macro","Macro Attachment","File Edit"],[],389,"7143"],"7144":["Menu Macro",0,17,["Shotbox, Macro","Menu Macro"],["7144.1"],389,0],"7144.1":["File Edit",0,17,["Shotbox, Macro","Menu Macro","File Edit"],["7144.2"],389,"7144"],"7151":["Frame Memory",0,17,["Frame Mem","Frame Memory"],["7151.1"],390,0],"7151.1":["File Edit",0,17,["Frame Mem","Frame Memory","File Edit"],[],390,"7151"],"7152":["Frame Memory Folder",0,17,["Frame Mem","Frame Memory Folder"],[],390,0],"7153.1":["File Edit",0,17,["Frame Mem","File Name Data","File Edit"],[],390,"7153"],"7161":["All",0,17,["All, External File","All"],[],390,0],"7162":["Import/Export",0,17,["All, External File","Import/Export"],[],390,0],"7171":["Directory",0,17,["Configure","Directory"],[],390,0],"7172":["Unit ID Copy",0,17,["Configure","Unit ID Copy"],[],390,0],"7173":["Group ID Copy",0,17,["Configure","Group ID Copy"],[],390,0],"7211":["User Source Name",0,18,["Source Patch","User Source Name"],["7116"],390,0],"7212":["Patch Table",0,18,["Source Patch","Patch Table"],["7212.1","7117","7121","7131","7134","7161"],390,0],"7212.1":["Patch Table Assign",0,18,["Source Patch","Patch Table","Patch Table Assign"],[],390,"7212"],"7311":["Network Config",0,19,["System","Network Config"],[],391,0],"7313":["Format",0,19,["System","Format"],["7313.1","7313.4"],391,0],"7313.1":["Aspect",0,19,["System","Format","Aspect"],["7313.2","7313.3"],391,"7313"],"7313.2":["Switcher Aspect",0,19,["System","Format","Aspect","Switcher Aspect"],[],391,"7313.1"],"7313.3":["DME Aspect",0,19,["System","Format","Aspect","DME Aspect"],[],391,"7313.1"],"7313.4":["Format Converter",0,19,["System","Format","Format Converter"],[],391,"7313"],"7314":["Start Up",0,19,["System","Start Up"],[],391,0],"7315":["Initialize",0,19,["System","Initialize"],[],391,0],"7316":["Install/Unit Config",0,19,["System","Install/Unit Config"],["7316.1","7316.6","7316.8","7316.9","7316.10"],391,0],"7316.1":["Detail Information",0,19,["System","Install/Unit Config","Detail Information"],[],391,"7316"],"7316.6":["License",0,19,["System","Install/Unit Config","License"],["7316.7"],391,"7316"],"7316.7":["License Management",0,19,["System","Install/Unit Config","License","License Management"],[],391,"7316.6"],"7316.8":["Unit Config",0,19,["System","Install/Unit Config","Unit Config"],[],391,"7316"],"7316.9":["Texture Package",0,19,["System","Install/Unit Config","Texture Package"],[],391,"7316"],"7316.10":["Install",0,19,["System","Install/Unit Config","Install"],[],391,"7316"],"7317":["Maintenance",0,19,["System","Maintenance"],["7317.1","7317.2"],391,0],"7317.1":["Setup Operation Lock",0,19,["System","Maintenance","Setup Operation Lock"],[],391,"7317"],"7317.2":["File Load Lock",0,19,["System","Maintenance","File Load Lock"],[],391,"7317"],"7321":["Config",0,19,["Panel","Config"],["7321.2","7321.3","7321.7","7321.9","7321.17","7321.18","7321.19","7321.20","7321.27","7321.31"],391,0],"7321.2":["Key Trans Link",0,19,["Panel","Config","Key Trans Link"],[],391,"7321"],"7321.3":["External Bus Link",0,19,["Panel","Config","External Bus Link"],["7321.4","7321.6"],391,"7321"],"7321.4":["Link Matrix Adjust",0,19,["Panel","Config","External Bus Link","Link Matrix Adjust"],["7321.5"],391,"7321.3"],"7321.5":["Link Table Adjust",0,19,["Panel","Config","External Bus Link","Link Matrix Adjust","Link Table Adjust"],[],391,"7321.4"],"7321.6":["Link Bus Adjust",0,19,["Panel","Config","External Bus Link","Link Bus Adjust"],[],391,"7321.3"],"7321.9":["Transition Module",0,19,["Panel","Config","Transition Module"],[],391,"7321"],"7321.17":["Trackball Module",0,19,["Panel","Config","Trackball Module"],[],391,"7321"],"7321.18":["Util Bus/Key Inhibit",0,19,["Panel","Config","Util Bus/Key Inhibit"],[],391,"7321"],"7321.19":["Menu Panel",0,19,["Panel","Config","Menu Panel"],[],391,"7321"],"7321.20":["Multi Function Module",0,19,["Panel","Config","Multi Function Module"],["7321.21","7321.22","7321.23"],391,"7321"],"7321.21":["Mode Sel Assign",0,19,["Panel","Config","Multi Function Module","Mode Sel Assign"],[],391,"7321.20"],"7321.22":["Eff Edit Assign",0,19,["Panel","Config","Multi Function Module","Eff Edit Assign"],[],391,"7321.20"],"7321.23":["Macro Edit Assign",0,19,["Panel","Config","Multi Function Module","Macro Edit Assign"],[],391,"7321.20"],"7321.27":["TB Module DME Ch Inhibit",0,19,["Panel","Config","TB Module DME Ch Inhibit"],[],391,"7321"],"7321.31":["Trackball User Setting",0,19,["Panel","Config","Trackball User Setting"],[],391,"7321"],"7322":["Xpt Assign",0,19,["Panel","Xpt Assign"],["7322.1","7322.5","7322.6","7322.8","7322.9","7322.10","7322.11"],392,0],"7322.1":["Table Button Assign",0,19,["Panel","Xpt Assign","Table Button Assign"],["7322.5","7322.6"],392,"7322"],"7322.5":["Main, V/K Pair Assign",0,19,["Panel","Xpt Assign","Table Button Assign","Main, V/K Pair Assign"],[],392,"7322.1"],"7322.6":["Src Name/Src Color",0,19,["Panel","Xpt Assign","Table Button Assign","Src Name/Src Color"],["7322.12"],392,"7322.1"],"7322.12":["User Color Select",0,19,["Panel","Xpt Assign","Table Button Assign","Src Name/Src Color","User Color Select"],[],392,"7322.6"],"7322.8":["Table Copy",0,19,["Panel","Xpt Assign","Table Copy"],[],392,"7322"],"7322.9":["Name Export",0,19,["Panel","Xpt Assign","Name Export"],[],392,"7322"],"7322.11":["Mixer Xpt Assign",0,19,["Panel","Xpt Assign","Mixer Xpt Assign"],["7322.5"],392,"7322"],"7323":["Router Remote",0,19,["Panel","Router Remote"],["7323.1"],392,0],"7323.1":["RTR Mode Setting",0,19,["Panel","Router Remote","RTR Mode Setting"],["7323.3","7323.4"],392,"7323"],"7323.3":["Table Assign",0,19,["Panel","Router Remote","RTR Mode Setting","Table Assign"],[],392,"7323.1"],"7323.4":["Level Button Assign",0,19,["Panel","Router Remote","RTR Mode Setting","Level Button Assign"],[],392,"7323.1"],"7324":["Prefs/Utility",0,19,["Panel","Prefs/Utility"],["7324.2"],392,0],"7324.2":["Xpt Module Src/Reg Btn Assign",0,19,["Panel","Prefs/Utility","Xpt Module Src/Reg Btn Assign"],[],392,"7324"],"7325":["Device Interface",0,19,["Panel","Device Interface"],["7325.1","7325.3","7325.4","7325.5","7325.12"],392,0],"7325.1":["GPI Input",0,19,["Panel","Device Interface","GPI Input"],["7325.2"],392,"7325"],"7325.2":["H/L Set",0,19,["Panel","Device Interface","GPI Input","H/L Set"],[],392,"7325.1"],"7325.3":["GPI Output",0,19,["Panel","Device Interface","GPI Output"],[],392,"7325"],"7325.4":["Device Assign",0,19,["Panel","Device Interface","Device Assign"],[],392,"7325"],"7325.5":["Serial Port Assign",0,19,["Panel","Device Interface","Serial Port Assign"],["7325.6","7325.7","7325.9","7325.10","7325.11","7325.4"],392,"7325"],"7325.6":["P-Bus Setting",0,19,["Panel","Device Interface","Serial Port Assign","P-Bus Setting"],[],392,"7325.5"],"7325.7":["VTR Setting",0,19,["Panel","Device Interface","Serial Port Assign","VTR Setting"],[],392,"7325.5"],"7325.9":["DDR VDCP Setting",0,19,["Panel","Device Interface","Serial Port Assign","DDR VDCP Setting"],[],392,"7325.5"],"7325.10":["Extend VTR Setting",0,19,["Panel","Device Interface","Serial Port Assign","Extend VTR Setting"],[],392,"7325.5"],"7325.11":["Simple VDCP Setting",0,19,["Panel","Device Interface","Serial Port Assign","Simple VDCP Setting"],[],392,"7325.5"],"7325.12":["Tally/GPI Output Config",0,19,["Panel","Device Interface","Tally/GPI Output Config"],[],392,"7325"],"7326":["Operation",0,19,["Panel","Operation"],["7326.2","7326.3","7326.4","7326.5","7326.6","7326.9","7326.13"],392,0],"7326.2":["Effect Mode",0,19,["Panel","Operation","Effect Mode"],[],392,"7326"],"7326.3":["Flexi Pad Mode",0,19,["Panel","Operation","Flexi Pad Mode"],[],392,"7326"],"7326.4":["Custom Button",0,19,["Panel","Operation","Custom Button"],["7326.11"],392,"7326"],"7326.11":["Next Trans All",0,19,["Panel","Operation","Custom Button","Next Trans All"],[],392,"7326.4"],"7326.5":["Sensitivity",0,19,["Panel","Operation","Sensitivity"],[],392,"7326"],"7326.6":["Macro",0,19,["Panel","Operation","Macro"],[],392,"7326"],"7326.9":["Button Tally",0,19,["Panel","Operation","Button Tally"],[],392,"7326"],"7326.13":["Key/AUX/Function Assign",0,19,["Panel","Operation","Key/AUX/Function Assign"],[],392,"7326"],"7327":["Maintenance",0,19,["Panel","Maintenance"],[],392,0],"7331":["Config",0,19,["Switcher","Config"],["7331.1","7331.2","7331.3","7331.4","7331.6","7331.7","7331.8"],393,0],"7331.1":["M/E Output Assign",0,19,["Switcher","Config","M/E Output Assign"],[],393,"7331"],"7331.2":["PGM Config",0,19,["Switcher","Config","PGM Config"],[],393,"7331"],"7331.3":["K-PVW Config",0,19,["Switcher","Config","K-PVW Config"],[],393,"7331"],"7331.4":["User 1-8 Config",0,19,["Switcher","Config","User 1-8 Config"],[],393,"7331"],"7331.6":["DME Config",0,19,["Switcher","Config","DME Config"],[],393,"7331"],"7331.8":["Switching Timing",0,19,["Switcher","Config","Switching Timing"],[],393,"7331"],"7332":["Input",0,19,["Switcher","Input"],["7332.1","7332.2","7332.3"],393,0],"7332.1":["CCR",0,19,["Switcher","Input","CCR"],[],393,"7332"],"7332.2":["FC Adjust",0,19,["Switcher","Input","FC Adjust"],["3121"],393,"7332"],"7332.3":["FC Input Select",0,19,["Switcher","Input","FC Input Select"],["7322"],393,"7332"],"7333":["Output",0,19,["Switcher","Output"],["7333.1","7333.2","7333.3","7333.4","7333.5","7333.6","7333.9","7333.11","7333.12"],393,0],"7333.1":["Output Assign",0,19,["Switcher","Output","Output Assign"],[],393,"7333"],"7333.2":["Video Clip",0,19,["Switcher","Output","Video Clip"],[],393,"7333"],"7333.3":["V Blank/Through",0,19,["Switcher","Output","V Blank/Through"],[],393,"7333"],"7333.4":["Safe Title",0,19,["Switcher","Output","Safe Title"],[],393,"7333"],"7333.5":["4:3 Crop",0,19,["Switcher","Output","4:3 Crop"],[],393,"7333"],"7333.6":["FC Adjust",0,19,["Switcher","Output","FC Adjust"],["3121"],393,"7333"],"7333.9":["Multi Viewer",0,19,["Switcher","Output","Multi Viewer"],["7333.10"],393,"7333"],"7333.10":["Source/Output Assign",0,19,["Switcher","Output","Multi Viewer","Source/Output Assign"],[],393,"7333.9"],"7333.11":["FC Output Select",0,19,["Switcher","Output","FC Output Select"],[],393,"7333"],"7333.12":["Aux Mix",0,19,["Switcher","Output","Aux Mix"],[],393,"7333"],"7334":["Transition",0,19,["Switcher","Transition"],["7334.1","7334.2"],393,0],"7334.1":["Preset Color Mix",0,19,["Switcher","Transition","Preset Color Mix"],[],393,"7334"],"7334.2":["Transition Curve",0,19,["Switcher","Transition","Transition Curve"],[],393,"7334"],"7335":["Key/Wipe/FM/CCR",0,19,["Switcher","Key/Wipe/FM/CCR"],["7335.1","7335.2","7335.3"],393,0],"7335.1":["Show Key",0,19,["Switcher","Key/Wipe/FM/CCR","Show Key"],[],393,"7335"],"7335.2":["Key Auto Drop",0,19,["Switcher","Key/Wipe/FM/CCR","Key Auto Drop"],[],393,"7335"],"7335.3":["CCR",0,19,["Switcher","Key/Wipe/FM/CCR","CCR"],[],393,"7335"],"7336":["Link",0,19,["Switcher","Link"],["7336.1","7336.4","7336.6","7336.7"],393,0],"7336.1":["Internal Bus Link",0,19,["Switcher","Link","Internal Bus Link"],["7336.2","7336.3"],393,"7336"],"7336.2":["Link Bus Select",0,19,["Switcher","Link","Internal Bus Link","Link Bus Select"],[],393,"7336.1"],"7336.3":["Link Table Select",0,19,["Switcher","Link","Internal Bus Link","Link Table Select"],[],393,"7336.1"],"7336.4":["GPI Link",0,19,["Switcher","Link","GPI Link"],["7336.5"],393,"7336"],"7336.5":["GPI Link Adjust",0,19,["Switcher","Link","GPI Link","GPI Link Adjust"],[],393,"7336.4"],"7336.6":["M/E Link",0,19,["Switcher","Link","M/E Link"],[],393,"7336"],"7336.7":["Key Transition Link",0,19,["Switcher","Link","Key Transition Link"],[],393,"7336"],"7337":["Device Interface",0,19,["Switcher","Device Interface"],["7337.1","7337.2","7337.4","7337.5","7337.7","7337.8"],394,0],"7337.1":["Remote Assign",0,19,["Switcher","Device Interface","Remote Assign"],[],394,"7337"],"7337.2":["GPI Input",0,19,["Switcher","Device Interface","GPI Input"],["7337.3"],394,"7337"],"7337.3":["H/L Set",0,19,["Switcher","Device Interface","GPI Input","H/L Set"],[],394,"7337.2"],"7337.4":["GPI Output",0,19,["Switcher","Device Interface","GPI Output"],[],394,"7337"],"7337.5":["AUX Control",0,19,["Switcher","Device Interface","AUX Control"],[],394,"7337"],"7337.7":["DME SDI I/F",0,19,["Switcher","Device Interface","DME SDI I/F"],[],394,"7337"],"7337.8":["Editor I/F",0,19,["Switcher","Device Interface","Editor I/F"],[],394,"7337"],"7341":["Input",0,19,["DME","Input"],["7341.1"],394,0],"7341.1":["TBC Center",0,19,["DME","Input","TBC Center"],[],394,"7341"],"7343":["Output",0,19,["DME","Output"],["7343.1"],394,0],"7343.1":["Monitor Output",0,19,["DME","Output","Monitor Output"],[],394,"7343"],"7344":["Device Interface",0,19,["DME","Device Interface"],["7344.1","7344.4","7344.6"],394,0],"7344.1":["DME1 GPI Input",0,19,["DME","Device Interface","DME1 GPI Input"],["7344.2"],394,"7344"],"7344.2":["H/L Set",0,19,["DME","Device Interface","DME1 GPI Input","H/L Set"],[],394,"7344.1"],"7344.4":["DME2 GPI Input",0,19,["DME","Device Interface","DME2 GPI Input"],["7344.5"],394,"7344"],"7344.5":["H/L Set",0,19,["DME","Device Interface","DME2 GPI Input","H/L Set"],[],394,"7344.4"],"7344.6":["DME2 GPI Output",0,19,["DME","Device Interface","DME2 GPI Output"],[],394,"7344"],"7351":["Input Config",0,19,["DCU","Input Config"],[],394,0],"7352":["GPI Input Assign",0,19,["DCU","GPI Input Assign"],["7352.1","7325"],394,0],"7352.1":["H/L Set",0,19,["DCU","GPI Input Assign","H/L Set"],[],394,"7352"],"7353":["Output Config",0,19,["DCU","Output Config"],[],394,0],"7354":["GPI Output Assign",0,19,["DCU","GPI Output Assign"],[],394,0],"7355":["Serial Port Assign",0,19,["DCU","Serial Port Assign"],["7355.1","7355.2","7355.3","7355.4","7355.5","7355.6","7325.4"],394,0],"7355.1":["P-Bus Setting",0,19,["DCU","Serial Port Assign","P-Bus Setting"],[],394,"7355"],"7355.2":["VTR Setting","",19,["DCU","Serial Port Assign","VTR Setting"],[],394,"7355"],"7355.3":["DDR SD9P Setting","",19,["DCU","Serial Port Assign","DDR SD9P Setting"],[],394,"7355"],"7355.4":["DDR VDCP Setting","",19,["DCU","Serial Port Assign","DDR VDCP Setting"],[],394,"7355"],"7355.5":["Extended VTR Setting","",19,["DCU","Serial Port Assign","Extended VTR Setting"],[],394,"7355"],"7355.6":["Simple VDCP Setting","",19,["DCU","Serial Port Assign","Simple VDCP Setting"],[],394,"7355"],"7361":["Router",0,19,["Router/Tally","Router"],["7361.1"],395,0],"7361.1":["External Box Assign",0,19,["Router/Tally","Router","External Box Assign"],[],395,"7361"],"7362":["Group Tally",0,19,["Router/Tally","Group Tally"],[],395,0],"7363":["Wiring",0,19,["Router/Tally","Wiring"],["7363.1","7363.2"],395,0],"7363.1":["New",0,19,["Router/Tally","Wiring","New"],[],395,"7363"],"7363.2":["Modify",0,19,["Router/Tally","Wiring","Modify"],[],395,"7363"],"7364":["Tally Enable",0,19,["Router/Tally","Tally Enable"],["7364.1","7364.2"],395,0],"7364.1":["New",0,19,["Router/Tally","Tally Enable","New"],[],395,"7364"],"7364.2":["Modify",0,19,["Router/Tally","Tally Enable","Modify"],[],395,"7364"],"7365":["Tally Copy",0,19,["Router/Tally","Tally Copy"],["7365.1","7365.2"],395,0],"7365.1":["New",0,19,["Router/Tally","Tally Copy","New"],[],395,"7365"],"7365.2":["Modify",0,19,["Router/Tally","Tally Copy","Modify"],[],395,"7365"],"7366":["Parallel Tally",0,19,["Router/Tally","Parallel Tally"],["7366.1"],395,0],"7366.1":["Set",0,19,["Router/Tally","Parallel Tally","Set"],[],395,"7366"],"7367":["Serial Tally",0,19,["Router/Tally","Serial Tally"],["7367.1"],395,0],"7367.1":["Source Assign",0,19,["Router/Tally","Serial Tally","Source Assign"],[],395,"7367"],"7411":["Error Status",0,20,["Error Info","Error Status"],[],395,0],"7412":["Error Log",0,20,["Error Info","Error Log"],[],395,0],"7431":["LAN Status",0,20,["System Info","LAN Status"],[],395,0]};
const DIS={},DP={};
const C0=`@1111 74,75,76,77,78
=Key Type: Luminance{Clip,Gain,Density,Filter}; Linear{Clip,Gain,Density,Filter}; Chroma{,,Density}; Color Vector{Y Clip,Y Gain,C Clip,C Gain,Density|Y Filter,C Filter}; Key Wipe Pattern{Size,Soft,Density}
+Clean Mode; Key Invert; Key Position{H Phase,Left,Right}
=Key Fill: Key Bus; Matte
=Key Source: Self; Auto Select; Split
@1111.1 76,77,78,79,80
~Fine adjustment of a chroma key.
=Mix Mode: Normal Mix; Additive Mix
+Key Active; Plane{Luminance}; Window{Crop,Angle}; Y Balance{Clip,Gain,Luminance|Mixture}; FRGD CCR{Video Gain}
=Color Cancel: Color Cancel{Luminance,Saturation,Hue}; Cancel Key{Clip,Gain,Hue}; Key Position{H Phase,Left,Right}
=Auto: Sample Mark{Position H,Position V,Size}; Auto Start!
@1111.2 76,77
~The colour that fills the key.
=Fill Matte: Flat Color{%L}; Mix Color{Size,Soft}
+Color1{%L}; Color2{%L}
@1111.3 76
=Target: Fill; Source
=Assign: Video; Key
+Set Xpt!
=Key Source: Self; Auto Select; Split
@1112 80,81,83
=Edge: Normal; Border{Width,,Density}; Drop Border{Width,Position,Density}; Shadow{Width,Position,Density}; Outline{Width,,Density}; Emboss{Width,Position,Density}
+Separate Edge{Top,Left,Right,Bottom,Density}; Soft Edge{Soft}; Fine Key; Key Drop; Zabton{Size,Soft,Density}
=Emboss Fill: Matte1{%L}; Matte2{%L}
=Zabton Pattern: Key Wipe; Key Edge Pattern; Mask Pattern
@1112.1 81,82,83
~The colour of the edge of the key.
=Edge Matte: Flat Color{%L}; Mix Color{Size,Soft}
%M
@1112.3 83
~A zabton is a soft coloured area behind the key.
+Zabton Color{Luminance,Saturation,Hue,Density}
@1112.4 81,82
~Chooses how the key moves when it has a border, and whether the key waits one frame.
+Frame Delay
@1113 83,84,85
=Mask Type: Key Mask; Bkgd Mask
=Mask Source: Box{Top,Left,Right,Bottom,Soft}; Pattern{Size,Soft,,,Pattern}
+Mask Invert
@1113.1 84,85
~Press the pattern that you want, 1 to 24.
*Size,Soft
@1115 87,88,90,91
+Resizer{Location X,Location Y,Size|Aspect X,Aspect Y,Aspect Ratio}; Rotation Enable{Location X,Location Y,Size,Rotation X,Rotation Y|Perspective}; Defocus{H,V,All}; Clean Defocus; Mosaic{Size,Aspect}
=Mosaic/Defocus Mode: Video/Key; Video
@1115.2 89,90,166
=Crop: Crop{H,V,All|Top,Left,Right,Bottom}
=Border: Border{H,V,All,Density|Top,Left,Right,Bottom}; Border Soft{Inner Soft,Bound Soft}
=Border Mode: Flat Color{%L}; Beveled Color Edge; Beveled Light Edge
@1115.3 89,164,166,210
=Video Field/Frame Mode: Adaptive Y/C{Mode}; Adaptive Y{Mode}; Field; Frame
=Key Field/Frame Mode: Adaptive{Mode}; Field; Frame
+Edge Soft{Soft}
@1115.4 90
=Border Mode: Beveled Color Edge; Beveled Light Edge
=Color Adjust: Top; Left; Right; Bottom; All
@1116 69,70,84,85
=Blink: Key Blink{Blink Rate,Duty}; Edge Blink{Blink Rate,Duty}
=On Transition Type: Mix; Wipe; DME Wipe
=Off Transition Type: Mix; Wipe; DME Wipe
*Transition Rate
@1116.1 98,99
~The wipe of a key that comes in or goes out by itself.
=Edge: Soft{Soft}
=Direction: Normal; Normal/Reverse; Reverse
+Position{Position H,Position V}; Auto Center!; Aspect{Aspect}; Multi{H Multi,V Multi,Invert Type}
=Rotation: Angle{Angle,Magnitude}; Speed{Speed}
@1116.2 98
~Press the pattern that you want, 1 to 24.
@1116.3 110,111
~The DME wipe of a key that comes in or goes out by itself.
=Position: Position{H,V}; Center!
+Size{Size}
=Crop Mode: Crop{H,V,All|Top,Left,Right,Bottom}; 4:3 Crop
@1116.4 110,111,113
~Press a pattern button to choose it.
=Pattern Select: Resizer Slide/Squeeze; Resizer Frame I/O
@1151 93,94
~Press the pattern that you want, 1 to 24.
@1154 94,107,108
=Direction: Normal; Normal/Reverse; Reverse
=Edge: Border{Width}; Soft Border{Width,Inner Soft,Outer Soft}
=Edge Fill: Utility 1 Bus; Matte
@1154.1 94,95
~The colour of the edge of the wipe.
=Edge Matte: Flat Color{%L}; Mix Color{Soft}
=Mix Pattern: Wipe; Pattern{Size,Soft,Pattern}
%M
@1155 95,96,97
=Position: Position{Position H,Position V}; Center!; Auto Center!
+Aspect{Aspect}; Multi{H Multi,V Multi,Invert Type}
=Rotation: Angle{Angle,Magnitude}; Speed{Speed}
@1157 99,100
+Store!; Delete!
@1167 99,100,112,113
~Ten memories for a DME wipe with its settings. The manual does not show this page.
+Store!; Delete!
@1161 103,104,107,108
~Press the pattern that you want for a DME wipe with one channel.
@1164 107,108
=Direction: Normal; Normal/Reverse; Reverse
=Edge: Border{Width,,Luminance,Saturation,Hue}; Soft Border{Width,Inner Soft,Luminance,Saturation,Hue}
@1165 108,109,110
=Position: Position{H,V}; Center!
=Position Select: Top Left; Top Right; Bottom Left; Bottom Right
+Size{Size}
=Crop Mode: Crop{H,V,All|Top,Left,Right,Bottom}; 4:3 Crop
@1165.1 108,109,110
=Crop Transition: Cut; Linear
=Release Transition: Last 5%; Last 30%; Off
@1171 59,60,61,63
=Transition Type: Mix; NAM; Super Mix{,A Gain,B Gain}; Preset Color Mix; Wipe; DME Wipe
=Preset Color Mix Fill: Flat Color{,Luminance,Saturation,Hue}; Utility 1 Bus
*Transition Rate
@1173 59,60
~Which key lies in front now.
=Priority1: Key1; Key2; Key3; Key4
=Priority2: Key1; Key2; Key3; Key4
=Priority3: Key1; Key2; Key3; Key4
=Priority4: Key1; Key2; Key3; Key4
@1174 59,60
~Which key lies in front after the next transition.
@1176 132
=BKGD Transition Type: Mix; Nam; Super Mix; Preset Color Mix; Wipe; DME Wipe
=Select: BKGD Transition; FM1&2 Clip
=BKGD Transition Direction: Normal; Normal/Reverse; Reverse
=BKGD Transition Set Timing: Start!; Stop!
+Timing Reset!
@1177 266,267
+Store; Delete; Rename; Bank Sel^n
=Attribute: Effect Dissolve; Auto Transition; GPI Output
@2210 138,139
=Matte: Flat Color{%L}; Mix Color{Size,Soft,,,Pattern}
%M
+Color Invert; Pairing{Width}
=Modulation: H{Amplitude,Frequency,Speed}; V{Amplitude,Frequency,Speed}
@2210.1 138
~Press the pattern that you want, 1 to 24.
*Size,Soft
@2311 142,143,144
~Choose the AUX bus and its signal, and correct its colours.
=CCR: CCR
=Video Process: Video Process
=Primary CCR: Primary CCR
=RGB Clip: RGB Clip
+Unity!
*Transition Rate
@2511 123,124
+Pair; Find^k; Direct Recall; Recall!; Sub Display; More
*No
@2512 122,123
+V/K Mode; Pair; Freeze Enable; Freeze & Store; Box Mask{Top,Left,Right,Bottom}; Mask Link; Store^k
=Freeze: Frame!; Field!; Off!; Undo!
@2514 125,126
+V/K Mode; Pair; Record Enable; File Name^k; Duration^n; Record!; Stop!
@2515 126,127
~Turns a series of still pictures into a keyframe effect.
+Pair; Create Key Frame!; Append Key Frame!
*,,Viewer,,Register
@2521 124,128
+Pair; Find^k; Direct Recall; Recall!; Sub Display; More
@2522 124,128,129
=Start TC: Set!; Clear!
=Stop TC: Set!; Clear!
+Pair; Trim; Loop; Cue!; Rewind!; Play!; FF!; Stop!
@2523 129,130
+Pair; Record Enable; V/K Mode; Name^k; Clip Duration^n; Record Start!; Record Stop!
@2525 126,127
+Ancillary Enable
@2531 124,125
=Reposition: Normal{Position H,Position V}; Black&White{Position H,Position V}; Center!
@2532 125
+Lock
@2541 133
+Couple!; Separate!; Select All
@2542 136,137
~Finds pictures on a DDR or VTR by themselves and stores them.
+Extraction Start!
*No,,Viewer
@2544 133
~Moves files to another folder.
+Pair; Select All; Move!
@2545 133
+Pair; Select All; Delete!
*,,Viewer
@2546 134
+Rename^k
*,,Viewer
@2551 129,130
~Folders for the pictures and clips.
+New^k; Rename^k; Delete!; All
@2561 134
+Refresh Status!; Format!
@2562 134,135
+Refresh Status!; Rename^k; Delete!
=Backup: Replace!; Append!
=Restore: Replace!; Append!
@2564 135
+Backup Enable; Backup Start!
@2565 136
=Restore Type: Replace; Append
+Restore Enable; Restore Start!
@3111 139,140,141,142
~Copies or swaps everything of the M/E-1 and PGM/PST banks.
+Copy!; Swap!; Undo!
@3112 139,140,141,142
~Copies or swaps the settings of a key.
+Copy!; Swap!; Undo!
@3113 140,141,142
=Data Select: Wipe; Key Wipe
+Copy!; Swap!; Undo!
@3114 140,141,142
~Copies or swaps DME wipe settings.
+Copy!; Swap!; Undo!
@3115 140,141,142
~Copies or swaps the colour of key fills, edges and backgrounds.
+Copy!; Swap!; Undo!
@3116 140,141,142
~Copies or swaps single colours.
+Copy!; Swap!; Undo!
@3121 140,141,342
~Copies the settings of a format converter input or output.
=Data Select: Input; Output
+Copy!
@3211 141,142
=Switcher: Remote S1; Remote S2; GPI
@3213 146
=M/E-1 Side Flags: Bkgd A; Bkgd B
@3221 141,142
~Safe title lines for outputs 1 to 12.
+Safe Title
@3231 142,143
~Shows and sets the transition times of a bank.
=Transition Rate: Transition{Transition Rate}; Key K1-K4{Key1 Trans Rate,Key2 Trans Rate,Key3 Trans Rate,Key4 Trans Rate}; Key(On) K1-K4{Key1 Trans Rate,Key2 Trans Rate,Key3 Trans Rate,Key4 Trans Rate}; Key(Off) K1-K4{Key1 Trans Rate,Key2 Trans Rate,Key3 Trans Rate,Key4 Trans Rate}; FTB{Transition Rate}
@5111 144
=Level Button No: Level 1; Level 2; Level 3; Level 4
@5111.1 144
~Press the button of the destination or source that you want.
@5311 221,222
+Set!; All Off!; Test Fire!
*,,SCU Port No
@5321 219,220
~Actions for P-Bus devices at points in an effect.
=Action: Store{,,Store No}; Recall{,,Recall No}; Trigger{,,Trigger No}
+Set!; All Off!; Test Fire!; Direct Store
@5331 224,225,226,227,228,229
=Start TC: Set^n; Clear!
=Stop TC: Set^n; Clear!
=Delay: Set^n; Clear!
=Variable Speed: Set!; Fit!{,Variable}
=Mode: Loop; Recue
@5332 227,228,229
=Action: Cueup!; Start!; Stop!
+Clear!; Test Fire!
@5333 229,230
=Sort: File Name; File No; Update
+File List Update!
@5421 285,286,287
~Removes macros that are linked to buttons.
=Xpt Attachment Mode: Button Mode; Pair Mode
+Delete!; All Clear!
@5431 288
+Rewind!; Run!; Stop!
@5441 292
+Set!; Rewind Action>5441.1
*,,Reg No
@6111 238
*Region Scroll
@6113 237,251,252
~Choose a region here, and then set how each part moves between the keyframes.
@6113.1 237,251,252,253
~Press a box to change how that part moves between the keyframes.
@6115 239
=Priority: Insert!; Default!
+Active Region; Display
@6117 241,242
=Flexi Pad Module: Region Sel Btn Area; Mem Rcl Btn Area
@6200 258
~A list of effect registers 1 to 99. Press the title at the top left of the Effect menu to open it.
+Lock; Delete!; Rename^k
=Copy: From __; To __
@6211 254,255
~Shows the master timeline registers.
@6211.1 254,255,256
+ALL; SWR ALL; Assign{,,Effect Reg}
=Store: Store!; Undo!
*Master Reg
@6221 255,256
+ALL; Effect Dissolve{,,,Eff Diss Duration}
*,,,,Temp Dur
@62x2 256,257
~Protects registers. An empty register cannot be protected.
+ALL; Lock
@62x3 256,257
+ALL
=Copy: W/o Name; Copy!
+Merge!
@62x4 255,256,257
~Moves a register. The left list is the source, the right list the destination.
+ALL; Move!
@62x5 255,256,257
~Swaps two registers.
+ALL; Swap!
@62x6 256,257
+ALL; Delete!
@62x7 258
~A name has at most 8 characters.
+Rename^k
@6300 258,266,267
~A list of snapshot registers 1 to 99.
+Lock; Delete!; Rename^k
=Copy: From __; To __
@6321 263,264
+ALL; Effect Dissolve{,,Eff Diss Duration}; Auto Transition; GPI Output{,,,GPI Out Port}
*,,,,Temp Dur
@6321.1 264
+Plural; ALL; RTR Level Select
@6321.2 264
+Clip Event; Set!
@6351 265
=Recall Mode: XPT; Modifier; Transition
@6411 255,270,271
~Shows the shotbox registers.
+Recall!; ALL
@6411.1 255,270,271
=Assign: Snapshot{,,Snapshot}; Effect{,,Effect}
+ALL; Auto Run
=Store: Store!; Undo!
*Shotbox Reg
@7111 291,296,297
*List L,List R,Num
@711x.1 298
+Rename^k; Delete!
@7131.1 296,298
+Rename^k; Delete!
*List,,Num
@7131 295,296
*List L,List R,Num
@7142.2 280,281
+Insert Before!; Insert After!; Delete!; Modify!; <Prev!; >Next!
*No
@7142.3 281,282
=Edit: Insert Before!; Append!; Delete!
+Set!; Store^n; Exit!
*No,,Event No
@7144.2 289,290
+Auto Insert; Pause Set!; All Event Select; Insert Before!; Insert After!; Delete!; Modify!; Store^n; Exit!
*No,H Scroll,,Pause Time (Sec),Interval Time (Sec)
@7151 297,298
~Saves and loads the pictures and clips.
+Still; Clip; All
@7152 298,299
+New^k; Rename^k; Delete!
@7153 299
+Save!; Load!
@7161 299,300
=Category: All Select
+Frame Memory; CLR Before Load; Save!; Load!; Copy!
@7162 300,301
~Moves pictures to and from other programs, as .BMP files.
+Still; Clip; Export!; Import!
@7171 301,302
+New^k; Rename^k; Delete!; Copy!
@7211 368
+Usr Src Name^k; Apply Patch Tbl!
@7212 369
+File >Effect; File >Snapshot; File >Key Snapshot; File >All
@7212.1 369
=Table Assign: Set!; Insert!; Delete!
+Default!
@7311 304,314,315
+Group ID^n; Auto Config!; Define!
@7313 304,305,306,307
~Chooses the video format of the whole system. Changing it erases pictures in frame memory.
+Signal Format; Execute!; FC Format Execute!
=Ref Input Format: Tri Sync; BB
@7313.1 306,307
=Screen Aspect: 16:9; 4:3; Independ
@7313.2 306,307
=M/E-1: 16:9; 4:3
=P/P: 16:9; 4:3
=USER: 16:9; 4:3
+Aspect Execute!
@7313.4 305,306,307
+Clear!; Execute!
@7314 306,307,308,309,312
=Start Up Mode: Resume; Custom
=Setup: User; Factory; Save!; Load!
=Initial Status: User; Factory; Save!; Load!
+Setup Define!; Initial Status Define!; Execute!
@7315 307,308,309,312
=Initialize: Reset; All Clear
+Execute!
@7316 308,309,312,313
~Shows the versions of the devices, and sets the clock.
+Set Date/Time{Month,Day,Year|Hour,Min,Sec}; FM Ancillary; Execute!
@7316.8 312,313
=FC Config: 8 in; 4 in 2 out
+Execute!
@7316.10 308,309,312
+Display All Software; Set!; Execute!
@7317 312,313,314
+Refresh!
=USB Storage Device: Format!; Set Primary!; Auto Detect
=Local Disk: Format!
@7317.1 313,314
+Lock Item Select; Lock Item All Clear!; Lock^k; Change Password^k
@7317.2 314,315
+Lock Item Select; Clear!; Execute!; Lock^k; Change Password^k
@7321 316
=M/E Assign: M/E1; P/P
=M/E Operation: Enable; Disable; Inhibit
@7321.2 317
=Key Select: Key1; Key2; Key3; Key4
+Next Trans Link
@7321.3 316
+Link Matrix Set!; Clear!
*Link No,Link Matrix
@7321.4 317
+Source Set!; Destination Set!; Level Set!; Init Link Table!
*Link Matrix
@7321.5 317
+Link Source Set!
@7321.6 317
+Master Bus Set!; Linked Dest Set!
*Link No
@7321.7 317,318
=Flexi Pad Area Sel: Region Sel Btn Area; Mem Rcl Btn Area
+Set!; Clear!; Default!; All Select
@7321.9 318,319,320
=Bank Select: M/E1; P/P
+Set!; Clear!; Default!
@7321.17 319,320
+Set!; Clear!; Default!
@7321.18 319,320
=Util Bus/Key Inhibit: Util1 Bus; Key1; Key2; Key3; Key4
@7321.20 319,320
~Changes the buttons of the Flexi Pad.
@7321.21 319,320
+Set!; Clear!; Default!
@7321.22 319,320,321
=PageSelect: 1; 2
+Set!; Clear!; Default!
@7321.23 319,320,321
+Set!; Clear!; Default!
@7322 320,321,323,324
~Decides which signal lies under which cross-point button.
+Table Assign Set!
@7322.1 321,322,323
=Button Assign: Set!; Insert!; Delete!
+Inhibit
=Xpt Shift Mode: Hold; Lock; Off
=Display Shift Mode: Shift All Bus
*Table No
@7322.5 320,321,322,323
=Assign: Video; Key
=Xpt Assign: Set!; Insert!; Delete!
+Inhibit
=Xpt Shift Mode: Hold; Lock; Off
=Display Shift Mode: Shift All Bus
@7322.6 322,323
+Source Name^k
=Source Color: User Color 1; User Color 2; User Color 3
*Source No,Num
@7322.8 322,323,324
+Copy!
@7322.9 323,324
~Sends the names to other panels.
+Src Name Export!; Dest Name Export!
*Station ID
@7322.10 323,324
+Side Flags Btn Assign
@7322.12 322,323
+Execute!
@7323.1 323,324,325
+Inhibit; Dest Set!; Source Table Set!; SS Enable
*,,Source Table
@7323.3 324,325
=Source Table Select: 1; 2
+Source Set!
@7323.4 324,325
=Level Button Select: LEVEL1; LEVEL2; LEVEL3; LEVEL4
=Level Assign: 1; 2; 3; 4; 5; 6; 7; 8
@7324 324,325,326
=Action: Menu Shortcut; Utility Command; Macro Recall{,,Macro}; Shotbox Recall{,,Shotbox}
+Action Set!; Clear!; Reg Name Display
@7324.2 327,328,329
=Action: Menu Shortcut; Utility Command; Macro Recall{,,Macro}; Shotbox Recall{,,Shotbox}
+Action Set!; Clear!; Reg Name Display
@7325 330,331,362
=P-Bus Control: Trigger; Timeline
=Aux Bus Override Mode: Momentary; Latch
@7325.1 328,329,330,351
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
=Target: M/E-1; P/P; Common/Setup
+Action Set!
@7325.2 329,330,351
+H Set!; L Set!
@7325.3 329,330,331,351
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Status; No Operation
=Source: M/E-1; P/P; Common
+Action Set!; Test Fire!
*,,Pulse Width,Timing
@7325.4 330,331,359,360
=Assign: DEV1; DEV2; DEV3; DEV4; DEV5; DEV6; DEV7; DEV8; DEV9; DEV10; DEV11; DEV12
+Set!; Clear!
@7325.5 330,331
+Device Type Set!; Port Setting
=Assign: Set^k
@7325.6 359,360
=Name: Set^k; Clear!
+Delay Set!
*,,Delay
@7325.7 359,360,361,362
=TC Source: LTC; LTC:VITC; VITC; CTL
+Set^n
@7325.9 331,361,362
=Frame Control Mode: Drop Frame; Non Drop Frame
+Loop; Recue; Set!
=Name Mode: Fixed 8 Character; Variable Length
=DDR Type: Player; Recorder
=TC Sense: Zero based; SOM based
@7325.10 331,362
+Set!
*,Setting
@7325.12 330,331
=Parallel Output Assign: Tally; GPI
@7326 331,332,333
=Trans Rate Display: Frame; Timecode
=Source/Dest Name: Sw’er Local; S-Bus Descript; S-Bus Type + Num
=Name Display Mode: Auto; 4 Character
@7326.2 331,332
=Recall Mode: Recall; Recall&Rewind
=REWIND&1st KF: GPI; P-Bus; DDR/VTR; Macro
+1st KF Auto Insert; Effect Auto Save; Default KF Duration^n
@7326.4 332,333,334
=Auto Trans/Take: Continue; Cancel
=Trans Pvw: Lock; Hold; One Time
+Auto Trans/Cut Swap
@7326.5 333,334,335
=Trackball Normal Mode: x1; x2; x4
=Trackball Fine Mode: 1/2; 1/4; 1/8
=Double Click: Fast; Normal; Slow
@7326.6 333,334
=Macro Execution Mode: Normal; Step
=Attachment Setting Mode: With Btn Function; W/o Btn Function
=Macro 2nd Recall Mode: Continue; Cancel
=Macro Recall Override: Enable; Disable
+Attchd Btn Indication
@7326.9 331,362
=Tally Type: R1; R2; R3; R4; R5; R6; R7; R8
@7326.13 331,332,362
~Gives the buttons of the 1st row their bus or function.
+Set!
@7327 333,334,335
+Screen Saver{Sleep Time}; Panel Sleep Mode{Sleep Time}; LCD Btn Brightness{Brightness}; Display Brightness; Switch Brightness; Touch Beep; Touch Panel Calibration!
=Mouse Wheel Direction: Scrl Down = Clockwise; Scrl Up = Clockwise
=Mouse Slider Control: Left Button; Right Button
@7331 336,337
=M/E Config: Standard; Multi Program
@7331.8 336
=Switching Timing: Any; Field 1; Field 2
*,,Phase
@7331.7 337,338
=Aspect: 4:3; 16:9
+Auto Side Flags; Auto Crop; Width{,,Left,Right,All}
@7332 338,339
~Settings for each primary input.
+Through Mode; FC Name^k; Frame Delay{,Frame Delay}
@7332.1 338,339
=Video Process: Video Process{Video Gain,Y Gain}
=Primary CCR: Primary CCR
=Primary CCR Adjust: White{Red,Green,Blue,All}; Black{Red,Green,Blue,All}; Gamma{Red,Green,Blue,All}; Knee{Red,Green,Blue,All}
=RGB Clip Adjust: White{Red,Green,Blue,All}; Dark{Red,Green,Blue,All}
+Unity!
@7332.2 340,341
+Default!; Enhancer{,Detail Gain,Limiter,Crisp,Level Depend|,Frequency,H/V Ratio}
=Conversion: Frame; Field; Adaptive{,Motion Select}
=Aspect: Edge Crop; Letter Box; Squeeze
=Edge Crop Position: Position{,EC Position}; Center!
=Letter Box Position: Position{,LB Position}; Center!
@7332.3 339
+Set!
@7333 342
~Settings for each output.
+Inhibit
@7333.1 342
+Set!
@7333.2 343
~Limits the brightness and colour of an output.
+Default!
*,White Clip,Dark Clip,Chroma Clip
@7333.3 343
+V Blank Mask{,Mask End}; Through Mode
@7333.4 343
+Safe Title; Box1; Box2; Cross; Grid
=Box1 Adjust: Box1{,Box Size,Luminance}
@7333.5 343,344
+4:3 Crop
@7333.9 343,344,345
=Multi Viewer: 1; 2
=Split Mode: Split 4; Split 10
=Name Enable: Enable; Disable
*,Name Position H,Name Position V
@7333.10 344,345
=Source/Output Select: Source; Output
+Set!
@7333.11 343,344
+Set!
@7334 346,347
=Key Transition: Same; Independ
=Transition Preview: One Time; Normal
=FTB: Enable; Disable
+Bus Toggle
@7334.1 346
=Stroke Mode: Normal; Single
=Non Drop Key: Key1; Key2; Key3; Key4
@7334.2 346
=Fader Curve: Normal; Adv Tally Mode
@7335 347,348
=Key Memory: Simple; Full; Off
=Key Priority: Normal; Fix
=Xpt Hold Mode: Key Disable; Key Disable with Status; Xpt Hold
=Pattern Limit Transition: Auto; Manual
+FM Auto Store
@7335.1 347
~Which preview output shows the key signal while you press SHOW KEY.
+Hold Time{Hold Time}
@7335.2 347
@7335.3 347,348
=Bus Select: Master Bus
+Bus CCR
@7336.1 347,348
~Makes one bus follow another.
+Clear!
*,,Link Table No
@7336.2 347,348
=Bus Select: Master Bus; Linked Bus
+Link Table Set!; Clear!
@7336.3 348,349
+Link Src Set!; Init Link Table!
@7336.4 348,349
~Sends a pulse to another device when you press a button or choose a source.
=Video/Button: Select; Clear
=Bus: Enable; Disable; All Enable
+Re-Entry Enable
@7336.5 348,349
+Delay Set!
*GPI Port,,,,Delay
@7336.6 348,349,350
=M/E Select: Master M/E; Linked M/E
+M/E Set!; Transition Only; Clear!
@7336.7 349,350
=Key Select: Master Key; Linked Key
+Key Set!; Clear!
@7337.1 349,350
=Remote S1: Editor A; Editor B; AUX
=Remote S2: Editor A; Editor B; AUX
@7337.2 349,350,351
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
=Target: M/E-1; P/P; Common/Setup
+Action Set!
@7337.3 350,351
+H Set!; L Set!
@7337.4 350,351,352
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Status; No Operation
=Source: M/E-1; P/P; Common
+Action Set!; Test Fire!
*,,Pulse Width,Timing
@7337.5 352
=Control: Remote S1; Remote S2
=Control Mode: Enable; Disable; Manual
@7337.8 352,363,364
=: All; Specified
@7361 363,364
=Device: SWR1; SWR2
=Matrix Size: 136 × 138 (Standard); 128 × 128
=Alias Name Gp: Gp No{Gp No}; Set!
+Set!
*Source,Destination,Level
@7362 363,364
=Tally Group: R1; G1; R2; G2; R3; G3; R4; G4; R5; G5; R6; G6; R7; G7; R8; G8
+SBus Tally Enable
@7363 364,365
~The wiring between outputs and inputs, so that tally lights follow the signal.
+Delete!; Sort!
@7363.1 364,365
+Execute!
*Destination (From),Destination (To),Destination (Level),Source (From),Source (Level)
@7363.2 364,365
+Execute!
*Destination (From),Destination (To),Destination (Level),Source (From),Source (Level)
@7364 364,365,366,367
+Delete!
@7364.1 364,365,366,367
=Tally Enable: Enable; Disable
+Execute!
*Destination Address,Destination Level,Tally Type
@7364.2 365,366,367
+Execute!
@7365 365,366,367
+Delete!
@7365.1 365,366,367
+Execute!
*Copy From,Copy To
@7365.2 365,366,367
+Execute!
*Copy From,Copy To
@7366 367
~Tally signals on the 25-pin connectors.
@7367 367
=Serial Tally Port: 1; 2
=Tally Group: 1; 2
@7367.1 367
+Source Address Set!; Clear!; All Clear!
*,Source Addr
@7411 416,417
+Refresh Status!; Error Popup
@7412 417,418
+Clear!; Plural; ALL; Error Popup
*No
@7431 370
@0021 46,47,48
~The menus that you use often. Each group has 15 buttons.
@0022 47,48
+Rename^k; Copy!; Paste!; Clear!; Color Set
@0023 46,47,48
+Page Set^n; Rename^k; Copy!; Paste!; Clear!; Color Set
@0023.1 288
+Set!; Clear!
@1112.2 82,97,98
~Press the pattern that mixes the two colours, 1 to 24.
@1154.2 97,98
~Press the pattern that mixes the two colours, 1 to 24.
@1115.1 84
~Chooses which digital effects channel you see on the monitor.
=Monitor Set: DME Select; Mask Invert
@1116.5 111
~Press the pattern that you want for a wipe with two effects channels.
@1116.7 110,112
~When the crop goes away during the effect.
=Crop Transition: Cut; Last 5%; Linear
=Release Transition: Last 30%; Last 5%; Off
@1162 107
~Press the pattern that you want for a DME wipe with two channels. Some patterns have settings of their own.
@2220 141
~The second colour background. It has the same page as Color Bkgd1.
@3232 143,345
~The time of a mix between two AUX buses.
*Transition Rate
+Unity!
@3311 143,144
~Shows which digital effects channel is in use, and by which bank. Blue: in use, but not on the final output. Red: on the final output.
@4111 165,166
~Borders, soft edges and cropping of a picture in a digital effects channel.
+Border{H,V,All,,Density|Top,Left,Right,Bottom,Density}; Border Color{%L}; Border Soft{Soft}; Crop{H,V,All|Top,Left,Right,Bottom}; Edge Soft{Soft}
=Border Fill: Flat Color{%L}; Mix Color; Ext Video
=Invert/Crop Process: Crop –> Invert; Invert –> Crop
@4112 166,167
~Gives the edge of the picture a raised look.
+Beveled Edge{H,V,All}
=Edge Mode: Light{Top,Left,Right,Bottom,All}; Color
=Color Adjust: Top{%L,Density}; Left{%L,Density}; Right{%L,Density}; Bottom{%L,Density}; All{%L,Density}
+Edge Soft{Inner Soft,Bound Soft}
@4113 167
~A border that follows the shape of the key. Not with the MKS-6570 or MVE-8000A.
+Key Border{H,V,All,Soft,Density}; Flat Color{%L}; Outline
@4114 167,168,169,170
~A border of its own colours around the picture. Not with the MKS-6570 or MVE-8000A.
+Art Edge{H,V,All,,Density|Top,Left,Right,Bottom,Density}; Edge Position{Top,Left,Right,Bottom,All}; Soft{Inner H,Inner V,Outer H,Outer V,All}; Round Corner
=Art Edge Source: Flat Color; Gradation Matte; Rainbow Matte; Radial Gradation; Radial Rainbow; Rainbow Gradation
=Rotation: Angle{Angle}; Speed{Speed}
=Color Adjust: Color 1{%L}; Color 2{%L,Hue Offset}; Color 3{%L,Hue Offset}
@4115 170,171,172,173,174
~A shadow of the picture that you can move, tilt and stretch.
+Flex Shadow{H,V,Size All,Soft,Density}
=Flex Shadow Source: External; Internal
=Flex Shadow Fill: Flat Color{%L}; Mix Color; Ext Video
+Size{Size H,Size V,Size All,Soft,Density}; Axis Loc{Axis Loc H,Axis Loc V}; Skew{Skew H,Skew V}; Perspective{Perspective H,Perspective V}
=Invert: H; V
+Combine Shadow{Density}; Drop Shadow{H,V,,,Density}; Drop Shdw Color{%L}
@4116 174,175
~Cuts the picture along a pattern.
+Wipe Crop; Pattern Select>4116.1; Position/Size{H,V,Size,,Pattern}; Invert; Aspect{Aspect}
=Rotation: Angle{Angle}; Speed{Speed}
=Modulation: H{Amplitude,Frequency,Speed}; V{Amplitude,Frequency,Speed}
+Multi{H Multi,V Multi,Invert Type}
=Border Fill: Flat Color{%L}; Mix Color; Ext Video
=Edge: Border{Width}; Soft{Soft}; Soft Border{Width,Inner Soft,Outer Soft}
@4116.1 174
~Press the pattern that you want: 1 to 24, or 304.
@4117 175,176
~Mixes two colours along a pattern, for borders and backgrounds.
+Mix Pattern Select>4117.1; Position/Size{H,V,Size,Soft,Pattern}; Color Invert; Color1{%L}; Color2{%L}; Aspect{Aspect}; Multi{H Multi,V Multi,Invert Type}
=Rotation: Angle{Angle}; Speed{Speed}
=Modulation: H{Amplitude,Frequency,Speed}; V{Amplitude,Frequency,Speed}
@4117.1 175
~Press the pattern that mixes the two colours, 1 to 24.
@4121 176,177
~Makes the picture unsharp. The number of settings depends on the effects unit.
+Defocus
=Defocus Mode: Video/Key{H,V,All}; Video{H,V,All}; Key{H,V,All}
+Clean Defocus; Blur
=Blur Mode: Video/Key; Video; Key
+Mask>4127
@4122 177
~Repeats the picture many times on the screen.
+Multi Move{Center X,Center Y,Size,Aspect}
@4123 177,178
~Changes the colours of the picture.
+Sepia{Mix Y,Mix C,Mix All}; Sepia Color{%L}; Mono; Poster/Solar{Poster,Solar}; Nega Y; Nega C; Contrast{Y Clip,Y Gain,Y Offset,C Gain}; Mask>4127
@4124 179
~Turns the picture into tiles.
+Mosaic{Size,Aspect}; Mask>4127
@4127 181,182
~Limits an effect to a part of the picture.
=Mask: Effect Gp1; Effect Gp2
+Position/Size{H,V,Size,Soft,Pattern}; Invert; Aspect{Aspect}
=Rotation: Angle{Angle}; Speed{Speed}
@4131 182
~Holds the picture, or makes it move in steps.
=Freeze Timing: Frame; Field1
=Freeze: Hard Freeze; Time Strobe{Duration,Live}; Film{Film}
@4141 183
~Bends or breaks up the picture. Only one of these effects works at a time.
+Off
@4141.1 183,184,185
~Moves the picture in waves.
=Mode: H&V{Amp H,Freq H,Offset H,Speed H,Slant|Amp V,Freq V,Offset V,Speed V,Slant}; Size{Amp H,Freq H,Offset H,Speed H}
+Lock; Form{Form H,Form V}; Random{Random H,Random V,Random All}; Range{Size H,Offset H,Size V,Offset V}; Range Envelope{Envelope H,Envelope V}; Range Rev H; Range Rev V
@4141.2 185
~The picture as seen through a mosaic of glass.
+Lock; Form; Range; Range Rev H; Range Rev V
@4141.3 185
~The picture waves like a flag.
+Lock; Form; Range; Range Rev H; Range Rev V
@4141.4 185
~Twists the picture.
*Amp V,Freq V,Offset V,Speed V,Slant|Amp H,,Offset H,,Slant
+Lock; Form
@4141.5 186,187
~Ripples, like water.
=Mode: Radial{Amp R,Freq R,Offset R,Speed R,Amp A}; Angular{Amp A,Freq A,Offset A,Speed A,Amp R}; Both; Shape{Amp R,Freq R,Offset R,Speed R,Shape|Aspect,Angle}
+Plus Only; Position{H,V}; Range{Size R,Offset R,Size A,Offset A}; Range Rev R; Range Rev A; Lock; Form; Random; Range Envelope
@4141.7 187
~The picture leaves in rings.
+Transition{Transition,Random,Spiral}; Partition{Width,Random,Angle}; Position{H,V}; Pixel{Density,Random}
@4141.8 187
~The picture breaks like glass.
+Transition; Partition; Position; Pixel
@4141.9 188
~The picture leaves in bars.
+Transition{Transition,Random,Angle}; Partition{Width,Random,Angle}
@4141.10 188
~Turns parts of the picture like a blind.
=Mode: Bar; Wedge
+Transition{Rotation,Perspective}; Partition; Position{H,V}
@4141.11 188,189
~Splits the picture.
=Mode: Single; Double
+Position{H,V}
@4141.12 188,189
~Splits the picture into strips that slide.
*Transition H,Random H,Skew H,Width H,Angle|Transition V,Random V,Skew V,Width V,Angle
@4141.13 189
~Mirrors one half of the picture onto the other half.
=Mirror: Left to Right; Right to Left; Top to Bottom; Bottom to Top
+Position{H,V}
@4141.14 189,190
~Mirrors the picture several times.
*Interval H,Offset H,Interval V,Offset V,Angle
+Position{H,V}
@4141.15 189,190
~The picture as in a kaleidoscope.
*Number,Phase,Offset H,Offset V
+Mirror H; Mirror V; Position{H,V}; Cyclic
@4141.16 190,191
~Enlarges a part of the picture, as with a lens.
=Mode: Circle{Magnify H,Curve H,Size H}; Rectangle{Magnify H,Curve H,Size H,Angle,Aspect}; Star{Magnify H,Curve H,Size H,Angle,Aspect}; Heart{Magnify H,Curve H,Size H,Angle,Aspect}; Bar{Magnify H,Curve H,Size H,Angle}; Cross{Magnify H,Curve H,Size H|Magnify V,Curve V,Size V}
+Lens Only; Position{H,V}
@4141.17 191
~Bends the picture into a circle.
+Mod V
*Radius
@4141.18 191
~Bends the picture like a panorama.
*Curve H,Curve V,Position H,Position V
@4141.19 191,192
~Turns the picture like a page.
=Split Mode: H&V; H; V
+Page Turn{Radius,Offset,Angle}
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
@4141.20 192
~Rolls the picture up.
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
@4141.21 192
~Puts the picture on a cylinder.
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
*Radius,Min R,Offset
@4141.22 192
~Puts the picture on a ball.
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
@4141.25 192,193
~The picture explodes.
=Mode: Circle{Transition,Curve,Spiral}; Rectangle{Transition,Curve,Aspect,Angle}; Star{Transition,Curve,Aspect,Angle}; Heart{Transition,Curve,Aspect,Angle}; Ellipse{Transition,Curve,Aspect,Angle}
+Pixel{Density,Random}; Position{H,V}
@4141.26 193
~The picture turns away in a swirl.
*Transition,Center,Outer,Area
+Pixel{Density,Random}; Position{H,V}
@4141.27 193,194
~The picture melts away.
=Direction: Up; Down
+Transition{Transition,Curve,Random}; Border{Amp,Freq,Offset,Speed,Slant}; Lock; Form{Form}; Pixel{Density,Random}
@4141.28 194
~The picture leaves a trail behind.
+Transition{Transition,Expand,Trans Angle,Trail Angle}; Pixel{Density,Random}
@4142 210,211
~Moves each corner of the picture separately, for example to fit it on a screen in the shot.
+Corner Pinning; Corner Marker
=Corner Select: Top Left{Pos X,Pos Y}; Top Right{Pos X,Pos Y}; Bottom Left{Pos X,Pos Y}; Bottom Right{Pos X,Pos Y}; All{Pos X,Pos Y}
+Reset Corner!; Crop Link; Video Through{,,,Density}; Zoom Enable{,,,,Zoom}
@4151 194,195,196
~Light and shade on the picture.
+Lighting
=Light Pattern: Plane{Light,,,,Total Ambient}; Bar{Light,Ambient,,,Total Ambient}; Preset{Light,Ambient,Shade,,Total Ambient}
+Light Modify{X,Y,Angle,Width,Soft}; Light Color{%L}; Shade Modify{X,,,Width,Soft}; Shade Color{%L}
=Bar Light Mode: Normal; Specular; Mat{Intensity,Offset,Width,Soft}
+Diffuse Color{%L}
@4152 196,197,198
~Leaves a trail behind a moving picture.
+Trail{Decay,Interval,Live}; Trail Eraser
=Priority: Over; Under
=Trail Source: Freeze Video; Flat Color; Hue Rotate; Mix Color; Ext Video; Rainbow
=Trail Freeze Timing: Frame; Field
+Defocus{Defocus V,Defocus K}; DUST{Trail Dust,Dust Soft,Dust Size,Dust Aspect}
=Combine Process: Combine –> Trail; Trail –> Combine
@4153 198
~Old pictures fade away slowly.
+Motion Decay{Video Decay}
=Decay Mix Mode: Soft; Hard
+Decay Eraser
=Decay Freeze Timing: Frame; Field
+DUST
@4154 199
~Leaves a still picture behind at every keyframe.
+KF Strobe{Decay}
=Priority: Over; Under; Mix{Mix}
=KF Freeze Timing: Frame; Field
+KF Strobe Eraser; DUST; KF Strobe Disable
=Combine Process: Combine –> KF STRB; KF STRB –> Combine
@4155 200
~The trail is blown to one side.
+Wind{Decay,Shift H,Shift V}; Wind Eraser
=Wind Source: Freeze Video; Flat Color; Hue Rotate; Mix Color; Ext Video; Rainbow
+Modulation{Amp H,Freq H,Amp V,Freq V}
@4156 200,201,202,203,204,206
~Lights the picture with up to three lamps. For the MVE-9000, with a separate licence.
+Spot Lighting{Total Ambient}
=Surface Select: Flat; Texture{X,Y,Size X,Size Y,Amp}; Non Linear{,,,,Amp}
=Surface Axis: Move; Fix
+Texture Ptn Select>4156.1; Test Sphere{,,,,Amp}; Copy/Swap>4156.2
@4156.1 204
~Chooses the surface that the light falls on.
=Texture Pattern: User; Factory
+Set!
@4156.2 206,207
~Copies the settings of one lamp to another.
+Copy!; Swap!; Undo!
@4156.3 205,206
~The settings of the first lamp.
+Light 1{Total Ambient,Intensity,Soft}
=Spot Mode: Parallel{Longitude,Latitude}; Point{X,Y,Z}; Line; Whole
=Axis Select: Source; Target
+Test Sphere
=Area Select: FRGD; BKGD; Both
+Surface Flat; Shape{Shape Ptn,Size,Deform,Soft,Angle}; Shape Speed{,,,,Speed}; Ring{Offset,Radius,Angle}; Ring Speed; Light Invert
@4156.4 205,206
~The colour of the lamp.
=Fill Blending Mode: Mix; Multiply
=Fill Source: Flat Color{%L,Brilliancy}; Hue Rotation
@4161 207
~The picture behind the effect.
+Bkgd
=Bkgd Fill: Mix Color; Ext Video; Flat Color{%L}
@4162 165,207,208,209
~How the picture and its key go into the effect.
+Wrap Around; Separate Side
=Shaped Video: Front Input; Back Input; Output
=Front: H Invert; V Invert
=Back: H Invert; V Invert
+Key Density{Key Density}
=Front Key: Ext Key{Clip,Gain}; Int Key; Lum Key{Clip,Gain}
=Back Key: Ext Key{Clip,Gain}; Int Key; Lum Key{Clip,Gain}
@4163 209,210
~How the effect handles the lines of the picture.
=Video Field/Frame Mode: Adaptive Y/C{Mode}; Adaptive Y{Mode}; Field; Frame
=Key Field/Frame Mode: Adaptive{Mode}; Field; Frame
=Interpolation Mode: Multi; Linear
=Filter Mode: Mode1; Mode2; Mode3
+Anti Moire Filter
@4164 164,165
~Lines and names on the monitor that help you while you make an effect.
+Graphic; Axis; Axis Name; Ch ID; Wire Frame; Grid; Flex Shadow Axis; Scale{Scale}; Auto Erase{Recover Time}; Monitor Out
@4171 179,180
~Makes the picture look like a drawing.
+Sketch
=Sketch Mode: Sketch{Mix,Clip,Gain,C Gain}; Edge Color{Mix,Clip}; Draw{Mix,Clip,Gain}; Relief{Mix,Offset,Gain,Angle}; Sharp{H,V,All,,Coring}
+Edge Matte{%L}; Matte{%L}
=Chroma Type: Matte; Video
+Nega; Mask>4127
@4172 180
~Gives the picture a metal look.
+Metal{Mix Ratio,Y Clip,Y Gain,Y Offset}
=Metal Mode: Gold; Silver; Rainbow; Variable
+Mask>4127
@4173 180,181
~Makes the picture darker or fades it to a colour as it goes further away.
+Dim{Start,Gain}; Flat Color{%L}; Fade{Start,Gain}
@4174 181
~Makes the edges glow.
+Glow{Clip,Gain,Soft}; Matte{%L}; Glow Invert; Mask>4127
@4211 212,213
~Which of the channels Ch1 and Ch2 lies in front. For the MKS-6570.
=Priority1: Ch1; Ch2
=Priority2: Ch1; Ch2
+Mix{Mix1}; Auto
@4213 216,217
~The shadow that one channel throws on the other.
+Ch1 Shadow{Position H,Position V,Density}
=Ch1 Shadow Source: Video; Flat Color{%L}
@4221 213,214,215
~Which of the channels Ch5 to Ch8 lies in front. For the MVE-8000A and MVE-9000.
=Priority1: Ch5; Ch6; Ch7; Ch8
=Priority2: Ch5; Ch6; Ch7; Ch8
=Priority3: Ch5; Ch6; Ch7; Ch8
+Mix{Mix1,Mix2,Mix3}; Auto; Depth{Soft1,Soft2,Soft3}; Combiner1 Mix; Combiner2 Mix; Combiner1 Depth; Combiner2 Depth
@4222 215,216
~Puts pictures on the sides of a brick.
+Brick{Height,Front Overlap,Side H Overlap,Side V Overlap}
=Side V: Crop{H,V,Rotation}; Compress{Top,Left,Right,Bottom,Rotation}
=Side H: Crop{H,V,Rotation}; Compress{Top,Left,Right,Bottom,Rotation}
=Side H Front: Invert H; Invert V
=Side H Back: Invert H; Invert V
=Side V Front: Invert H; Invert V
=Side V Back: Invert H; Invert V
@4223 216,217
~The shadow that one channel throws on the others.
+Ch 5 Shadow; Ch 7 Shadow; Ch 5 + Ch 6 Shadow
@4227 214
~Which channels work together.
=Combine Gp Select: Ch5+Ch6; Ch6+Ch7; Ch7+Ch8
@6114 113,114,115,250
~How your own effect is used for a transition.
=Transition Mode: Single; Flip Tumble; Dual; P In P; Compress; Frame I/O; Frame I/O H; Frame I/O V
@7313.3 306
~The shape of the picture for each digital effects channel.
=DME Aspect: 16:9; 4:3
+Aspect Execute!
@7316.6 309
~Shows which software has a licence.
+License Management>7316.7
@7316.7 309
~Turns on extra software with the key that you got from Sony.
+Activate License^k; OK!
@7316.9 310,311
~Makes a package of your own surfaces for the lighting effect.
=Texture Pattern: Select!; Delete!
+Make Package!
@7331.1 336
~Chooses which signal comes out of each output of a bank, when the bank gives several programs.
@7331.2 337
~Chooses the background and the keys of each program output.
=Bkgd: Clean; Utility1
=Key Enable: Enable; Disable
@7331.3 337
~Chooses what the key preview shows.
=Mode: Video; Key
=Bkgd: Clean; Utility1
=Key: Link; On; Off
@7331.4 337
~Puts colour backgrounds, AUX buses and frame memories in a user region.
+No Assign; Execute!
@7331.6 337
~Which digital effects channels a bank may use.
=DME Channel: Ch1; Ch2
@7333.6 344
~The settings of the format converter outputs. They are the same as for the inputs.
+Copy>3121
@7333.12 345
~Joins two AUX buses, so that you can mix between them.
+Set!; Execute!
@7337 350,351,352
~Settings for the devices on the processor's sockets.
+GPI Output>7337.4; AUX Control>7337.5; Editor I/F>7337.8
@7337.7 352
~Which signals go to the digital effects unit and come back.
=Select: Aux Bus; Re-Entry
+Set!
@7341 353
~Settings for the signals that go into the digital effects units.
=Aspect: 16:9; 4:3
+Initial Crop{Top,Left,Right,Bottom}; Unity!; TBC Center>7341.1; Matte Illeg Col Limit; System Phase{DME1 Phase,DME2 Phase}
@7341.1 353
~Sets the middle of the range in which the unit corrects the timing of a signal.
=Video/Key: 0H; 0.5H; 1H
=External Video: 0H; 0.5H; 1H
@7343 353,354
~Limits the brightness and colour of the second digital effects unit.
+Clip Adjust{White Clip,Dark Clip,Chroma Clip}; Default!
@7343.1 354
~Which signal comes out of each monitor socket.
+Set!
@7344 354
~How an editing controller talks to the digital effects unit.
=DME2 Editor Protocol: DME; VTR
=DME2 Editor Port Setting: Common; Independ
@7344.1 354,355
~What a pulse on the GPI input does.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
=Target: Ch1; Ch2; Proc
+Action Set!; H/L Set>7344.2
@7344.2 355
~The setting for a high and for a low level.
+H Set!; L Set!
@7344.4 354,355
~What a pulse on the GPI input does.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
+Action Set!; H/L Set>7344.5
@7344.5 355
~The setting for a high and for a low level.
+H Set!; L Set!
@7344.6 355
~What sends a pulse from the GPI output.
=Trigger Type: Status; No Operation
+Action Set!
@7351 356
~Which GPI number belongs to which input of the device control unit (DCU).
=DCU Select: DCU1; DCU2
=Parallel Input Assign: GPI Input{From No,To No}; No Assign
+GPI Input Set!
@7352 356,357
~What a pulse on an input of the device control unit does.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
+Action Set!; H/L Set>7352.1
@7352.1 357
~The setting for a high and for a low level.
+H Set!; L Set!
@7353 357,358
~Which GPI number belongs to which output of the device control unit.
=DCU Select: DCU1; DCU2
=Parallel Output Assign: GPI Output{From Slot,From Port,To Slot,To Port}; No Assign
+GPI Output Set!
@7354 358
~What sends a pulse from the device control unit.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Status; No Operation
+Action Set!; Test Fire!
*,,Pulse Width,Timing
@7355 359,360,361,362
~Which kind of device is on each 9-pin socket of the device control unit.
=DCU Select: DCU1; DCU2
+Device Type Set!; Clear!; Port Setting
=Name: Set^k; Clear!
@7355.1 359,360
~Names and delays for devices on the P-Bus.
=Name: Set^k; Clear!
+Delay Set!
*,,Delay
@7355.2 360
~Settings for a tape recorder.
=TC Source: LTC; LTC:VITC; VITC; CTL
+Set^n
@7355.3 360,361
~Delays of a disk recorder with the Sony 9-pin protocol.
+Set!
*,Setting
@7355.4 361,362
~Settings of a disk recorder with the VDCP protocol.
=DDR Type: Player; Recorder
=Name Mode: Fixed 8 Character; Variable Length
=TC Sense: Zero based; SOM based
=Frame Control Mode: Drop Frame; Non Drop Frame
+Set!; Loop; Recue
*,Setting
@7355.5 362
~Delays of an Extended VTR.
+Set!
*,Setting
@7355.6 361,362
~Settings of a disk recorder with the Simple VDCP protocol.
+Set!
*,Setting
@7361.1 363,364
~Puts up to 12 external boxes in the router's numbering.
=Matrix Size: No Assign; 4 × 1; 8 × 1; 16 × 1; 32 × 1
*Source,Destination,Level
@7366.1 366
~Chooses what turns an output of the device control unit on.
=Source/Destination: Src; Dest
*Address,Level
@4100 163
~The size, position and rotation of the picture in the effects channel, in numbers.
@5311.1 221
~What the device does when you press REWIND on the panel.
@54x2 279,281,283
~Protects registers against changes. From here you can also open the macro for editing.
@711x 296,297
~Saves this kind of settings to a disk, loads them, or copies the files.
@6311 265
~Saves a master snapshot: the snapshots of several regions together.
@7316.1 308
~Shows which software is on the chosen device.
@7321.19 319
~Chooses what the 41 buttons on the menu panel do.
+Set!; Clear!; Default!
@7321.27 319
~Blocks the choice of an effects channel in the device control part.
+Inhibit
@7322.11 324
~Links an audio mixer input to a video source, so that the sound follows the picture.
+Set!
@7326.3 115,332
~How the Flexi Pad and the snapshot pages show their buttons.
=Wipe/DME Display: Pattern; Register Name
=Snapshot/Effect Display: Register No; Register Name
@7326.11 333
~What the ALL button for the next transition chooses.
`;
/* ---------- the text of C0 as objects ---------- */
/* '@' page and pages of the manual, '~' what it is for, '=' group (choose one), '+' buttons without a group, '*' settings of the page.
   Button: ! does it at once, ^k opens the keyboard, ^n the number keys, >page opens a page, {a,b|c} its settings, place by place. */
const L3='Luminance,Saturation,Hue',M0=['+Color1{%L}; Color2{%L}; Position{Position H,Position V}; Multi{H Multi,V Multi,Invert Type}; Aspect{Aspect}','=Rotation: Angle{Angle}; Speed{Speed}'];
const prs=s=>s.split('|').map(x=>x.split(',')),CT={};
{let c;for(const l0 of C0.trim().split('\n'))for(let l of l0=='%M'?M0:[l0]){l=l.replace(/%L/g,L3);const h=l[0],r=l.slice(1);
 if(h=='@'){const[a,p]=r.split(' ');c=CT[a]={p:p.split(',').map(Number),w:'',g:[],par:null}}else if(h=='~')c.w=r;else if(h=='*')c.par=prs(r);else{let g='',b=r;if(h=='='){const i=r.indexOf(': ');g=r.slice(0,i);b=r.slice(i+2)}
 c.g.push({n:g,r:h=='=',b:b.split('; ').map(x=>{const m=x.match(/^(.*?)(!|\^[kn]|>[\d.]+)?(?:\{(.*)\})?$/);return{n:m[1],k:m[2]=='!'?'x':m[2]=='^k'?'k':m[2]=='^n'?'n':m[2]?'m':'t',to:m[2]?.[0]=='>'?m[2].slice(1):0,pr:m[3]?prs(m[3]):null}})})}}}
/* keys 2 to 4 have the same pages as key 1, with another third digit (p. 376, 379) */
const VAR=(b,k,n)=>{for(const id of Object.keys(PG))if(id.startsWith(b)){const g=PG[id],q=x=>typeof x=='string'&&x.startsWith(b)?b.slice(0,2)+k+x.slice(3):x;if(+k>2&&/^1[14]15\.[23]$/.test(id))continue;PG[q(id)]=[g[0],g[1],g[2],[n,...g[3].slice(1)],g[4].filter(x=>!(+k>2&&/^1[14]15\.[23]$/.test(x))).map(q),g[5]+1-1,q(g[6])];if(DIS[id]){DIS[q(id)]=DIS[id];DP[q(id)]=DP[id]}}};
for(const k of'234'){VAR('111',k,'Key'+k);VAR('141',k,'DSK'+k)}
for(const t of[0,1])for(const k of[2,3,4])TOPS[t][1][k-1][3]=TOPS[t][1][0][3].map(h=>[h[0],h[1],h[2].slice(0,2)+k+h[2][3]]);
/* pages of the Home > Favorites group. They are not in the Menu Tree, but on p. 46, 47 and 288 */
const FAV=TOPS.length;TOPS.push(['Home',[],[],0]);for(const[i,n,k,p]of[['0021','Shortcut',['0022','0023'],46],['0022','Group Edit',[],47],['0023','Button Edit',['0023.1'],47],['0023.1','MenuMacro Set',[],288]])PG[i]=[n,0,FAV,['Favorites',...(i=='0023.1'?['Button Edit']:[]),n],k,p,i=='0023.1'?'0023':0];
/* where the text for a page is */
const cid=i=>{i=i.replace(/^14/,'11').replace(/^11[234](?=\d)/,'111').replace(/^2220/,'2210');if(CT[i])return i;let m=i.match(/^(62[1-6]|63[1-5])([2-7])$/);if(m)return m[2]=='3'&&(m[1]=='621'||m[1][1]=='3')?'62x3':'62x'+m[2];if(/^71[1-5]\d\.1$/.test(i))return'711x.1';if(/^62[346]1$/.test(i))return'6221';if(/^5(321|332|441)\.1$/.test(i))return'5311.1';if(/^54[13]2$/.test(i))return'54x2';if((m=i.match(/^(?:54[13]|641)([2-7])$/)))return'62x'+m[1];if(/^71(12|13|15|16|17|21|22|23|25|32|33|34|41|42|43|44)$/.test(i))return'711x';if((m=i.match(/^4156\.([5-8])$/)))return'4156.'+(m[1]%2?3:4);return i};
const con=i=>CT[cid(i)]||null,full=i=>TOPS[PG[i][2]][0]+' > '+PG[i][3].join(' > ');
/* what a button does, in our own words */
const W={'Clean Mode':'Adds the key to the background without cutting a hole in the background first.','Key Invert':'Swaps the black and white of the key, so the other part shows.','Key Position':'Moves the left and right edge of the key.','Key Priority':'Opens the page for which key lies in front.','Chroma Adjust':'Opens the fine settings of a chroma key.','Signal Select':'Opens the page for the fill and source signals.','Matte Adjust':'Opens the settings of the colour.',
'Luminance':'Cuts the key by brightness.','Linear':'Cuts the key by brightness too, with a smaller range of gain, so you can set it more precisely.','Chroma':'Cuts the key by colour, such as a green or blue background.','Color Vector':'Cuts the key by brightness and colour together.','Key Wipe Pattern':'Uses a wipe pattern as the shape of the key.',
'Key Bus':'Fills the key with the signal of the key bus.','Self':'The fill signal also cuts the key.','Auto Select':'The key signal that belongs to the fill signal cuts the key.','Split':'You choose the signal that cuts the key yourself.','Fill':'Changes the fill signal.','Source':'Changes the source signal.','Set Xpt':'Uses the chosen signal.','Video':'Works on the video signal.','Key':'Works on the key signal.',
'Normal Mix':'Cuts both the front picture and the background with the key.','Additive Mix':'Adds the front picture without cutting it. Good for natural edges, but remove the background colour first.','Plane':'Makes the background colour black below a brightness that you set.','Key Active':'With this off, you see only the front picture. Use that to adjust Color Cancel.','Window':'Changes how wide the range of colours is that counts as background.','Y Balance':'Replaces only the parts within a range of brightness.','FRGD CCR':'Changes the front picture itself, such as its gain.','Color Cancel':'Removes the background colour that shines on the front picture.','Cancel Key':'Gives the colour removal its own key settings.','Sample Mark':'Shows a white box on the monitor. Put it on the background colour.','Auto Start':'Sets the chroma key by itself, from the colour in the box.',
'Border':'Puts a border around it.','Drop Border':'Puts a border at the side and below.','Shadow':'Puts a shadow behind it.','Outline':'Shows only the outline.','Emboss':'Makes the edge look raised.','Separate Edge':'Lets you set the left, right, top and bottom edge one by one.','Soft Edge':'Makes the edge soft.','Fine Key':'Moves the edges of the key.','Key Drop':'Moves the key down by 8 or 4 lines, to make room for a border at the top.','Zabton':'Puts a soft coloured area behind the key.','Frame Delay':'Delays the signal by whole frames.',
'Key Mask':'Hides a part of the key.','Bkgd Mask':'Hides a part of the background, so that the key fill shows.','Box':'Uses a rectangle as the mask.','Pattern':'Uses a pattern as the mask.','Mask Invert':'Hides the other side instead.','Resizer':'Makes the key larger or smaller and moves it.','Rotation Enable':'Lets you turn the key.','Mosaic':'Turns the picture into tiles.','Defocus':'Makes the picture unsharp.','Video/Key':'Works on the video and the key.',
'Crop':'Cuts off the sides.','4:3 Crop':'Cuts the sides off, so that a 16:9 picture becomes 4:3.','Key Blink':'Lets the key come and go at a steady pace.','Edge Blink':'Swaps the key and its edge at a steady pace.','Mix':'Fades from one picture to the other.','Wipe':'Changes the picture along a pattern.','DME Wipe':'Changes the picture with an effect that moves or squeezes it.','NAM':'Shows the brighter of the two pictures at each point.','Nam':'Shows the brighter of the two pictures at each point.','Super Mix':'Keeps the old picture at full strength for the first half, while the new one comes in.','Preset Color Mix':'Goes to a colour first, and then to the new picture.','Utility 1 Bus':'Uses the picture on the utility bus.','Matte':'Uses a colour.',
'Position':'Moves it over the screen.','Center':'Puts it back in the middle.','Auto Center':'Moves the pattern to the middle while the change runs.','Aspect':'Changes the width compared to the height.','Multi':'Repeats the pattern across the screen.','Angle':'Turns the pattern to an angle.','Speed':'Lets the pattern turn.','Size':'Sets the size.','Pairing':'Turns the pattern into strips, like a Venetian blind.','H':'Makes horizontal waves in the pattern.','V':'Makes vertical waves in the pattern.','Color Invert':'The manual shows this button but does not explain it.','Flat Color':'Uses one colour.','Mix Color':'Mixes two colours along a pattern.','Color1':'Sets the first colour.','Color2':'Sets the second colour.',
'Cut':'The crop stays until the end, and then disappears at once.','Last 5%':'Removes the crop during the last 5% of the transition.','Last 30%':'Removes the crop during the last 30% of the transition.','Store':'Saves it.','Delete':'Deletes it.','Rename':'Gives it another name.','Bank Sel':'Goes to another bank.','Recall':'Reads it back.','Pair':'Uses two memories together, one for the picture and one for the key.','Find':'Searches by name.','Direct Recall':'With this on, a press on a small picture recalls it at once.','Freeze Enable':'Prepares the memory for a freeze.','Freeze & Store':'With this on, a freeze is also saved as a file.','Box Mask':'Hides the area outside a box.','Mask Link':'Uses the same mask for both sources.','Undo':'Goes back to how it was.','Frame':'Uses the whole frame.','Field':'Uses one field.','V/K Mode':'Records a picture together with its key.','Record Enable':'Prepares the memory for recording.','Create Key Frame':'Makes a keyframe effect from the pictures.','Append Key Frame':'Adds the pictures to the effect that is there.',
'Trim':'Lets you choose the part of the clip that plays.','Loop':'Plays the clip again and again.','Cue':'Goes to the start point.','Play':'Starts playing.','Stop':'Stops.','Rewind':'Goes back.','FF':'Goes forward fast.','Record':'Starts recording.','Record Start':'Starts recording.','Record Stop':'Stops recording.','Ancillary Enable':'Also keeps the extra data in the signal.','Lock':'Protects it from changes.','Couple':'Joins two files into a pair.','Separate':'Splits a pair into two files.','Refresh Status':'Reads the state again.','Format':'Erases and prepares the disk.','Copy':'Copies it.','Swap':'Swaps the two.','Safe Title':'Shows the safe title lines on that output.','Unity':'Puts the correction back to neutral.','Test Fire':'Sends the command once, as a test.','Set':'Uses what you chose.','Clear':'Clears it.','Default':'Puts the standard setting back.','Execute':'Carries it out.',
'Active Region':'Shows only the regions whose buttons are lit on the Flexi Pad.','Assign':'Links the chosen region to a register.','Merge':'Joins two effects.','W/o Name':'Copies without the name.','Effect Dissolve':'Fades to the new settings.','Auto Transition':'Starts an auto transition when you recall it.','GPI Output':'Sends a pulse to another device when you recall it.','Auto Run':'Starts the effect when you recall the shotbox.','Src Patch Link':'Uses the source patch table while loading.','Auto Insert':'Adds everything you do in the menus to the macro.','Pause Set':'Adds a pause.','Modify':'Changes the chosen event.','Insert Before':'Puts the event before the chosen one.','Insert After':'Puts the event after the chosen one.','Append':'Adds the event at the end.','Auto Config':'Looks for all devices on the network and sets them up.','Define':'Saves the list of devices for the next start.','Group ID':'Gives this system its group number, 1 to 8.','Signal Format':'Chooses the video format.','FC Format Execute':'Uses the new format of the format converter only. Pictures in memory stay.','Tri Sync':'The reference signal is tri-level sync.','BB':'The reference signal is black burst.','Independ':'Lets you set each one separately.','Resume':'Starts with the settings from before power-off.','Custom':'Starts with saved or factory settings.','User':'Uses your own saved settings.','Factory':'Uses the factory settings.','Setup Define':'Saves the setup as your own start settings.','Initial Status Define':'Saves the present state as your own start state.','Reset':'Restarts the device.','All Clear':'Puts everything back to the factory state.','FM Ancillary':'Saves clips together with the extra data in the signal.','Set Primary':'Makes this the removable disk for the File menu.','Lock Item Select':'Marks a setup page to be locked.','Enable':'Turns it on.','Disable':'Turns it off.','Inhibit':'Blocks it.','Next Trans Link':'Also links the next transition buttons.','All Select':'Chooses everything.','Hold':'Works only while you hold the button.','Off':'Turns it off.','On':'Turns it on.','Shift All Bus':'Shifts all rows at once.','Side Flags Btn Assign':'Makes the last cross-point button switch the side flags.','Auto Side Flags':'Puts side flags on by itself when you choose a 4:3 signal.','Auto Crop':'Crops 4:3 pictures by itself during a DME wipe.','Through Mode':'Passes the signal through without processing.','Conversion':'','Adaptive':'Switches between frame and field by itself.','Edge Crop':'Cuts the left and right side, or adds black there.','Letter Box':'Cuts the top and bottom.','Squeeze':'Stretches or squeezes the picture.','Enhancer':'Opens the sharpness settings.','V Blank Mask':'Hides the first lines of the picture.','Split 4':'Divides the monitor picture in 4.','Split 10':'Divides the monitor picture in 10.','Bus Toggle':'On: the background rows swap after a transition. Off: each row keeps its job.','FM Auto Store':'Names and saves freeze pictures by itself.','Bus CCR':'Turns on colour correction for a bus.','Transition Only':'Links the transition only.','Error Popup':'Shows a window when an error happens.','Screen Saver':'Turns the screen saver on.','Panel Sleep Mode':'Turns the panel lights off after a time without use.','Touch Beep':'Gives a beep when you touch the screen.','Touch Panel Calibration':'Corrects the place of your touches.','Multi Program':'Gives an M/E up to four different program outputs.','Beveled Edge':'Gives the edge a raised look.','Light':'The edge gets light and shade.','Key Border':'Puts a border around the key.','Art Edge':'Turns the art edge on.','Round Corner':'Makes the corners round.','Flex Shadow':'Turns the shadow on.','Combine Shadow':'Puts the shadow of all channels together.','Drop Shadow':'A simple shadow. Only with the MKS-6570.','Skew':'Slants the shadow.','Perspective':'Gives the shadow perspective.','Axis Loc':'Moves the point around which the shadow turns.','Wipe Crop':'Turns the wipe crop on.','Invert':'Swaps the inside and the outside.','Blur':'Smears the picture.','Multi Move':'Turns the effect on.','Sepia':'Gives the picture one tint, like an old photo.','Mono':'Makes the picture black and white.','Poster/Solar':'Uses only a few steps of brightness, or turns the bright parts round.','Nega Y':'Turns the brightness round, like a negative.','Nega C':'Turns the colours round, like a negative.','Contrast':'Changes the contrast.','Mask':'Opens the page that limits the effect to a part of the picture.','Hard Freeze':'Holds the picture still.','Time Strobe':'Freezes the picture again and again at a steady pace.','Film':'Makes the picture move in steps, like film.','Corner Pinning':'Turns the effect on.','Corner Marker':'Shows marks on the corners.','Reset Corner':'Puts the chosen corner back.','Lighting':'Turns the light on.','Trail':'Turns the trail on.','Trail Eraser':'Wipes the trail away.','Motion Decay':'Turns the effect on.','Decay Eraser':'Wipes the old pictures away.','KF Strobe':'Turns the effect on.','KF Strobe Eraser':'Wipes the still pictures away.','Wind':'Turns the effect on.','Wind Eraser':'Wipes the trail away.','DUST':'Makes the trail break up into grains.','Spot Lighting':'Turns the light on.','Test Sphere':'Shows a ball, so that you can see how the light falls.','Bkgd':'Turns the background on.','Wrap Around':'A picture that leaves on one side comes back on the other side.','Graphic':'Shows the lines on the monitor.','Axis':'Shows the axes.','Axis Name':'Shows the names of the axes.','Ch ID':'Shows the number of the channel.','Wire Frame':'Shows the picture as a wire frame.','Grid':'Shows a grid.','Monitor Out':'Also shows the lines on the monitor output.','Sketch':'Turns the effect on.','Metal':'Turns the effect on.','Dim':'Makes the picture darker with the distance.','Fade':'Fades the picture to a colour with the distance.','Glow':'Turns the glow on.','Brick':'Turns the effect on.','Aspect Execute':'Uses the chosen picture shape.','Make Package':'Puts the chosen surfaces together in one file on the removable disk.','Activate License':'Opens the keyboard. Enter the 16 characters of the key.','Auto Erase':'Hides the lines after a while.','Matte Illeg Col Limit':'Keeps the colours that the effects unit makes within the allowed range.','Action Set':'Uses the action that you chose in the list.','H Set':'Uses the choice for a high level.','L Set':'Uses the choice for a low level.','Recue':'Goes back to the start of the clip and stops.','Player':'The recorder is used for playing.','Recorder':'The recorder is used for recording.','Clean Defocus':'The manual shows this button but does not explain it.'};
/* the drawn pages: pictures in the manual */
const PICP={'1111':39,'1111.3':76,'1115':90,'1157':99,'1176':132,'1177':266,'2210':290,'2511':120,'2521':128,'2522':129,'2523':130,'3311':144,'4100':163,'5111':144,'5431':288,'6111':238,'6113.1':251,'6117':242,'7111':291,'7131':295,'7131.1':296,'7142.2':280,'7142.3':282,'7144.2':289,'7211':368,'7212':369,'7212.1':369,'7311':314,'7313.4':306,'7316.9':310,'7321.7':318,'7332.2':340,'7335.2':347,'7355.4':361,'7355.6':361,'7411':417,'7412':417,'7431':370,'0023.1':288};
const pic=i=>{const c=cid(i);return PICP[c]&&(c!='6221')?c:0};
