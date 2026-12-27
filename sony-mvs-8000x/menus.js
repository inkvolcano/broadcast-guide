/* Sony MVS-8000X and MVS-7000X menus. Source: MVS-8000X System / MVS-7000X System User's Guide, software 12.50. Menu Tree p. 496-518, pages of the text in C0. Printed page = PDF page. */
const TOPS=[["M/E-1",[[1,"Key1",0,[[1,"Type","1111"],[2,"Edge","1112"],[3,"Main Mask","1113"],[4,"Sub Mask","1114"],[5,"Processed Key/Resizer","1115"],[6,"Transition","1116"],[7,"Video Process","1117"]]],[2,"Key2",0,[]],[3,"Key3",0,[]],[4,"Key4",0,[]],[5,"Wipe",0,[[1,"Main Pattern","1151"],[2,"Pattern Mix","1152"],[3,"Sub Pattern","1153"],[4,"Edge/Direction","1154"],[5,"Main Modify","1155"],[6,"Sub Modify","1156"],[7,"Wipe Snapshot","1157"]]],[6,"DME Wipe",0,[[1,"1ch","1161"],[2,"2ch","1162"],[3,"3ch","1163"],[4,"Edge/Direction","1164"],[5,"Modify","1165"],[7,"DME Wipe Snapshot","1167"]]],[7,"Misc",0,[[1,"Transition","1171"],[2,"Video Process","1172"],[3,"Key Priority","1173"],[4,"Next Key Priority","1174"],[5,"Key Assign","1175"],[6,"Clip Transition","1176"],[7,"Snapshot","1177"]]]],[],0],["PGM/PST",[[1,"DSK1",0,[[1,"Type","1411"],[2,"Edge","1412"],[3,"Main Mask","1413"],[4,"Sub Mask","1414"],[5,"Processed Key/Resizer","1415"],[6,"Transition","1416"],[7,"Video Process","1417"]]],[2,"DSK2",0,[]],[3,"DSK3",0,[]],[4,"DSK4",0,[]],[5,"Wipe",0,[[1,"Main Pattern","1451"],[2,"Pattern Mix","1452"],[3,"Sub Pattern","1453"],[4,"Edge/Direction","1454"],[5,"Main Modify","1455"],[6,"Sub Modify","1456"],[7,"Wipe Snapshot","1457"]]],[6,"DME Wipe",0,[[1,"1ch","1461"],[2,"2ch","1462"],[3,"3ch","1463"],[4,"Edge/Direction","1464"],[5,"Modify","1465"],[7,"DME Wipe Snapshot","1467"]]],[7,"Misc",0,[[1,"Transition","1471"],[2,"Video Process","1472"],[3,"Key Priority","1473"],[4,"Next Key Priority","1474"],[5,"Key Assign","1475"],[6,"Clip Transition","1476"],[7,"Snapshot","1477"]]]],[],0],["Color Bkgd",[[1,"Color Bkgd1","2210",[]],[2,"Color Bkgd2","2220",[]]],[],0],["Aux",[[1,"Aux Bus",0,[[1,"Video Process","2311"],[2,"CCR","2312"]]]],[],0],["CCR",[[1,"CCR1",0,[[1,"Input Process","2411"],[2,"Primary CCR","2412"],[3,"Secondary CCR","2413"],[5,"Luminance Process","2415"],[6,"Spot CCR/Output","2416"],[7,"YUV Clip/RGB Clip","2417"]]],[2,"CCR2",0,[[1,"Input Process","2421"],[2,"Primary CCR","2422"],[3,"Secondary CCR","2423"],[5,"Luminance Process","2425"],[6,"Spot CCR/Output","2426"],[7,"YUV Clip/RGB Clip","2427"]]],[5,"Copy/Swap","2451",[]]],[],0],["Frame Memory",[[1,"Still",0,[[1,"Recall","2511"],[2,"Freeze/Store","2512"],[4,"Animation Record","2514"],[5,"Create Key Frame","2515"]]],[2,"Clip",0,[[1,"Recall","2521"],[2,"Play","2522"],[3,"Record","2523"],[5,"Ancillary Enable","2525"]]],[3,"Reposition/Lock",0,[[1,"Reposition","2531"],[2,"Lock","2532"]]],[4,"File",0,[[1,"Pair Recombination","2541"],[2,"Auto Extraction","2542"],[4,"Move","2544"],[5,"Delete","2545"],[6,"Rename","2546"]]],[5,"Folder","2551",[]],[6,"External Device",0,[[1,"Ext HDD Format","2561"],[2,"Ext HDD Backup/Restore","2562"],[4,"Backup to DDR/VTR","2564"],[5,"Restore from DDR/VTR","2565"]]]],[],0],["Copy/Swap",[[1,"Copy/Swap",0,[[1,"M/E","3111"],[2,"Key","3112"],[3,"Wipe","3113"],[4,"DME Wipe","3114"],[5,"Matte","3115"],[6,"Color","3116"],[7,"DME","3117"]]],[2,"Copy",0,[[1,"Format Converter","3121"]]]],[],0],["Misc",[[1,"Enable",0,[[1,"Port Enable","3211"],[3,"Side Flags","3213"]]],[2,"Safe Title","3221",[]],[3,"Transition",0,[[1,"Key/ME/FTB","3231"],[2,"Aux Mix","3232"]]]],[],0],["Status",[[1,"DME Status","3311",[]]],[],0],["DME",[[1,"Edge",0,[[1,"Border/Crop","4111"],[2,"Beveled Edge","4112"],[3,"Key Border","4113"],[4,"Art Edge","4114"],[5,"Flex Shadow","4115"],[6,"Wipe Crop","4116"],[7,"Color Mix","4117"]]],[2,"Video Modify",0,[[1,"Defocus/Blur","4121"],[2,"Multi Move","4122"],[3,"Color Modify","4123"],[4,"Mosaic","4124"],[7,"Mask","4127"]]],[3,"Freeze",0,[[1,"Freeze","4131"]]],[4,"Non Linear/Corner Pin",0,[[1,"Non Linear","4141"],[2,"Corner Pinning","4142"]]],[5,"Light/Trail",0,[[1,"Lighting","4151"],[2,"Trail","4152"],[3,"Motion Decay","4153"],[4,"KF Strobe","4154"],[5,"Wind","4155"],[6,"Spot Lighting","4156"]]],[6,"Input/Output",0,[[1,"Bkgd","4161"],[2,"Video/Key","4162"],[3,"Process","4163"],[4,"Graphic","4164"]]],[7,"Enhanced Video Modify",0,[[1,"Sketch","4171"],[2,"Metal","4172"],[3,"Dim & Fade","4173"],[4,"Glow","4174"]]]],[],"4100"],["Global Effect",[[1,"Ch1-Ch4",0,[[1,"Combiner Priority","4211"],[2,"Brick","4212"],[3,"Shadow","4213"],[7,"Combine Gp Select","4217"]]],[2,"Ch5-Ch8",0,[[1,"Combiner Priority","4221"],[2,"Brick","4222"],[3,"Shadow","4223"],[7,"Combine Gp Select","4227"]]]],[],"4200"],["Router",[[1,"Router Control",0,[[1,"Router Control","5111"]]]],[],0],["Device",[[1,"GPI Timeline",0,[[1,"GPI Timeline","5311"]]],[2,"P-Bus Timeline",0,[[1,"P-Bus Timeline","5321"]]],[3,"DDR/VTR",0,[[1,"Cueup & Play","5331"],[2,"Timeline","5332"],[3,"File List","5333"]]]],[],0],["Macro",[[1,"Register",0,[[2,"Lock","5412"],[3,"Copy","5413"],[6,"Delete","5416"],[7,"Rename","5417"]]],[2,"Attachment","5421",[]],[3,"Menu Macro Register",0,[[1,"Recall & Run","5431"],[2,"Lock","5432"],[3,"Copy","5433"],[6,"Delete","5436"],[7,"Rename","5437"]]],[4,"Timeline",0,[[1,"Timeline","5441"]]]],[],0],["Key Frame",[],[[1,"Time Line","6111"],[3,"Path","6113"],[4,"DME User PGM","6114"],[5,"Timeline Assign","6115"],[7,"Region Select","6117"]],0],["Effect",[[1,"Master Timeline",0,[[1,"Store","6211"],[2,"Lock","6212"],[3,"Copy","6213"],[4,"Move","6214"],[5,"Swap","6215"],[6,"Delete","6216"],[7,"Rename","6217"]]],[2,"Effect 1-99",0,[[1,"Attribute","6221"],[2,"Lock","6222"],[3,"Copy/Merge","6223"],[4,"Move","6224"],[5,"Swap","6225"],[6,"Delete","6226"],[7,"Rename","6227"]]],[3,"User DME Wipe Effect 101-199",0,[[1,"Attribute","6231"],[2,"Lock","6232"],[3,"Copy/Merge","6233"],[4,"Move","6234"],[5,"Swap","6235"],[6,"Delete","6236"],[7,"Rename","6237"]]],[4,"User DME Wipe Effect 201-299",0,[[1,"Attribute","6241"],[2,"Lock","6242"],[3,"Copy/Merge","6243"],[4,"Move","6244"],[5,"Swap","6245"],[6,"Delete","6246"],[7,"Rename","6247"]]],[5,"User DME Wipe Effect 301-399",0,[[1,"Attribute","6251"],[2,"Lock","6252"],[3,"Copy/Merge","6253"],[4,"Move","6254"],[5,"Swap","6255"],[6,"Delete","6256"],[7,"Rename","6257"]]],[6,"DEV/PBUS Effect 1-250",0,[[2,"Lock","6262"],[3,"Copy/Merge","6263"],[4,"Move","6264"],[5,"Swap","6265"],[6,"Delete","6266"],[7,"Rename","6267"]]]],[],"6200"],["Snapshot",[[1,"Master Snapshot",0,[[1,"Store","6311"],[2,"Lock","6312"],[3,"Copy","6313"],[4,"Move","6314"],[5,"Swap","6315"],[6,"Delete","6316"],[7,"Rename","6317"]]],[2,"Snapshot",0,[[1,"Attribute","6321"],[2,"Lock","6322"],[3,"Copy","6323"],[4,"Move","6324"],[5,"Swap","6325"],[6,"Delete","6326"],[7,"Rename","6327"]]],[3,"Wipe Snapshot",0,[[2,"Lock","6332"],[3,"Copy","6333"],[4,"Move","6334"],[5,"Swap","6335"],[6,"Delete","6336"],[7,"Rename","6337"]]],[4,"DME Snapshot",0,[[2,"Lock","6342"],[3,"Copy","6343"],[4,"Move","6344"],[5,"Swap","6345"],[6,"Delete","6346"],[7,"Rename","6347"]]],[5,"Key Snapshot",0,[[1,"Attribute","6351"],[2,"Lock","6352"],[3,"Copy","6353"],[4,"Move","6354"],[5,"Swap","6355"],[6,"Delete","6356"],[7,"Rename","6357"]]]],[],"6300"],["Shotbox",[[1,"Register",0,[[1,"Store/Recall","6411"],[2,"Lock","6412"],[3,"Copy","6413"],[4,"Move","6414"],[5,"Swap","6415"],[6,"Delete","6416"],[7,"Rename","6417"]]]],[],0],["File",[[1,"Setup, Init, VKMem",0,[[1,"Setup","7111"],[2,"Initial Status","7112"],[3,"Key Memory","7113"],[4,"Video Proc Memory","7114"],[5,"User Setup","7115"],[6,"Export User Source Name","7116"],[7,"Import User Source Name","7117"]]],[2,"Effect",0,[[1,"Effect 1-99","7121"],[2,"User DME Wipe Effect 101-199","7122"],[3,"User DME Wipe Effect 201-299","7123"],[4,"User DME Wipe Effect 301-399","7124"],[5,"DEV/PBUS Effect 1-250","7125"]]],[3,"Snapshot",0,[[1,"Snapshot","7131"],[2,"Wipe Snapshot","7132"],[3,"DME Snapshot","7133"],[4,"Key Snapshot","7134"]]],[4,"Shotbox, Macro",0,[[1,"Shotbox","7141"],[2,"Macro","7142"],[3,"Macro Attachment","7143"],[4,"Menu Macro","7144"]]],[5,"Frame Mem",0,[[1,"Frame Memory","7151"],[2,"Frame Memory Folder","7152"],[3,"File Name Data","7153"]]],[6,"All, External File",0,[[1,"All","7161"],[2,"Import/Export","7162"]]],[7,"Configure",0,[[1,"Directory","7171"],[2,"Unit ID Copy","7172"],[3,"Group ID Copy","7173"]]]],[],0],["User Setup",[[1,"Source Patch",0,[[1,"User Source Name","7211"],[2,"Patch Table","7212"]]]],[],0],["Engineering Setup",[[1,"System",0,[[1,"Network Config","7311"],[2,"System Config","7312"],[3,"Format","7313"],[4,"Start Up","7314"],[5,"Initialize","7315"],[6,"Install/Unit Config","7316"],[7,"Maintenance","7317"]]],[2,"Panel",0,[[1,"Config","7321"],[2,"Xpt Assign","7322"],[3,"Aux Assign","7323"],[4,"Prefs/Utility","7324"],[5,"Device Interface","7325"],[6,"Operation","7326"],[7,"Maintenance","7327"]]],[3,"Switcher",0,[[1,"Config","7331"],[2,"Input","7332"],[3,"Output","7333"],[4,"Transition","7334"],[5,"Key/Wipe/FM/CCR","7335"],[6,"Link","7336"],[7,"Device Interface","7337"]]],[4,"DME",0,[[1,"Input","7341"],[3,"Output","7343"],[4,"Device Interface","7344"]]],[5,"DCU",0,[[1,"Input Config","7351"],[2,"GPI Input Assign","7352"],[3,"Output Config","7353"],[4,"GPI Output Assign","7354"],[5,"Serial Port Assign","7355"]]],[6,"Router/Tally",0,[[1,"Router","7361"],[2,"Group Tally","7362"],[3,"Wiring","7363"],[4,"Tally Enable","7364"],[5,"Tally Copy","7365"],[6,"Parallel Tally","7366"],[7,"Serial Tally","7367"]]]],[],0],["Diag",[[1,"Error Info",0,[[1,"Error Status","7411"],[2,"Error Log","7412"]]],[3,"System Info",0,[[1,"LAN Status","7431"]]]],[],0]];
const PG={"1111":["Type",2,0,["Key1","Type"],["1111.1","1111.2","1116.2","1151","1111.3","1173"],496,0],"1111.1":["Chroma Adjust",2,0,["Key1","Type","Chroma Adjust"],[],496,"1111"],"1111.2":["Matte Adjust",1,0,["Key1","Type","Matte Adjust"],["1112.2","1116.2","1112.1","1116.1"],496,"1111"],"1112.2":["Mix Ptn Select",1,0,["Key1","Edge","Matte Adjust","Mix Ptn Select"],[],497,"1112.1"],"1116.2":["Pattern Select",0,0,["Key1","Transition","Wipe Adjust","Pattern Select"],[],497,"1116.1"],"1112.1":["Matte Adjust",2,0,["Key1","Edge","Matte Adjust"],["1112.2"],497,"1112"],"1116.1":["Wipe Adjust",2,0,["Key1","Transition","Wipe Adjust"],["1116.2"],497,"1116"],"1151":["Main Pattern",1,0,["Wipe","Main Pattern"],[],497,0],"1111.3":["Signal Select",0,0,["Key1","Type","Signal Select"],[],496,"1111"],"1173":["Key Priority",0,0,["Misc","Key Priority"],[],498,0],"1112":["Edge",1,0,["Key1","Edge"],["1112.1","1112.3","1112.4"],497,0],"1112.3":["Zabton Adjust",1,0,["Key1","Edge","Zabton Adjust"],["1112.2","1116.2","1113","1112.1","1116.1"],497,"1112"],"1113":["Main Mask",2,0,["Key1","Main Mask"],["1113.1"],497,0],"1112.4":["Key Delay Mode",0,0,["Key1","Edge","Key Delay Mode"],[],497,"1112"],"1113.1":["Mask Ptn Select",1,0,["Key1","Main Mask","Mask Ptn Select"],[],497,"1113"],"1114":["Sub Mask",1,0,["Key1","Sub Mask"],["1151"],497,0],"1115":["Processed Key/Resizer",1,0,["Key1","Processed Key/Resizer"],["1115.1","1115.2","1115.3","1115.4","1115.6"],497,0],"1115.1":["Monitor",0,0,["Key1","Processed Key/Resizer","Monitor"],[],497,"1115"],"1115.2":["Border/Crop",1,0,["Key1","Processed Key/Resizer","Border/Crop"],[],497,"1115"],"1115.3":["Resizer Process",1,0,["Key1","Processed Key/Resizer","Resizer Process"],[],497,"1115"],"1115.4":["Enhanced Effect",1,0,["Key1","Processed Key/Resizer","Enhanced Effect"],["1115.5"],497,"1115"],"1115.5":["Mask",1,0,["Key1","Processed Key/Resizer","Enhanced Effect","Mask"],[],497,"1115.4"],"1115.6":["Rotation",1,0,["Key1","Processed Key/Resizer","Rotation"],[],497,"1115"],"1116":["Transition",2,0,["Key1","Transition"],["1116.1","1116.3"],497,0],"1116.3":["DME Wipe Adjust",1,0,["Key1","Transition","DME Wipe Adjust"],["1116.4","1116.5","1116.7"],497,"1116"],"1116.4":["1ch Pattern Select",0,0,["Key1","Transition","DME Wipe Adjust","1ch Pattern Select"],[],497,"1116.3"],"1116.5":["2ch Pattern Select",0,0,["Key1","Transition","DME Wipe Adjust","2ch Pattern Select"],[],497,"1116.3"],"1116.7":["Remove From Begin",0,0,["Key1","Transition","DME Wipe Adjust","Remove From Begin"],[],497,"1116.3"],"1117":["Video Process",1,0,["Key1","Video Process"],[],497,0],"1152":["Pattern Mix",1,0,["Wipe","Pattern Mix"],[],497,0],"1153":["Sub Pattern",1,0,["Wipe","Sub Pattern"],[],497,0],"1154":["Edge/Direction",2,0,["Wipe","Edge/Direction"],["1154.1"],497,0],"1154.1":["Matte Adjust",2,0,["Wipe","Edge/Direction","Matte Adjust"],["1154.2"],497,"1154"],"1154.2":["Mix Ptn Select",1,0,["Wipe","Edge/Direction","Matte Adjust","Mix Ptn Select"],[],497,"1154.1"],"1155":["Main Modify",2,0,["Wipe","Main Modify"],["1155.1"],497,0],"1155.1":["Multi Adjust",1,0,["Wipe","Main Modify","Multi Adjust"],[],497,"1155"],"1156":["Sub Modify",2,0,["Wipe","Sub Modify"],["1156.1"],497,0],"1156.1":["Multi Adjust",1,0,["Wipe","Sub Modify","Multi Adjust"],[],497,"1156"],"1157":["Wipe Snapshot",0,0,["Wipe","Wipe Snapshot"],["1167"],497,0],"1167":["DME Wipe Snapshot",0,0,["DME Wipe","DME Wipe Snapshot"],["1157"],498,0],"1161":["1ch",0,0,["DME Wipe","1ch"],[],498,0],"1162":["2ch",1,0,["DME Wipe","2ch"],[],498,0],"1163":["3ch",1,0,["DME Wipe","3ch"],[],498,0],"1164":["Edge/Direction",2,0,["DME Wipe","Edge/Direction"],["1154.1"],498,0],"1165":["Modify",1,0,["DME Wipe","Modify"],["1165.1"],498,0],"1165.1":["Remove From Begin",0,0,["DME Wipe","Modify","Remove From Begin"],[],498,"1165"],"1171":["Transition",2,0,["Misc","Transition"],["1176"],498,0],"1176":["Clip Transition",2,0,["Misc","Clip Transition"],["1176.1","1171","1177"],498,0],"1172":["Video Process",1,0,["Misc","Video Process"],[],498,0],"1174":["Next Key Priority",0,0,["Misc","Next Key Priority"],[],498,0],"1175":["Key Assign",0,0,["Misc","Key Assign"],[],498,0],"1176.1":["Clip",0,0,["Misc","Clip Transition","Clip"],[],498,"1176"],"1177":["Snapshot",0,0,["Misc","Snapshot"],[],498,0],"1411":["Type",2,1,["DSK1","Type"],["1411.1","1411.2","1416.2","1451","1411.3","1473"],499,0],"1411.1":["Chroma Adjust",2,1,["DSK1","Type","Chroma Adjust"],[],499,"1411"],"1411.2":["Matte Adjust",1,1,["DSK1","Type","Matte Adjust"],["1412.2","1416.2","1412.1","1416.1"],499,"1411"],"1412.2":["Mix Ptn Select",1,1,["DSK1","Edge","Matte Adjust","Mix Ptn Select"],[],499,"1412.1"],"1416.2":["Pattern Select",0,1,["DSK1","Transition","Wipe Adjust","Pattern Select"],[],499,"1416.1"],"1412.1":["Matte Adjust",2,1,["DSK1","Edge","Matte Adjust"],["1412.2"],499,"1412"],"1416.1":["Wipe Adjust",2,1,["DSK1","Transition","Wipe Adjust"],["1416.2"],499,"1416"],"1451":["Main Pattern",1,1,["Wipe","Main Pattern"],[],500,0],"1411.3":["Signal Select",0,1,["DSK1","Type","Signal Select"],[],499,"1411"],"1473":["Key Priority",0,1,["Misc","Key Priority"],[],500,0],"1412":["Edge",1,1,["DSK1","Edge"],["1412.1","1412.3","1412.4"],499,0],"1412.3":["Zabton Adjust",1,1,["DSK1","Edge","Zabton Adjust"],["1412.2","1416.2","1413","1412.1","1416.1"],499,"1412"],"1413":["Main Mask",2,1,["DSK1","Main Mask"],["1413.1"],499,0],"1412.4":["Key Delay Mode",0,1,["DSK1","Edge","Key Delay Mode"],[],499,"1412"],"1413.1":["Mask Ptn Select",1,1,["DSK1","Main Mask","Mask Ptn Select"],[],499,"1413"],"1414":["Sub Mask",1,1,["DSK1","Sub Mask"],["1451"],499,0],"1415":["Processed Key/Resizer",1,1,["DSK1","Processed Key/Resizer"],["1415.1","1415.2","1415.3","1415.4","1415.6"],499,0],"1415.1":["Monitor",0,1,["DSK1","Processed Key/Resizer","Monitor"],[],499,"1415"],"1415.2":["Border/Crop",1,1,["DSK1","Processed Key/Resizer","Border/Crop"],[],499,"1415"],"1415.3":["Resizer Process",1,1,["DSK1","Processed Key/Resizer","Resizer Process"],[],499,"1415"],"1415.4":["Enhanced Effect",1,1,["DSK1","Processed Key/Resizer","Enhanced Effect"],["1415.5"],499,"1415"],"1415.5":["Mask",1,1,["DSK1","Processed Key/Resizer","Enhanced Effect","Mask"],[],499,"1415.4"],"1415.6":["Rotation",1,1,["DSK1","Processed Key/Resizer","Rotation"],[],499,"1415"],"1416":["Transition",2,1,["DSK1","Transition"],["1416.1","1416.3"],499,0],"1416.3":["DME Wipe Adjust",1,1,["DSK1","Transition","DME Wipe Adjust"],["1416.4","1416.5","1416.7"],499,"1416"],"1416.4":["1ch Pattern Select",0,1,["DSK1","Transition","DME Wipe Adjust","1ch Pattern Select"],[],499,"1416.3"],"1416.5":["2ch Pattern Select",0,1,["DSK1","Transition","DME Wipe Adjust","2ch Pattern Select"],[],499,"1416.3"],"1416.7":["Remove From Begin",0,1,["DSK1","Transition","DME Wipe Adjust","Remove From Begin"],[],499,"1416.3"],"1417":["Video Process",1,1,["DSK1","Video Process"],[],499,0],"1452":["Pattern Mix",1,1,["Wipe","Pattern Mix"],[],500,0],"1453":["Sub Pattern",1,1,["Wipe","Sub Pattern"],[],500,0],"1454":["Edge/Direction",2,1,["Wipe","Edge/Direction"],["1454.1"],500,0],"1454.1":["Matte Adjust",2,1,["Wipe","Edge/Direction","Matte Adjust"],["1454.2"],500,"1454"],"1454.2":["Mix Ptn Select",1,1,["Wipe","Edge/Direction","Matte Adjust","Mix Ptn Select"],[],500,"1454.1"],"1455":["Main Modify",2,1,["Wipe","Main Modify"],["1455.1"],500,0],"1455.1":["Multi Adjust",1,1,["Wipe","Main Modify","Multi Adjust"],[],500,"1455"],"1456":["Sub Modify",2,1,["Wipe","Sub Modify"],["1456.1"],500,0],"1456.1":["Multi Adjust",1,1,["Wipe","Sub Modify","Multi Adjust"],[],500,"1456"],"1457":["Wipe Snapshot",0,1,["Wipe","Wipe Snapshot"],["1467"],500,0],"1467":["DME Wipe Snapshot",0,1,["DME Wipe","DME Wipe Snapshot"],["1457"],500,0],"1461":["1ch",0,1,["DME Wipe","1ch"],[],500,0],"1462":["2ch",1,1,["DME Wipe","2ch"],[],500,0],"1463":["3ch",1,1,["DME Wipe","3ch"],[],500,0],"1464":["Edge/Direction",2,1,["DME Wipe","Edge/Direction"],["1454.1"],500,0],"1465":["Modify",1,1,["DME Wipe","Modify"],["1465.1"],500,0],"1465.1":["Remove From Begin",0,1,["DME Wipe","Modify","Remove From Begin"],[],500,"1465"],"1471":["Transition",2,1,["Misc","Transition"],["1476"],500,0],"1476":["Clip Transition",2,1,["Misc","Clip Transition"],["1476.1","1471","1477"],500,0],"1472":["Video Process",1,1,["Misc","Video Process"],[],500,0],"1474":["Next Key Priority",0,1,["Misc","Next Key Priority"],[],500,0],"1475":["Key Assign",0,1,["Misc","Key Assign"],[],500,0],"1476.1":["Clip",0,1,["Misc","Clip Transition","Clip"],[],500,"1476"],"1477":["Snapshot",0,1,["Misc","Snapshot"],[],500,0],"2210":["Color Bkgd1",2,2,["Color Bkgd1"],["2210.1"],501,0],"2210.1":["Mix Ptn Select",2,2,["Color Bkgd1","Mix Ptn Select"],[],501,"2210"],"2220":["Color Bkgd2",2,2,["Color Bkgd2"],["2220.1"],501,0],"2220.1":["Mix Ptn Select",2,2,["Color Bkgd2","Mix Ptn Select"],[],501,"2220"],"2311":["Video Process",1,3,["Aux Bus","Video Process"],[],501,0],"2312":["CCR",1,3,["Aux Bus","CCR"],[],501,0],"2411":["Input Process",1,4,["CCR1","Input Process"],[],501,0],"2412":["Primary CCR",2,4,["CCR1","Primary CCR"],["2412.1","2412.3"],501,0],"2412.1":["Mask 1 Adjust",2,4,["CCR1","Primary CCR","Mask 1 Adjust"],["2412.2"],501,"2412"],"2412.2":["Mask Ptn Select",1,4,["CCR1","Primary CCR","Mask 1 Adjust","Mask Ptn Select"],[],501,"2412.1"],"2412.3":["Mask 2 Adjust",2,4,["CCR1","Primary CCR","Mask 2 Adjust"],["2412.4"],501,"2412"],"2412.4":["Mask Ptn Select",1,4,["CCR1","Primary CCR","Mask 2 Adjust","Mask Ptn Select"],[],501,"2412.3"],"2413":["Secondary CCR",2,4,["CCR1","Secondary CCR"],["2412.1","2412.3"],501,0],"2415":["Luminance Process",1,4,["CCR1","Luminance Process"],[],501,0],"2416":["Spot CCR/Output",2,4,["CCR1","Spot CCR/Output"],["2412.1","2412.3"],501,0],"2417":["YUV Clip/RGB Clip",1,4,["CCR1","YUV Clip/RGB Clip"],[],501,0],"2421":["Input Process",1,4,["CCR2","Input Process"],[],502,0],"2422":["Primary CCR",2,4,["CCR2","Primary CCR"],["2422.1","2422.3"],502,0],"2422.1":["Mask 1 Adjust",2,4,["CCR2","Primary CCR","Mask 1 Adjust"],["2422.2"],502,"2422"],"2422.2":["Mask Ptn Select",1,4,["CCR2","Primary CCR","Mask 1 Adjust","Mask Ptn Select"],[],502,"2422.1"],"2422.3":["Mask 2 Adjust",2,4,["CCR2","Primary CCR","Mask 2 Adjust"],["2422.4"],502,"2422"],"2422.4":["Mask Ptn Select",1,4,["CCR2","Primary CCR","Mask 2 Adjust","Mask Ptn Select"],[],502,"2422.3"],"2423":["Secondary CCR",2,4,["CCR2","Secondary CCR"],["2422.1","2422.3"],502,0],"2425":["Luminance Process",1,4,["CCR2","Luminance Process"],[],502,0],"2426":["Spot CCR/Output",2,4,["CCR2","Spot CCR/Output"],["2422.1","2422.3"],502,0],"2427":["YUV Clip/RGB Clip",1,4,["CCR2","YUV Clip/RGB Clip"],[],502,0],"2451":["Copy/Swap",0,4,["Copy/Swap"],[],502,0],"2511":["Recall",0,5,["Still","Recall"],[],502,0],"2512":["Freeze/Store",1,5,["Still","Freeze/Store"],[],502,0],"2514":["Animation Record",0,5,["Still","Animation Record"],[],502,0],"2515":["Create Key Frame",0,5,["Still","Create Key Frame"],[],502,0],"2521":["Recall",0,5,["Clip","Recall"],[],502,0],"2522":["Play",0,5,["Clip","Play"],[],502,0],"2523":["Record",0,5,["Clip","Record"],[],502,0],"2525":["Ancillary Enable",0,5,["Clip","Ancillary Enable"],[],502,0],"2531":["Reposition",1,5,["Reposition/Lock","Reposition"],[],502,0],"2532":["Lock",0,5,["Reposition/Lock","Lock"],[],502,0],"2541":["Pair Recombination",0,5,["File","Pair Recombination"],["2511","2521"],502,0],"2542":["Auto Extraction",0,5,["File","Auto Extraction"],[],502,0],"2544":["Move",0,5,["File","Move"],[],502,0],"2545":["Delete",0,5,["File","Delete"],[],502,0],"2546":["Rename",0,5,["File","Rename"],[],502,0],"2551":["Folder",0,5,["Folder"],[],502,0],"2561":["Ext HDD Format",0,5,["External Device","Ext HDD Format"],[],503,0],"2562":["Ext HDD Backup/Restore",0,5,["External Device","Ext HDD Backup/Restore"],[],503,0],"2564":["Backup to DDR/VTR",0,5,["External Device","Backup to DDR/VTR"],["7153"],503,0],"7153":["File Name Data",0,18,["Frame Mem","File Name Data"],["7153.1"],512,0],"2565":["Restore from DDR/VTR",0,5,["External Device","Restore from DDR/VTR"],["7153"],503,0],"3111":["M/E",0,6,["Copy/Swap","M/E"],[],503,0],"3112":["Key",0,6,["Copy/Swap","Key"],[],503,0],"3113":["Wipe",0,6,["Copy/Swap","Wipe"],[],503,0],"3114":["DME Wipe",0,6,["Copy/Swap","DME Wipe"],[],503,0],"3115":["Matte",0,6,["Copy/Swap","Matte"],[],503,0],"3116":["Color",0,6,["Copy/Swap","Color"],[],503,0],"3117":["DME",0,6,["Copy/Swap","DME"],[],503,0],"3121":["Format Converter",0,6,["Copy/Swap","Format Converter"],[],503,0],"3211":["Port Enable",0,7,["Enable","Port Enable"],[],503,0],"3213":["Side Flags",0,7,["Enable","Side Flags"],["7331.7","7322.10"],503,0],"7331.7":["Side Flags",0,20,["Switcher","Config","Side Flags"],["3213","7322.10"],515,"7331"],"7322.10":["Side Flags Button Assign",0,20,["Panel","Xpt Assign","Side Flags Button Assign"],[],514,"7322"],"3221":["Safe Title",0,7,["Safe Title"],[],503,0],"3231":["Key/ME/FTB",0,7,["Transition","Key/ME/FTB"],[],503,0],"3232":["Aux Mix",0,7,["Transition","Aux Mix"],[],503,0],"3311":["DME Status",0,8,["DME Status"],[],503,0],"4100":["Status",0,9,["Status"],[],504,0],"4111":["Border/Crop",1,9,["Edge","Border/Crop"],[],504,0],"4112":["Beveled Edge",1,9,["Edge","Beveled Edge"],[],504,0],"4113":["Key Border",1,9,["Edge","Key Border"],[],504,0],"4114":["Art Edge",1,9,["Edge","Art Edge"],[],504,0],"4115":["Flex Shadow",1,9,["Edge","Flex Shadow"],[],504,0],"4116":["Wipe Crop",2,9,["Edge","Wipe Crop"],["4116.1"],504,0],"4116.1":["Pattern Select",1,9,["Edge","Wipe Crop","Pattern Select"],[],504,"4116"],"4117":["Color Mix",2,9,["Edge","Color Mix"],["4117.1"],504,0],"4117.1":["Mix Pattern Select",1,9,["Edge","Color Mix","Mix Pattern Select"],[],504,"4117"],"4121":["Defocus/Blur",1,9,["Video Modify","Defocus/Blur"],["4127"],504,0],"4127":["Mask",2,9,["Video Modify","Mask"],[],504,0],"4122":["Multi Move",1,9,["Video Modify","Multi Move"],[],504,0],"4123":["Color Modify",1,9,["Video Modify","Color Modify"],["4127"],504,0],"4124":["Mosaic",1,9,["Video Modify","Mosaic"],["4127"],504,0],"4131":["Freeze",1,9,["Freeze","Freeze"],[],504,0],"4141":["Non Linear",1,9,["Non Linear/Corner Pin","Non Linear"],["4141.1","4141.2","4141.3","4141.4","4141.5","4141.7","4141.8","4141.9","4141.10","4141.11","4141.12","4141.13","4141.14","4141.15","4141.16","4141.17","4141.18","4141.19","4141.20","4141.21","4141.22","4141.25","4141.26","4141.27","4141.28"],505,0],"4141.1":["Wave",1,9,["Non Linear/Corner Pin","Non Linear","Wave"],[],505,"4141"],"4141.2":["Mosaic Glass",1,9,["Non Linear/Corner Pin","Non Linear","Mosaic Glass"],[],505,"4141"],"4141.3":["Flag",1,9,["Non Linear/Corner Pin","Non Linear","Flag"],[],505,"4141"],"4141.4":["Twist",1,9,["Non Linear/Corner Pin","Non Linear","Twist"],[],505,"4141"],"4141.5":["Ripple",1,9,["Non Linear/Corner Pin","Non Linear","Ripple"],[],505,"4141"],"4141.7":["Rings",1,9,["Non Linear/Corner Pin","Non Linear","Rings"],[],505,"4141"],"4141.8":["Broken Glass",1,9,["Non Linear/Corner Pin","Non Linear","Broken Glass"],[],505,"4141"],"4141.9":["Flying Bars",1,9,["Non Linear/Corner Pin","Non Linear","Flying Bars"],[],505,"4141"],"4141.10":["Blind",1,9,["Non Linear/Corner Pin","Non Linear","Blind"],[],505,"4141"],"4141.11":["Split",1,9,["Non Linear/Corner Pin","Non Linear","Split"],[],505,"4141"],"4141.12":["Split Slide",1,9,["Non Linear/Corner Pin","Non Linear","Split Slide"],[],505,"4141"],"4141.13":["Mirror",1,9,["Non Linear/Corner Pin","Non Linear","Mirror"],[],505,"4141"],"4141.14":["Multi Mirror",1,9,["Non Linear/Corner Pin","Non Linear","Multi Mirror"],[],505,"4141"],"4141.15":["Kaleidoscope",1,9,["Non Linear/Corner Pin","Non Linear","Kaleidoscope"],[],505,"4141"],"4141.16":["Lens",1,9,["Non Linear/Corner Pin","Non Linear","Lens"],[],505,"4141"],"4141.17":["Circle",1,9,["Non Linear/Corner Pin","Non Linear","Circle"],[],505,"4141"],"4141.18":["Panorama",1,9,["Non Linear/Corner Pin","Non Linear","Panorama"],[],505,"4141"],"4141.19":["Page Turn",1,9,["Non Linear/Corner Pin","Non Linear","Page Turn"],[],505,"4141"],"4141.20":["Roll",1,9,["Non Linear/Corner Pin","Non Linear","Roll"],[],505,"4141"],"4141.21":["Cylinder",1,9,["Non Linear/Corner Pin","Non Linear","Cylinder"],[],505,"4141"],"4141.22":["Sphere",1,9,["Non Linear/Corner Pin","Non Linear","Sphere"],[],505,"4141"],"4141.25":["Explosion",1,9,["Non Linear/Corner Pin","Non Linear","Explosion"],[],505,"4141"],"4141.26":["Swirl",1,9,["Non Linear/Corner Pin","Non Linear","Swirl"],[],505,"4141"],"4141.27":["Melt",1,9,["Non Linear/Corner Pin","Non Linear","Melt"],[],505,"4141"],"4141.28":["Character Trail",1,9,["Non Linear/Corner Pin","Non Linear","Character Trail"],[],505,"4141"],"4142":["Corner Pinning",1,9,["Non Linear/Corner Pin","Corner Pinning"],["4111","4211","4221"],505,0],"4211":["Combiner Priority",1,10,["Ch1-Ch4","Combiner Priority"],[],506,0],"4221":["Combiner Priority",1,10,["Ch5-Ch8","Combiner Priority"],[],506,0],"4151":["Lighting",1,9,["Light/Trail","Lighting"],[],506,0],"4152":["Trail",1,9,["Light/Trail","Trail"],["4117"],506,0],"4153":["Motion Decay",1,9,["Light/Trail","Motion Decay"],[],506,0],"4154":["KF Strobe",1,9,["Light/Trail","KF Strobe"],[],506,0],"4155":["Wind",1,9,["Light/Trail","Wind"],["4117"],506,0],"4156":["Spot Lighting",1,9,["Light/Trail","Spot Lighting"],["4156.1","4156.2","4156.3","4156.5","4156.7"],506,0],"4156.1":["Texture Ptn Select",2,9,["Light/Trail","Spot Lighting","Texture Ptn Select"],[],506,"4156"],"4156.2":["Copy/Swap",0,9,["Light/Trail","Spot Lighting","Copy/Swap"],[],506,"4156"],"4156.3":["Light 1",1,9,["Light/Trail","Spot Lighting","Light 1"],["4156.4"],506,"4156"],"4156.4":["Light Color Adjust",1,9,["Light/Trail","Spot Lighting","Light 1","Light Color Adjust"],[],506,"4156.3"],"4156.5":["Light 2",1,9,["Light/Trail","Spot Lighting","Light 2"],["4156.6"],506,"4156"],"4156.6":["Light Color Adjust",1,9,["Light/Trail","Spot Lighting","Light 2","Light Color Adjust"],[],506,"4156.5"],"4156.7":["Light 3",1,9,["Light/Trail","Spot Lighting","Light 3"],["4156.8"],506,"4156"],"4156.8":["Light Color Adjust",1,9,["Light/Trail","Spot Lighting","Light 3","Light Color Adjust"],[],506,"4156.7"],"4161":["Bkgd",1,9,["Input/Output","Bkgd"],["4117"],506,0],"4162":["Video/Key",1,9,["Input/Output","Video/Key"],[],506,0],"4163":["Process",2,9,["Input/Output","Process"],[],506,0],"4164":["Graphic",1,9,["Input/Output","Graphic"],[],506,0],"4171":["Sketch",1,9,["Enhanced Video Modify","Sketch"],["4127"],506,0],"4172":["Metal",1,9,["Enhanced Video Modify","Metal"],["4127"],506,0],"4173":["Dim & Fade",1,9,["Enhanced Video Modify","Dim & Fade"],[],506,0],"4174":["Glow",1,9,["Enhanced Video Modify","Glow"],["4127"],506,0],"4200":["Status",0,10,["Status"],[],506,0],"4212":["Brick",1,10,["Ch1-Ch4","Brick"],[],506,0],"4213":["Shadow",1,10,["Ch1-Ch4","Shadow"],[],506,0],"4217":["Combine Gp Select",0,10,["Ch1-Ch4","Combine Gp Select"],[],506,0],"4222":["Brick",1,10,["Ch5-Ch8","Brick"],[],506,0],"4223":["Shadow",1,10,["Ch5-Ch8","Shadow"],[],506,0],"4227":["Combine Gp Select",0,10,["Ch5-Ch8","Combine Gp Select"],[],506,0],"5111":["Router Control",0,11,["Router Control","Router Control"],["5111.1"],507,0],"5111.1":["Change Xpt",0,11,["Router Control","Router Control","Change Xpt"],[],507,"5111"],"5311":["GPI Timeline",0,12,["GPI Timeline","GPI Timeline"],["5311.1"],507,0],"5311.1":["Rewind Action",0,12,["GPI Timeline","GPI Timeline","Rewind Action"],[],507,"5311"],"5321":["P-Bus Timeline",0,12,["P-Bus Timeline","P-Bus Timeline"],["5321.1"],507,0],"5321.1":["Rewind Action",0,12,["P-Bus Timeline","P-Bus Timeline","Rewind Action"],[],507,"5321"],"5331":["Cueup & Play",0,12,["DDR/VTR","Cueup & Play"],[],507,0],"5332":["Timeline",0,12,["DDR/VTR","Timeline"],["5332.1"],507,0],"5332.1":["Rewind Action",0,12,["DDR/VTR","Timeline","Rewind Action"],[],507,"5332"],"5333":["File List",0,12,["DDR/VTR","File List"],[],507,0],"5412":["Lock",0,13,["Register","Lock"],["7142.2","7142.3"],507,0],"7142.2":["On Line Edit",0,18,["Shotbox, Macro","Macro","File Edit","On Line Edit"],[],512,"7142.1"],"7142.3":["Off Line Edit",0,18,["Shotbox, Macro","Macro","File Edit","Off Line Edit"],[],512,"7142.1"],"5413":["Copy",0,13,["Register","Copy"],[],507,0],"5416":["Delete",0,13,["Register","Delete"],["7142.2","7142.3"],507,0],"5417":["Rename",0,13,["Register","Rename"],["7142.2","7142.3"],507,0],"5421":["Attachment",0,13,["Attachment"],[],507,0],"5431":["Recall & Run",0,13,["Menu Macro Register","Recall & Run"],["7144.2"],507,0],"7144.2":["Menu Macro Edit",0,18,["Shotbox, Macro","Menu Macro","File Edit","Menu Macro Edit"],[],512,"7144.1"],"5432":["Lock",0,13,["Menu Macro Register","Lock"],["7144.2"],507,0],"5433":["Copy",0,13,["Menu Macro Register","Copy"],[],507,0],"5436":["Delete",0,13,["Menu Macro Register","Delete"],["7144.2"],507,0],"5437":["Rename",0,13,["Menu Macro Register","Rename"],["7144.2"],507,0],"5441":["Timeline",0,13,["Timeline","Timeline"],["5441.1"],507,0],"5441.1":["Rewind Action",0,13,["Timeline","Timeline","Rewind Action"],[],507,"5441"],"6111":["Time Line",0,14,["Time Line"],[],508,0],"6113":["Path",1,14,["Path"],["6113.1","6113.2","6113.3","6113.21","6113.23","6113.4","6113.17","6113.18","6113.19","6113.22","6113.24","6113.20","6113.5","6113.6","6113.7","6113.8","6113.9","6113.10","6113.11","6113.12","6113.13","6113.14","6113.15","6113.16"],508,0],"6113.1":["M/E-1",1,14,["Path","M/E-1"],[],508,"6113"],"6113.2":["M/E-2",1,14,["Path","M/E-2"],[],508,"6113"],"6113.3":["M/E-3",1,14,["Path","M/E-3"],[],508,"6113"],"6113.21":["M/E-4",1,14,["Path","M/E-4"],[],508,"6113"],"6113.23":["M/E-5",1,14,["Path","M/E-5"],[],508,"6113"],"6113.4":["P/P",1,14,["Path","P/P"],[],508,"6113"],"6113.17":["M/E-1 Sub",1,14,["Path","M/E-1 Sub"],[],508,"6113"],"6113.18":["M/E-2 Sub",1,14,["Path","M/E-2 Sub"],[],508,"6113"],"6113.19":["M/E-3 Sub",1,14,["Path","M/E-3 Sub"],[],508,"6113"],"6113.22":["M/E-4 Sub",1,14,["Path","M/E-4 Sub"],[],508,"6113"],"6113.24":["M/E-5 Sub",1,14,["Path","M/E-5 Sub"],[],508,"6113"],"6113.20":["P/P Sub",1,14,["Path","P/P Sub"],[],508,"6113"],"6113.5":["User1",1,14,["Path","User1"],[],508,"6113"],"6113.6":["User2",1,14,["Path","User2"],[],508,"6113"],"6113.7":["User3",1,14,["Path","User3"],[],508,"6113"],"6113.8":["User4",1,14,["Path","User4"],[],508,"6113"],"6113.9":["User5",1,14,["Path","User5"],[],508,"6113"],"6113.10":["User6",1,14,["Path","User6"],[],508,"6113"],"6113.11":["User7",1,14,["Path","User7"],[],508,"6113"],"6113.12":["User8",1,14,["Path","User8"],[],508,"6113"],"6113.13":["DME 3D Trans Local",1,14,["Path","DME 3D Trans Local"],[],508,"6113"],"6113.14":["DME 3D Trans Global",1,14,["Path","DME 3D Trans Global"],[],508,"6113"],"6113.15":["DME Effect",1,14,["Path","DME Effect"],[],508,"6113"],"6113.16":["DME Global Effect",1,14,["Path","DME Global Effect"],[],508,"6113"],"6114":["DME User PGM",0,14,["DME User PGM"],[],508,0],"6115":["Timeline Assign",0,14,["Timeline Assign"],[],508,0],"6117":["Region Select",0,14,["Region Select"],["7321.7"],508,0],"7321.7":["10 Key Region Assign",0,20,["Panel","Config","10 Key Region Assign"],[],514,"7321"],"6200":["Status",0,15,["Status"],[],508,0],"6211":["Store",0,15,["Master Timeline","Store"],["6211.1"],509,0],"6211.1":["Edit",0,15,["Master Timeline","Store","Edit"],[],509,"6211"],"6212":["Lock",0,15,["Master Timeline","Lock"],[],509,0],"6213":["Copy",0,15,["Master Timeline","Copy"],[],509,0],"6214":["Move",0,15,["Master Timeline","Move"],[],509,0],"6215":["Swap",0,15,["Master Timeline","Swap"],[],509,0],"6216":["Delete",0,15,["Master Timeline","Delete"],[],509,0],"6217":["Rename",0,15,["Master Timeline","Rename"],[],509,0],"6221":["Attribute",0,15,["Effect 1-99","Attribute"],[],509,0],"6222":["Lock",0,15,["Effect 1-99","Lock"],[],509,0],"6223":["Copy/Merge",0,15,["Effect 1-99","Copy/Merge"],[],509,0],"6224":["Move",0,15,["Effect 1-99","Move"],[],509,0],"6225":["Swap",0,15,["Effect 1-99","Swap"],[],509,0],"6226":["Delete",0,15,["Effect 1-99","Delete"],[],509,0],"6227":["Rename",0,15,["Effect 1-99","Rename"],[],509,0],"6231":["Attribute",0,15,["User DME Wipe Effect 101-199","Attribute"],[],509,0],"6232":["Lock",0,15,["User DME Wipe Effect 101-199","Lock"],[],509,0],"6233":["Copy/Merge",0,15,["User DME Wipe Effect 101-199","Copy/Merge"],[],509,0],"6234":["Move",0,15,["User DME Wipe Effect 101-199","Move"],[],509,0],"6235":["Swap",0,15,["User DME Wipe Effect 101-199","Swap"],[],509,0],"6236":["Delete",0,15,["User DME Wipe Effect 101-199","Delete"],[],509,0],"6237":["Rename",0,15,["User DME Wipe Effect 101-199","Rename"],[],509,0],"6241":["Attribute",0,15,["User DME Wipe Effect 101-199","Attribute"],[],509,0],"6242":["Lock",0,15,["User DME Wipe Effect 201-299","Lock"],[],509,0],"6243":["Copy/Merge",0,15,["User DME Wipe Effect 201-299","Copy/Merge"],[],509,0],"6244":["Move",0,15,["User DME Wipe Effect 201-299","Move"],[],509,0],"6245":["Swap",0,15,["User DME Wipe Effect 201-299","Swap"],[],509,0],"6246":["Delete",0,15,["User DME Wipe Effect 201-299","Delete"],[],509,0],"6247":["Rename",0,15,["User DME Wipe Effect 201-299","Rename"],[],509,0],"6251":["Attribute",0,15,["User DME Wipe Effect 101-199","Attribute"],[],509,0],"6252":["Lock",0,15,["User DME Wipe Effect 301-399","Lock"],[],509,0],"6253":["Copy/Merge",0,15,["User DME Wipe Effect 301-399","Copy/Merge"],[],509,0],"6254":["Move",0,15,["User DME Wipe Effect 301-399","Move"],[],509,0],"6255":["Swap",0,15,["User DME Wipe Effect 301-399","Swap"],[],509,0],"6256":["Delete",0,15,["User DME Wipe Effect 301-399","Delete"],[],509,0],"6257":["Rename",0,15,["User DME Wipe Effect 301-399","Rename"],[],509,0],"6262":["Lock",0,15,["DEV/PBUS Effect 1-250","Lock"],[],509,0],"6263":["Copy/Merge",0,15,["DEV/PBUS Effect 1-250","Copy/Merge"],[],509,0],"6264":["Move",0,15,["DEV/PBUS Effect 1-250","Move"],[],509,0],"6265":["Swap",0,15,["DEV/PBUS Effect 1-250","Swap"],[],509,0],"6266":["Delete",0,15,["DEV/PBUS Effect 1-250","Delete"],[],509,0],"6267":["Rename",0,15,["DEV/PBUS Effect 1-250","Rename"],[],509,0],"6300":["Status",0,16,["Status"],[],510,0],"6311":["Store",0,16,["Master Snapshot","Store"],["6311.1"],510,0],"6311.1":["Edit",0,16,["Master Snapshot","Store","Edit"],[],510,"6311"],"6312":["Lock",0,16,["Master Snapshot","Lock"],[],510,0],"6313":["Copy",0,16,["Master Snapshot","Copy"],[],510,0],"6314":["Move",0,16,["Master Snapshot","Move"],[],510,0],"6315":["Swap",0,16,["Master Snapshot","Swap"],[],510,0],"6316":["Delete",0,16,["Master Snapshot","Delete"],[],510,0],"6317":["Rename",0,16,["Master Snapshot","Rename"],[],510,0],"6321":["Attribute",0,16,["Snapshot","Attribute"],["6321.1","6321.2"],510,0],"6321.1":["Xpt Hold",0,16,["Snapshot","Attribute","Xpt Hold"],[],510,"6321"],"6321.2":["Clip Event",0,16,["Snapshot","Attribute","Clip Event"],["2522"],510,"6321"],"6322":["Lock",0,16,["Snapshot","Lock"],[],510,0],"6323":["Copy",0,16,["Snapshot","Copy"],[],510,0],"6324":["Move",0,16,["Snapshot","Move"],[],510,0],"6325":["Swap",0,16,["Snapshot","Swap"],[],510,0],"6326":["Delete",0,16,["Snapshot","Delete"],[],510,0],"6327":["Rename",0,16,["Snapshot","Rename"],[],510,0],"6332":["Lock",0,16,["Wipe Snapshot","Lock"],[],510,0],"6333":["Copy",0,16,["Wipe Snapshot","Copy"],[],510,0],"6334":["Move",0,16,["Wipe Snapshot","Move"],[],510,0],"6335":["Swap",0,16,["Wipe Snapshot","Swap"],[],510,0],"6336":["Delete",0,16,["Wipe Snapshot","Delete"],[],510,0],"6337":["Rename",0,16,["Wipe Snapshot","Rename"],[],510,0],"6342":["Lock",0,16,["DME Snapshot","Lock"],[],510,0],"6343":["Copy",0,16,["DME Snapshot","Copy"],[],510,0],"6344":["Move",0,16,["DME Snapshot","Move"],[],510,0],"6345":["Swap",0,16,["DME Snapshot","Swap"],[],510,0],"6346":["Delete",0,16,["DME Snapshot","Delete"],[],510,0],"6347":["Rename",0,16,["DME Snapshot","Rename"],[],510,0],"6351":["Attribute",0,16,["Key Snapshot","Attribute"],[],510,0],"6352":["Lock",0,16,["Key Snapshot","Lock"],[],510,0],"6353":["Copy",0,16,["Key Snapshot","Copy"],[],510,0],"6354":["Move",0,16,["Key Snapshot","Move"],[],510,0],"6355":["Swap",0,16,["Key Snapshot","Swap"],[],510,0],"6356":["Delete",0,16,["Key Snapshot","Delete"],[],510,0],"6357":["Rename",0,16,["Key Snapshot","Rename"],[],510,0],"6411":["Store/Recall",0,17,["Register","Store/Recall"],["6411.1"],511,0],"6411.1":["Edit",0,17,["Register","Store/Recall","Edit"],[],511,"6411"],"6412":["Lock",0,17,["Register","Lock"],[],511,0],"6413":["Copy",0,17,["Register","Copy"],[],511,0],"6414":["Move",0,17,["Register","Move"],[],511,0],"6415":["Swap",0,17,["Register","Swap"],[],511,0],"6416":["Delete",0,17,["Register","Delete"],[],511,0],"6417":["Rename",0,17,["Register","Rename"],[],511,0],"7111":["Setup",0,18,["Setup, Init, VKMem","Setup"],["7111.1"],511,0],"7111.1":["File Edit",0,18,["Setup, Init, VKMem","Setup","File Edit"],[],511,"7111"],"7112":["Initial Status",0,18,["Setup, Init, VKMem","Initial Status"],["7112.1"],511,0],"7112.1":["File Edit",0,18,["Setup, Init, VKMem","Initial Status","File Edit"],[],511,"7112"],"7113":["Key Memory",0,18,["Setup, Init, VKMem","Key Memory"],["7113.1"],511,0],"7113.1":["File Edit",0,18,["Setup, Init, VKMem","Key Memory","File Edit"],[],511,"7113"],"7114":["Video Proc Memory",0,18,["Setup, Init, VKMem","Video Proc Memory"],["7114.1"],511,0],"7114.1":["File Edit",0,18,["Setup, Init, VKMem","Video Proc Memory","File Edit"],[],511,"7114"],"7115":["User Setup",0,18,["Setup, Init, VKMem","User Setup"],["7115.1"],511,0],"7115.1":["File Edit",0,18,["Setup, Init, VKMem","User Setup","File Edit"],[],511,"7115"],"7116":["Export User Source Name",0,18,["Setup, Init, VKMem","Export User Source Name"],["7116.1"],511,0],"7116.1":["File Edit",0,18,["Setup, Init, VKMem","Export User Source Name","File Edit"],[],511,"7116"],"7117":["Import User Source Name",0,18,["Setup, Init, VKMem","Import User Source Name"],["7117.1"],511,0],"7117.1":["File Edit",0,18,["Setup, Init, VKMem","Import User Source Name","File Edit"],[],511,"7117"],"7121":["Effect 1-99",0,18,["Effect","Effect 1-99"],["7121.1"],511,0],"7121.1":["File Edit",0,18,["Effect","Effect 1-99","File Edit"],[],511,"7121"],"7122":["User DME Wipe Effect 101-199",0,18,["Effect","User DME Wipe Effect 101-199"],["7122.1"],511,0],"7122.1":["File Edit",0,18,["Effect","User DME Wipe Effect 101-199","File Edit"],[],511,"7122"],"7123":["User DME Wipe Effect 201-299",0,18,["Effect","User DME Wipe Effect 201-299"],["7123.1"],511,0],"7123.1":["File Edit",0,18,["Effect","User DME Wipe Effect 201-299","File Edit"],[],511,"7123"],"7124":["User DME Wipe Effect 301-399",0,18,["Effect","User DME Wipe Effect 301-399"],["7124.1"],511,0],"7124.1":["File Edit",0,18,["Effect","User DME Wipe Effect 301-399","File Edit"],[],511,"7124"],"7125":["DEV/PBUS Effect 1-250",0,18,["Effect","DEV/PBUS Effect 1-250"],["7125.1"],511,0],"7125.1":["File Edit",0,18,["Effect","DEV/PBUS Effect 1-250","File Edit"],[],511,"7125"],"7131":["Snapshot",0,18,["Snapshot","Snapshot"],["7131.1"],512,0],"7131.1":["File Edit",0,18,["Snapshot","Snapshot","File Edit"],[],512,"7131"],"7132":["Wipe Snapshot",0,18,["Snapshot","Wipe Snapshot"],["7132.1"],512,0],"7132.1":["File Edit",0,18,["Snapshot","Wipe Snapshot","File Edit"],[],512,"7132"],"7133":["DME Snapshot",0,18,["Snapshot","DME Snapshot"],["7133.1"],512,0],"7133.1":["File Edit",0,18,["Snapshot","DME Snapshot","File Edit"],[],512,"7133"],"7134":["Key Snapshot",0,18,["Snapshot","Key Snapshot"],["7134.1"],512,0],"7134.1":["File Edit",0,18,["Snapshot","Key Snapshot","File Edit"],[],512,"7134"],"7141":["Shotbox",0,18,["Shotbox, Macro","Shotbox"],["7141.1"],512,0],"7141.1":["File Edit",0,18,["Shotbox, Macro","Shotbox","File Edit"],[],512,"7141"],"7142":["Macro",0,18,["Shotbox, Macro","Macro"],["7142.1"],512,0],"7142.1":["File Edit",0,18,["Shotbox, Macro","Macro","File Edit"],["7142.2","7142.3"],512,"7142"],"7143":["Macro Attachment",0,18,["Shotbox, Macro","Macro Attachment"],["7143.1"],512,0],"7143.1":["File Edit",0,18,["Shotbox, Macro","Macro Attachment","File Edit"],[],512,"7143"],"7144":["Menu Macro",0,18,["Shotbox, Macro","Menu Macro"],["7144.1"],512,0],"7144.1":["File Edit",0,18,["Shotbox, Macro","Menu Macro","File Edit"],["7144.2"],512,"7144"],"7151":["Frame Memory",0,18,["Frame Mem","Frame Memory"],["7151.1"],512,0],"7151.1":["File Edit",0,18,["Frame Mem","Frame Memory","File Edit"],[],512,"7151"],"7152":["Frame Memory Folder",0,18,["Frame Mem","Frame Memory Folder"],[],512,0],"7153.1":["File Edit",0,18,["Frame Mem","File Name Data","File Edit"],[],512,"7153"],"7161":["All",0,18,["All, External File","All"],[],512,0],"7162":["Import/Export",0,18,["All, External File","Import/Export"],[],512,0],"7171":["Directory",0,18,["Configure","Directory"],[],512,0],"7172":["Unit ID Copy",0,18,["Configure","Unit ID Copy"],[],512,0],"7173":["Group ID Copy",0,18,["Configure","Group ID Copy"],[],512,0],"7211":["User Source Name",0,19,["Source Patch","User Source Name"],["7116"],512,0],"7212":["Patch Table",0,19,["Source Patch","Patch Table"],["7212.1","7117","7121","7131","7134","7161"],512,0],"7212.1":["Patch Table Assign",0,19,["Source Patch","Patch Table","Patch Table Assign"],[],512,"7212"],"7311":["Network Config",0,20,["System","Network Config"],[],513,0],"7312":["System Config",0,20,["System","System Config"],["7312.1","7312.2"],513,0],"7312.1":["Panel Assign",0,20,["System","System Config","Panel Assign"],[],513,"7312"],"7312.2":["Switcher Assign",0,20,["System","System Config","Switcher Assign"],[],513,"7312"],"7313":["Format",0,20,["System","Format"],["7313.1","7313.4","7313.5"],513,0],"7313.1":["Aspect",0,20,["System","Format","Aspect"],["7313.2","7313.3"],513,"7313"],"7313.2":["Switcher Aspect",0,20,["System","Format","Aspect","Switcher Aspect"],["7313.3"],513,"7313.1"],"7313.3":["DME Aspect",0,20,["System","Format","Aspect","Switcher Aspect","DME Aspect"],["7313.2"],513,"7313.2"],"7313.4":["Format Converter",0,20,["System","Format","Format Converter"],[],513,"7313"],"7313.5":["AUX Signal Format",0,20,["System","Format","AUX Signal Format"],[],513,"7313"],"7314":["Start Up",0,20,["System","Start Up"],[],513,0],"7315":["Initialize",0,20,["System","Initialize"],[],513,0],"7316":["Install/Unit Config",0,20,["System","Install/Unit Config"],["7316.1","7316.6","7316.8","7316.9","7316.10"],513,0],"7316.1":["Detail Information",0,20,["System","Install/Unit Config","Detail Information"],[],513,"7316"],"7316.6":["License",0,20,["System","Install/Unit Config","License"],["7316.7"],513,"7316"],"7316.7":["License Management",0,20,["System","Install/Unit Config","License","License Management"],[],513,"7316.6"],"7316.8":["Unit Config",0,20,["System","Install/Unit Config","Unit Config"],["7316.11"],513,"7316"],"7316.11":["M/E Split",0,20,["System","Install/Unit Config","Unit Config","M/E Split"],["7331.5"],513,"7316.8"],"7331.5":["Logical M/E Assign",0,20,["Switcher","Config","Logical M/E Assign"],[],515,"7331"],"7316.9":["Texture Package",0,20,["System","Install/Unit Config","Texture Package"],[],513,"7316"],"7316.10":["Install",0,20,["System","Install/Unit Config","Install"],[],513,"7316"],"7317":["Maintenance",0,20,["System","Maintenance"],["7317.1","7317.2"],513,0],"7317.1":["Setup Operation Lock",0,20,["System","Maintenance","Setup Operation Lock"],[],513,"7317"],"7317.2":["File Load Lock",0,20,["System","Maintenance","File Load Lock"],[],513,"7317"],"7321":["Config",0,20,["Panel","Config"],["7321.7","7321.8","7321.11","7321.26"],514,0],"7321.8":["Link/Program Button",0,20,["Panel","Config","Link/Program Button"],["7321.2","7321.3","7321.9","7321.10","7321.17","7321.19","7321.34","7321.36"],514,"7321"],"7321.2":["Key Trans Link",0,20,["Panel","Config","Link/Program Button","Key Trans Link"],[],514,"7321.8"],"7321.3":["External Bus Link",0,20,["Panel","Config","Link/Program Button","External Bus Link"],["7321.4","7321.6"],514,"7321.8"],"7321.4":["Link Matrix Adjust",0,20,["Panel","Config","Link/Program Button","External Bus Link","Link Matrix Adjust"],["7321.5"],514,"7321.3"],"7321.5":["Link Table Adjust",0,20,["Panel","Config","Link/Program Button","External Bus Link","Link Matrix Adjust","Link Table Adjust"],[],514,"7321.4"],"7321.6":["Link Bus Adjust",0,20,["Panel","Config","Link/Program Button","External Bus Link","Link Bus Adjust"],[],514,"7321.3"],"7321.9":["Transition Module1",0,20,["Panel","Config","Link/Program Button","Transition Module1"],[],514,"7321.8"],"7321.10":["Flexi Pad Module",0,20,["Panel","Config","Link/Program Button","Flexi Pad Module"],[],514,"7321.8"],"7321.17":["Trackball Module",0,20,["Panel","Config","Link/Program Button","Trackball Module"],[],514,"7321.8"],"7321.19":["Menu Panel",0,20,["Panel","Config","Link/Program Button","Menu Panel"],[],514,"7321.8"],"7321.34":["Transition Module2",0,20,["Panel","Config","Link/Program Button","Transition Module2"],[],514,"7321.8"],"7321.36":["Utility/Shotbox Module",0,20,["Panel","Config","Link/Program Button","Utility/Shotbox Module"],[],514,"7321.8"],"7321.11":["MP2 Main/Sub Assign",0,20,["Panel","Config","MP2 Main/Sub Assign"],[],514,"7321"],"7321.26":["Operation Inhibit",0,20,["Panel","Config","Operation Inhibit"],["7321.18","7321.27"],514,"7321"],"7321.18":["M/E Operation Inhibit",0,20,["Panel","Config","Operation Inhibit","M/E Operation Inhibit"],[],514,"7321.26"],"7321.27":["Trackball Module",0,20,["Panel","Config","Operation Inhibit","Trackball Module"],[],514,"7321.26"],"7322":["Xpt Assign",0,20,["Panel","Xpt Assign"],["7322.1","7322.5","7322.6","7322.8","7322.9","7322.10"],514,0],"7322.1":["Table Button Assign",0,20,["Panel","Xpt Assign","Table Button Assign"],["7322.5","7322.6","7322.13"],514,"7322"],"7322.5":["Main, V/K Pair Assign",0,20,["Panel","Xpt Assign","Table Button Assign","Main, V/K Pair Assign"],["7322.13"],514,"7322.1"],"7322.6":["Src Name/Src Color",0,20,["Panel","Xpt Assign","Table Button Assign","Src Name/Src Color"],["7322.12"],514,"7322.1"],"7322.13":["Shift Mode",0,20,["Panel","Xpt Assign","Table Button Assign","Shift Mode"],[],514,"7322.1"],"7322.12":["User Color Select",0,20,["Panel","Xpt Assign","Table Button Assign","Src Name/Src Color","User Color Select"],[],514,"7322.6"],"7322.8":["Table Copy",0,20,["Panel","Xpt Assign","Table Copy"],[],514,"7322"],"7322.9":["Name Export",0,20,["Panel","Xpt Assign","Name Export"],[],514,"7322"],"7323":["Aux Assign",0,20,["Panel","Aux Assign"],["7323.1"],514,0],"7323.1":["RTR Mode Setting",0,20,["Panel","Aux Assign","RTR Mode Setting"],["7323.2","7323.4"],514,"7323"],"7323.2":["Source Table Assign",0,20,["Panel","Aux Assign","RTR Mode Setting","Source Table Assign"],["7323.3"],514,"7323.1"],"7323.3":["Table Assign",0,20,["Panel","Aux Assign","RTR Mode Setting","Source Table Assign","Table Assign"],[],514,"7323.2"],"7323.4":["Level Button Assign",0,20,["Panel","Aux Assign","RTR Mode Setting","Level Button Assign"],[],514,"7323.1"],"7324":["Prefs/Utility",0,20,["Panel","Prefs/Utility"],["7324.1","7324.2"],515,0],"7324.1":["Utility Module Assign",0,20,["Panel","Prefs/Utility","Utility Module Assign"],["7324.3","7321.36"],515,"7324"],"7324.3":["Trans Rate Mode Assign",0,20,["Panel","Prefs/Utility","Utility Module Assign","Trans Rate Mode Assign"],[],515,"7324.1"],"7324.2":["Xpt Module Assign",0,20,["Panel","Prefs/Utility","Xpt Module Assign"],[],515,"7324"],"7325":["Device Interface",0,20,["Panel","Device Interface"],["7325.4"],515,0],"7325.4":["Device Assign",0,20,["Panel","Device Interface","Device Assign"],[],515,"7325"],"7326":["Operation",0,20,["Panel","Operation"],["7326.2","7326.3","7326.4","7326.5","7326.6","7326.9","7326.12"],515,0],"7326.2":["Effect Mode",0,20,["Panel","Operation","Effect Mode"],[],515,"7326"],"7326.3":["Flexi Pad Mode",0,20,["Panel","Operation","Flexi Pad Mode"],[],515,"7326"],"7326.4":["Custom Button",0,20,["Panel","Operation","Custom Button"],["7326.11"],515,"7326"],"7326.11":["Next Trans All",0,20,["Panel","Operation","Custom Button","Next Trans All"],[],515,"7326.4"],"7326.5":["Sensitivity",0,20,["Panel","Operation","Sensitivity"],[],515,"7326"],"7326.6":["Macro",0,20,["Panel","Operation","Macro"],[],515,"7326"],"7326.9":["Button Tally",0,20,["Panel","Operation","Button Tally"],[],515,"7326"],"7326.12":["Xpt Module Operation",0,20,["Panel","Operation","Xpt Module Operation"],["7322.6","7326.13","7326.14","7326.15"],515,"7326"],"7326.13":["Key Deleg/AUX Assign",0,20,["Panel","Operation","Xpt Module Operation","Key Deleg/AUX Assign"],[],515,"7326.12"],"7326.14":["Xpt Pad Button Assign",0,20,["Panel","Operation","Xpt Module Operation","Xpt Pad Button Assign"],[],515,"7326.12"],"7326.15":["Display Mode Setting",0,20,["Panel","Operation","Xpt Module Operation","Display Mode Setting"],[],515,"7326.12"],"7327":["Maintenance",0,20,["Panel","Maintenance"],[],515,0],"7331":["Config",0,20,["Switcher","Config"],["7331.1","7331.2","7331.3","7331.4","7331.5","7331.6","7331.7","7331.8"],515,0],"7331.1":["M/E Output Assign",0,20,["Switcher","Config","M/E Output Assign"],[],515,"7331"],"7331.2":["PGM Config",0,20,["Switcher","Config","PGM Config"],[],515,"7331"],"7331.3":["K-PVW Config",0,20,["Switcher","Config","K-PVW Config"],[],515,"7331"],"7331.4":["User1-8 Config",0,20,["Switcher","Config","User1-8 Config"],[],515,"7331"],"7331.6":["DME Config",0,20,["Switcher","Config","DME Config"],[],515,"7331"],"7331.8":["Switching Timing",0,20,["Switcher","Config","Switching Timing"],[],515,"7331"],"7332":["Input",0,20,["Switcher","Input"],["7332.1","7332.5","7332.2","7332.3","7332.4"],515,0],"7332.1":["Video Process",0,20,["Switcher","Input","Video Process"],[],515,"7332"],"7332.5":["CCR",0,20,["Switcher","Input","CCR"],[],515,"7332"],"7332.2":["FC Adjust",0,20,["Switcher","Input","FC Adjust"],["3121"],515,"7332"],"7332.3":["FC Input Select",0,20,["Switcher","Input","FC Input Select"],["7322"],515,"7332"],"7332.4":["Active Area Size",0,20,["Switcher","Input","Active Area Size"],[],515,"7332"],"7333":["Output",0,20,["Switcher","Output"],["7333.1","7333.2","7333.3","7333.4","7333.5","7333.6","7333.9","7333.12","7333.13"],516,0],"7333.1":["Output Assign",0,20,["Switcher","Output","Output Assign"],[],516,"7333"],"7333.2":["Video Clip",0,20,["Switcher","Output","Video Clip"],[],516,"7333"],"7333.3":["V Blank/Through",0,20,["Switcher","Output","V Blank/Through"],[],516,"7333"],"7333.4":["Safe Title",0,20,["Switcher","Output","Safe Title"],[],516,"7333"],"7333.5":["4:3 Crop",0,20,["Switcher","Output","4:3 Crop"],[],516,"7333"],"7333.6":["FC Adjust",0,20,["Switcher","Output","FC Adjust"],["3121"],516,"7333"],"7333.9":["Multi Viewer",0,20,["Switcher","Output","Multi Viewer"],["7333.10"],516,"7333"],"7333.10":["Output Assign",0,20,["Switcher","Output","Multi Viewer","Output Assign"],[],516,"7333.9"],"7333.12":["Aux Mix",0,20,["Switcher","Output","Aux Mix"],[],516,"7333"],"7333.13":["Active Area Size",0,20,["Switcher","Output","Active Area Size"],[],516,"7333"],"7334":["Transition",0,20,["Switcher","Transition"],["7334.1","7334.2"],516,0],"7334.1":["Preset Color Mix",0,20,["Switcher","Transition","Preset Color Mix"],[],516,"7334"],"7334.2":["Transition Curve",0,20,["Switcher","Transition","Transition Curve"],[],516,"7334"],"7335":["Key/Wipe/FM/CCR",0,20,["Switcher","Key/Wipe/FM/CCR"],["7335.1","7335.2","7335.3"],516,0],"7335.1":["Show Key",0,20,["Switcher","Key/Wipe/FM/CCR","Show Key"],[],516,"7335"],"7335.2":["Key Auto Drop",0,20,["Switcher","Key/Wipe/FM/CCR","Key Auto Drop"],[],516,"7335"],"7335.3":["Bus CCR/Input CCR/Video Proc",0,20,["Switcher","Key/Wipe/FM/CCR","Bus CCR/Input CCR/Video Proc"],[],516,"7335"],"7336":["Link",0,20,["Switcher","Link"],["7336.1","7336.4","7336.6","7336.7"],516,0],"7336.1":["Internal Bus Link",0,20,["Switcher","Link","Internal Bus Link"],["7336.2","7336.3"],516,"7336"],"7336.2":["Link Bus Select",0,20,["Switcher","Link","Internal Bus Link","Link Bus Select"],[],516,"7336.1"],"7336.3":["Link Table Select",0,20,["Switcher","Link","Internal Bus Link","Link Table Select"],[],516,"7336.1"],"7336.4":["GPI Link",0,20,["Switcher","Link","GPI Link"],["7336.5"],516,"7336"],"7336.5":["GPI Link Adjust",0,20,["Switcher","Link","GPI Link","GPI Link Adjust"],[],516,"7336.4"],"7336.6":["M/E Link",0,20,["Switcher","Link","M/E Link"],[],516,"7336"],"7336.7":["Key Transition Link",0,20,["Switcher","Link","Key Transition Link"],[],516,"7336"],"7337":["Device Interface",0,20,["Switcher","Device Interface"],["7337.1","7337.2","7337.4","7337.5","7337.6","7337.8"],516,0],"7337.1":["Remote Assign",0,20,["Switcher","Device Interface","Remote Assign"],[],516,"7337"],"7337.2":["GPI Input",0,20,["Switcher","Device Interface","GPI Input"],["7337.3"],516,"7337"],"7337.3":["H/L Set",0,20,["Switcher","Device Interface","GPI Input","H/L Set"],[],516,"7337.2"],"7337.4":["GPI Output",0,20,["Switcher","Device Interface","GPI Output"],[],516,"7337"],"7337.5":["AUX Control",0,20,["Switcher","Device Interface","AUX Control"],[],516,"7337"],"7337.6":["DME Type Setting",0,20,["Switcher","Device Interface","DME Type Setting"],["7337.7"],516,"7337"],"7337.7":["DME SDI I/F",0,20,["Switcher","Device Interface","DME Type Setting","DME SDI I/F"],[],516,"7337.6"],"7337.8":["Editor I/F",0,20,["Switcher","Device Interface","Editor I/F"],[],516,"7337"],"7341":["Input",0,20,["DME","Input"],["7341.1"],517,0],"7341.1":["TBC Center",0,20,["DME","Input","TBC Center"],[],517,"7341"],"7343":["Output",0,20,["DME","Output"],["7343.1"],517,0],"7343.1":["Monitor Output",0,20,["DME","Output","Monitor Output"],[],517,"7343"],"7344":["Device Interface",0,20,["DME","Device Interface"],["7344.1","7344.3","7344.4","7344.6","7344.7","7344.9","7344.10","7344.12"],517,0],"7344.1":["DME1 GPI Input",0,20,["DME","Device Interface","DME1 GPI Input"],["7344.2"],517,"7344"],"7344.2":["H/L Set",0,20,["DME","Device Interface","DME1 GPI Input","H/L Set"],[],517,"7344.1"],"7344.3":["DME1 GPI Output",0,20,["DME","Device Interface","DME1 GPI Output"],[],517,"7344"],"7344.4":["DME2 GPI Input",0,20,["DME","Device Interface","DME2 GPI Input"],["7344.5"],517,"7344"],"7344.5":["H/L Set",0,20,["DME","Device Interface","DME2 GPI Input","H/L Set"],[],517,"7344.4"],"7344.6":["DME2 GPI Output",0,20,["DME","Device Interface","DME2 GPI Output"],[],517,"7344"],"7344.7":["DME3 GPI Input",0,20,["DME","Device Interface","DME3 GPI Input"],["7344.8"],517,"7344"],"7344.8":["H/L Set",0,20,["DME","Device Interface","DME3 GPI Input","H/L Set"],[],517,"7344.7"],"7344.9":["DME3 GPI Output",0,20,["DME","Device Interface","DME3 GPI Output"],[],517,"7344"],"7344.10":["DME4 GPI Input",0,20,["DME","Device Interface","DME4 GPI Input"],["7344.11"],517,"7344"],"7344.11":["H/L Set",0,20,["DME","Device Interface","DME4 GPI Input","H/L Set"],[],517,"7344.10"],"7344.12":["DME4 GPI Output",0,20,["DME","Device Interface","DME4 GPI Output"],[],517,"7344"],"7351":["Input Config",0,20,["DCU","Input Config"],[],517,0],"7352":["GPI Input Assign",0,20,["DCU","GPI Input Assign"],["7352.1","7325"],517,0],"7352.1":["H/L Set",0,20,["DCU","GPI Input Assign","H/L Set"],[],517,"7352"],"7353":["Output Config",0,20,["DCU","Output Config"],[],517,0],"7354":["GPI Output Assign",0,20,["DCU","GPI Output Assign"],[],517,0],"7355":["Serial Port Assign",0,20,["DCU","Serial Port Assign"],["7355.1","7355.2","7355.4","7355.5","7355.6","7355.7","7325.4"],517,0],"7355.1":["P-Bus Setting",0,20,["DCU","Serial Port Assign","P-Bus Setting"],[],517,"7355"],"7355.2":["VTR Setting",0,20,["DCU","Serial Port Assign","VTR Setting"],[],517,"7355"],"7355.4":["DDR VDCP Setting",0,20,["DCU","Serial Port Assign","DDR VDCP Setting"],[],517,"7355"],"7355.5":["Extended VTR Setting",0,20,["DCU","Serial Port Assign","Extended VTR Setting"],[],517,"7355"],"7355.6":["Simple VDCP Setting",0,20,["DCU","Serial Port Assign","Simple VDCP Setting"],[],517,"7355"],"7355.7":["DDR Odetics Setting",0,20,["DCU","Serial Port Assign","DDR Odetics Setting"],[],517,"7355"],"7361":["Router",0,20,["Router/Tally","Router"],["7361.1"],518,0],"7361.1":["External Box Assign",0,20,["Router/Tally","Router","External Box Assign"],[],518,"7361"],"7362":["Group Tally",0,20,["Router/Tally","Group Tally"],[],518,0],"7363":["Wiring",0,20,["Router/Tally","Wiring"],["7363.1","7363.2"],518,0],"7363.1":["New",0,20,["Router/Tally","Wiring","New"],[],518,"7363"],"7363.2":["Modify",0,20,["Router/Tally","Wiring","Modify"],[],518,"7363"],"7364":["Tally Enable",0,20,["Router/Tally","Tally Enable"],["7364.1","7364.2"],518,0],"7364.1":["New",0,20,["Router/Tally","Tally Enable","New"],[],518,"7364"],"7364.2":["Modify",0,20,["Router/Tally","Tally Enable","Modify"],[],518,"7364"],"7365":["Tally Copy",0,20,["Router/Tally","Tally Copy"],["7365.1","7365.2"],518,0],"7365.1":["New",0,20,["Router/Tally","Tally Copy","New"],[],518,"7365"],"7365.2":["Modify",0,20,["Router/Tally","Tally Copy","Modify"],[],518,"7365"],"7366":["Parallel Tally",0,20,["Router/Tally","Parallel Tally"],["7366.1"],518,0],"7366.1":["Set",0,20,["Router/Tally","Parallel Tally","Set"],[],518,"7366"],"7367":["Serial Tally",0,20,["Router/Tally","Serial Tally"],["7367.1"],518,0],"7367.1":["Source Assign",0,20,["Router/Tally","Serial Tally","Source Assign"],[],518,"7367"],"7411":["Error Status",0,21,["Error Info","Error Status"],[],518,0],"7412":["Error Log",0,21,["Error Info","Error Log"],[],518,0],"7431":["LAN Status",0,21,["System Info","LAN Status"],[],518,0]};
const M5=["3111","3112","3113","3114","3115","3116","3213","3231","6113.23","6113.24","6211.1","6221","6222","6223","6224","6225","6226","6227","6311.1","6321","6321.1","6322","6323","6324","6325","6326","6327","6332","6333","6334","6335","6336","6337","6342","6343","6344","6345","6346","6347","6351","6352","6353","6354","6355","6356","6357","6411.1","7121","7121.1","7131","7131.1","7132","7132.1","7133","7133.1","7134","7134.1","7313.2","7321","7321.11","7321.17","7321.18","7321.19","7321.2","7321.3","7321.6","7321.7","7322","7322.5","7322.6","7323","7324.3","7326.14","7331","7331.1","7331.2","7331.3","7331.6","7333.1","7334","7334.1","7335","7335.1","7335.2","7336.2","7336.5","7336.6","7336.7","7337.2","7337.4","7352","7354"];
const C0=`@1111 55,102,103,104,105,106,107
=Key Type: Luminance{Clip,Gain,Density,Filter}; Linear{Clip,Gain,Density,Filter}; Chroma{,,Density}; Color Vector{Y Clip,Y Gain,C Clip,C Gain,Density|Y Filter,C Filter}; Wipe Pattern; Key Wipe Pattern{Size,Soft,Density}
+Clean Mode; Key Invert; Key Position{H Phase,Left,Right}
=Key Fill: Key Bus; Matte
=Key Source: Self; Auto Select; Split
@1111.1 103,105,106,107,108,109
~Fine adjustment of a chroma key.
=Mix Mode: Normal Mix; Additive Mix
+Key Active; Plane{Luminance}; Window{Crop,Angle}; Y Balance{Clip,Gain,Luminance|Mixture}; FRGD CCR{Video Gain}
=Color Cancel: Color Cancel{Luminance,Saturation,Hue}; Cancel Key{Clip,Gain,Hue}; Key Position{H Phase,Left,Right}
=Auto: Sample Mark{Position H,Position V,Size}; Auto Start!
@1111.2 104,105,106
~The colour that fills the key.
=Fill Matte: Flat Color{%L}; Mix Color{Size,Soft}
+Color1{%L}; Color2{%L}
@1111.3 105
=Target: Fill; Source
=Assign: Video; Key
+Set Xpt!
=Key Source: Self; Auto Select; Split
@1112 109,110,111,112
=Edge: Normal; Border{Width,,Density}; Drop Border{Width,Position,Density}; Shadow{Width,Position,Density}; Outline{Width,,Density}; Emboss{Width,Position,Density}
+Separate Edge{Top,Left,Right,Bottom,Density}; Soft Edge{Soft}; Fine Key; Key Drop; Zabton{Size,Soft,Density}
=Emboss Fill: Matte1{%L}; Matte2{%L}
=Zabton Pattern: Key Wipe; Key Edge Pattern; Mask Pattern
@1112.1 105,110,111,112
~The colour of the edge of the key.
=Edge Matte: Flat Color{%L}; Mix Color{Size,Soft}
%M
@1112.3 112
~A zabton is a soft coloured area behind the key.
+Zabton Color{Luminance,Saturation,Hue,Density}
@1112.4 110,111
~Chooses how the key moves when it has a border, and whether the key waits one frame.
+Frame Delay
@1113.1 113,117
~Press the pattern that you want, 1 to 24.
*Size,Soft
@1115 122,123,124,126
~Makes the key smaller or larger, moves it and turns it. The Enhanced Effect page adds borders, shadows, mosaic and defocus.
+Resizer
@1115.2 125,126,236
=Crop: Crop{H,V,All|Top,Left,Right,Bottom}
=Border: Border{H,V,All,Density|Top,Left,Right,Bottom}; Border Soft{Inner Soft,Bound Soft}
=Border Mode: Flat Color{%L}; Beveled Color Edge; Beveled Light Edge
@1115.3 125,232,236,281,282
=Video Field/Frame Mode: Adaptive Y/C{Mode}; Adaptive Y{Mode}; Field; Frame
=Key Field/Frame Mode: Adaptive{Mode}; Field; Frame
+Edge Soft{Soft}
@1116 96,97,117,140,153
=Blink: Key Blink{Blink Rate,Duty}; Edge Blink{Blink Rate,Duty}
=On Transition Type: Mix; Wipe; DME Wipe
=Off Transition Type: Mix; Wipe; DME Wipe
*Transition Rate
@1116.1 105,112,137,140,141
~The wipe of a key that comes in or goes out by itself.
=Edge: Soft{Soft}
=Direction: Normal; Normal/Reverse; Reverse
+Position{Position H,Position V}; Auto Center!; Aspect{Aspect}; Multi{H Multi,V Multi,Invert Type}
=Rotation: Angle{Angle,Magnitude}; Speed{Speed}
@1116.2 103,105,112,140
~Press the pattern that you want, 1 to 24.
@1116.3 152,153,154,155
~The DME wipe of a key that comes in or goes out by itself.
=Position: Position{H,V}; Center!
+Size{Size}
=Crop Mode: Crop{H,V,All|Top,Left,Right,Bottom}; 4:3 Crop
@1116.4 152,153,156
~Press a pattern button to choose it.
=Pattern Select: Resizer Frame I/O
@1151 22,103,113,131,133,134,135
~Press the pattern that you want, 1 to 24.
@1154 89,134,135,136,149,150,151
=Direction: Normal; Normal/Reverse; Reverse
=Edge: Border{Width}; Soft Border{Width,Inner Soft,Outer Soft}
=Edge Fill: Utility 1 Bus; Matte
@1154.1 135,136,137
~The colour of the edge of the wipe.
=Edge Matte: Flat Color{%L}; Mix Color{Soft}
=Mix Pattern: Wipe; Pattern{Size,Soft,Pattern}
%M
@1155 134,136,137,138,139,140
=Position: Position{Position H,Position V}; Center!; Auto Center!
+Aspect{Aspect}; Multi{H Multi,V Multi,Invert Type}
=Rotation: Angle{Angle,Magnitude}; Speed{Speed}
@1157 137,141,142,143
+Store!; Delete!
@1167 137,141,142,143,156
~Ten memories for a DME wipe with its settings. The manual does not show this page.
+Store!; Delete!
@1161 144,145,149,150,151
~Press the pattern that you want for a DME wipe with one channel.
@1164 89,149,150,151
=Direction: Normal; Normal/Reverse; Reverse
=Edge: Border{Width,,Luminance,Saturation,Hue}; Soft Border{Width,Inner Soft,Luminance,Saturation,Hue}
@1165 150,151,152,154
=Position: Position{H,V}; Center!
=Position Select: Top Left; Top Right; Bottom Left; Bottom Right
+Size{Size}
=Crop Mode: Crop{H,V,All|Top,Left,Right,Bottom}; 4:3 Crop
@1165.1 151,152,154
=Crop Transition: Cut; Linear
=Release Transition: Last 5%; Last 30%; Off
@1171 81,84,85,86,88,175
=Transition Type: Mix; NAM; Super Mix{,A Gain,B Gain}; Preset Color Mix; Wipe; DME Wipe
=Preset Color Mix Fill: Flat Color{,Luminance,Saturation,Hue}
*Transition Rate
@1173 81,82,84,104
~Which key lies in front now.
=Priority1: Key1; Key2; Key3; Key4
=Priority2: Key1; Key2; Key3; Key4
=Priority3: Key1; Key2; Key3; Key4
=Priority4: Key1; Key2; Key3; Key4
@1174 81,82,84
~Which key lies in front after the next transition.
@1176 175,176
=BKGD Transition Type: Mix; Nam; Super Mix; Preset Color Mix; Wipe; DME Wipe
=Select: BKGD Transition; FM1&2 Clip
=BKGD Transition Direction: Normal
=BKGD Transition Set Timing: Start!; Stop!
+Timing Reset!
@1177 346
=Attribute Xpt Hold: BKGD A; BKGD B; Key 1; Key 2; Key 3; Key 4; Key 5; Key 6; Key 7; Key 8; DME 2nd Video; Util 1; Util 2
+Store; Delete; Rename; Bank Sel^n
=Attribute: Effect Dissolve; Auto Transition; GPI Output
@2210 23,183,184
=Matte: Flat Color{%L}; Mix Color{Size,Soft,,,Pattern}
%M
+Color Invert; Pairing{Width}
=Modulation: H{Amplitude,Frequency,Speed}; V{Amplitude,Frequency,Speed}
@2210.1 183
~Press the pattern that you want, 1 to 24.
*Size,Soft
@2311 187,188,189,190,191
~Choose the AUX bus and its signal, and correct its colours.
=CCR: CCR
=Video Process: Video Process
=Primary CCR: Primary CCR
=RGB Clip: RGB Clip
+Unity!
*Transition Rate
@2511 164,165,166,176,177
+Pair; Find^k; Direct Recall; Recall!; Sub Display; More
*No
@2512 163,164,165,383
+V/K Mode; Pair; Freeze Enable; Freeze & Store; Box Mask{Top,Left,Right,Bottom}; Mask Link; Store^k
=Freeze: Frame!; Field!; Off!; Undo!
@2514 167,168
+V/K Mode; Pair; Record Enable; File Name^k; Duration^n; Record!; Stop!
@2515 168,169,170
~Turns a series of still pictures into a keyframe effect.
+Pair; Create Key Frame!; Append Key Frame!
*,,Viewer,,Register
@2521 166,170,171,176,177
+Pair; Find^k; Direct Recall; Recall!; Sub Display; More
@2522 164,166,171,172
=Start TC: Set!; Clear!
=Stop TC: Set!; Clear!
+Pair; Trim!; Loop; Cue!; Rewind!; Play!; FF!; Stop!
@2523 172,173,174,181
~Records video into a frame memory.
=Record Enable: Clip; Ext Clip
+Pair; V/K Mode; Name^k; Clip Duration^n; Record Start!; Record Stop!
@2525 168,169,170,174
+Ancillary Enable
@2531 166,167
=Reposition: Normal{Position H,Position V}; Black&White{Position H,Position V}; Center!
@2532 167
+Lock
@2541 163,176,177
+Couple!; Separate!; Select All
@2542 180,181
~Finds pictures on a DDR or VTR by themselves and stores them.
+Extraction Start!
*No,,
@2544 176,177
~Moves files to another folder.
+Pair; Select All; Move!
@2545 176,177
+Pair; Select All; Delete!
*,,Viewer
@2546 177,178
+Rename^k
*,,Viewer
@2551 172,173
~Folders for the pictures and clips.
+New^k; Rename^k; Delete!; All
@2561 177,178
+Refresh Status!; Format!
@2562 177,178,179,180
+Refresh Status!; Rename^k; Delete!
=Backup: Replace!; Append!
=Restore: Replace!; Append!
@2564 179,180
+Backup Enable; Backup Start!
@2565 180,181
=Restore Type: Replace; Append
+Restore Enable; Restore Start!
@3111 23,184,185,186,187,188
~Copies or swaps everything of the M/E-1 and PGM/PST banks.
+Copy!; Swap!; Undo!
@3112 23,184,185,186,187,188
~Copies or swaps the settings of a key.
+Copy!; Swap!; Undo!
@3113 185,186,187,188
=Data Select: Wipe; Key Wipe
+Copy!; Swap!; Undo!
@3114 185,186,187,188
~Copies or swaps DME wipe settings.
+Copy!; Swap!; Undo!
@3115 185,186,187,188
~Copies or swaps the colour of key fills, edges and backgrounds.
+Copy!; Swap!; Undo!
@3116 185,186,187,188
~Copies or swaps single colours.
+Copy!; Swap!; Undo!
@3121 185,186,450,452,453
~Copies the settings of a format converter input or output.
=Data Select: Input; Output
+Copy!
@3211 186,187,188
=Switcher: GPI
@3213 201,445
=M/E-1 Side Flags: Bkgd A; Bkgd B
@3221 186,187,188,453
~Safe title lines for outputs 1 to 12.
+Safe Title
@3231 187,188
~Shows and sets the transition times of a bank.
=Transition Rate: Transition{Transition Rate}; Key K1-K4{Key1 Trans Rate,Key2 Trans Rate,Key3 Trans Rate,Key4 Trans Rate}; Key(On) K1-K4{Key1 Trans Rate,Key2 Trans Rate,Key3 Trans Rate,Key4 Trans Rate}; Key(Off) K1-K4{Key1 Trans Rate,Key2 Trans Rate,Key3 Trans Rate,Key4 Trans Rate}; FTB{Transition Rate}
@5111 190,191,424
=Level Button No: Level 1; Level 2; Level 3; Level 4
@5111.1 190,191
~Press the button of the destination or source that you want.
@5311 293,294,295
+Set!; All Off!; Test Fire!
@5321 291,292,293
~Actions for P-Bus devices at points in an effect.
=Action: Store{,,Store No}; Recall{,,Recall No}; Trigger{,,Trigger No}
+Set!; All Off!; Test Fire!; Direct Store
@5331 297,298,299,300,301,302
=Start TC: Set^n; Clear!
=Stop TC: Set^n; Clear!
=Delay: Set^n; Clear!
=Variable Speed: Set!; Fit!{,Variable}
=Mode: Loop; Recue
@5332 300,301,302
=Action: Cueup!; Start!; Stop!
+Clear!; Test Fire!
@5333 290,297,301,302,303
=Sort: File Name; File No; Update
+File List Update!
@5421 373,374,375,376,548
~Removes macros that are linked to buttons.
=Xpt Attachment Mode: Button Mode; Pair Mode
+Delete!; All Clear!
@5431 376,377,378,379
~Runs a menu macro, a row of menu steps that the switcher does for you.
+Rewind!; Run!; Stop!
@5441 380,381
+Set!; Rewind Action>5441.1
@6111 208,312
~Shows the key frame effect of each region on a time line.
*Region Scroll
@6113 310,325,326,327
~Choose a region here, and then set how each part moves between the keyframes.
@6113.1 310,325,326,327,328,329
~Press a box to change how that part moves between the keyframes.
@6115 208,313,314
=Priority: Insert!; Default!
+Active Region; Display
@6200 335,336,345
~A list of effect registers 1 to 99. Press the title at the top left of the Effect menu to open it.
+Lock; Delete!; Rename^k
=Copy: From __; To __
@6211 330,331,332
~Shows the master timeline registers.
@6211.1 330,331,332,333,334
+ALL; SWR ALL; Assign{,,Effect Reg}
=Store: Store!; Undo!
*Master Reg
@6221 331,332,333,334
+ALL; Effect Dissolve{,,,Eff Diss Duration}
*,,,,Temp Dur
@62x2 333,334,335
~Protects registers. An empty register cannot be protected.
+ALL; Lock
@62x3 333,334,335
+ALL
=Copy: W/o Name; Copy!
+Merge!
@62x4 331,332,333,334,335
~Moves a register. The left list is the source, the right list the destination.
+ALL; Move!
@62x5 331,332,333,334,335
~Swaps two registers.
+ALL; Swap!
@62x6 333,334,335
+ALL; Delete!
@62x7 335,336,345
~A name has at most 8 characters.
+Rename^k
@6300 335,336,345,346
~A list of snapshot registers 1 to 99.
+Lock; Delete!; Rename^k
=Copy: From __; To __
@6321 343,344
+ALL; Effect Dissolve{,,Eff Diss Duration}; Auto Transition; GPI Output{,,,GPI Out Port}
*,,,,Temp Dur
@6321.1 343,344
+Plural; ALL
@6321.2 343,344
+Clip Event; Set!
@6351 130,344,345
=Recall Mode: XPT; Modifier; Transition
@6411 331,332,350,351
~Shows the shotbox registers.
+Recall!; ALL
@6411.1 331,332,350,351
=Assign: Snapshot{,,Snapshot}; Effect{,,Effect}
+ALL; Auto Run
=Store: Store!; Undo!
*Shotbox Reg
@7111 290,380,381,385,386,387
*,,Num
@711x.1 388
+Rename^k; Delete!
@7131.1 385,386,388,389
+Rename^k; Delete!
*List,,Num
@7131 384,385,386,387,388,395,487
*,,Num
@7142.2 368,369
+Insert Before!; Insert After!; Delete!; Modify!; <Prev!; >Next!
*No
@7142.3 370,371
=Edit: Insert Before!; Append!; Delete!
+Set!; Store^n; Exit
*No,,ME No
@7144.2 378,379
+Auto Insert; Pause Set!; All Event Select; Insert Before!; Insert After!; Delete!; Modify!; Store^n; Exit
@7151 387,388,389
~Saves and loads the pictures and clips.
+Still; Clip; All
@7152 388,389,390
+New^k; Rename^k; Delete!
@7153 180,390
+Save!; Load!
@7161 390,391
=Category: All Select
+Frame Memory; CLR Before Load; Save!; Load!; Copy!
@7162 390,391,392
~Moves pictures to and from other programs, as .BMP files.
+Still; Clip; Export!; Import!
@7211 486,487
~Gives the inputs your own names, so that files from another switcher find the right input.
+Usr Src Name^k; Apply Patch Tbl!
@7212 486,487
~Links the source names of another switcher to your own inputs.
@7212.1 487
=Table Assign: Set!; Insert!; Delete!
@7311 397,399,413,414
+Group ID^n; Auto Config!; Define!
@7313 211,397,399,400,402,403,405
~Chooses the video format of the whole system. Changing it erases pictures in frame memory.
=4K/QFHD Mode: Off; Square; 2-sample interleave
=Ref Input Format: Tri Sync; BB
+Signal Format; Clear!; Execute!
@7313.1 403,404,405,453
=Screen Aspect: 16:9; 4:3; Independ
@7313.2 403,404,405
=M/E-1: 16:9; 4:3
=P/P: 16:9; 4:3
=USER: 16:9; 4:3
+Aspect Execute!
@7313.4 402,403
~Chooses the format on the inputs and outputs of the format converter.
+Clear!; Execute!
@7314 395,405,406,407,408,411,551
=Start Up Mode: Resume; Custom
=Setup: User; Factory; Save!; Load!
=Initial Status: User; Factory; Save!; Load!
+Setup Define!; Initial Status Define!; Execute!
@7315 405,406,407,408,411,540
=Initialize: Reset; All Clear
+Execute!
@7316 204,205,406,407,408,410,411,412
~Shows the versions of the devices, and sets the clock.
+Set Date/Time{Month,Day,Year|Hour,Min,Sec}; FM Ancillary; Execute!
@7316.8 406,411,412,413
+Execute!
@7316.10 406,407,408,411
+Display All Software; Set!; Execute!
@7317 406,411,412,413,414
+Refresh!
=USB Storage Device: Format!; Set Primary!; Auto Detect
@7317.1 413,414
+Lock Item Select; Lock Item All Clear!; Lock^k; Change Password^k
@7317.2 413,414
+Lock Item Select; Clear!; Execute!; Lock^k; Change Password^k
@7321 206,414,415,416,417,420
~Chooses which bank each row of the panel works on.
=M/E Assign: M/E1; M/E2; M/E3; M/E4; M/E5; P/P; 1st AUX; 2nd AUX
=M/E Operation: Enable; Disable; Inhibit
+Dual M/E Assign!; Dual M/E Xpt Swap
*Bank
@7321.2 416,417
=Key Select: Key1; Key2; Key3; Key4
+Next Trans Link
@7321.3 415,416,417
+Link Matrix Set!; Clear!
*Link No,Link Matrix
@7321.4 416,417
+Source Set!; Destination Set!; Level Set!; Init Link Table!
*Link Matrix
@7321.5 416,417
+Link Source Set!
@7321.6 416,417
+Master Bus Set!; Linked Dest Set!
*Link No
@7321.7 417
~Links the 23 region buttons of the numeric keypad block to regions.
+Set!; Clear!; Default!; All Select
@7321.17 419
+Set!; Clear!; Default!
@7322 420,421,422,423,424
~Decides which signal lies under which cross-point button.
+Table Assign Set!
@7322.1 420,421,422,423
=Button Assign: Set!; Insert!; Delete!
+Inhibit
=Xpt Shift Mode: Hold; Lock; Off
*Table No
@7322.5 420,421,422,423
=Assign: Video; Key
=Xpt Assign: Set!; Insert!; Delete!
+Inhibit
=Xpt Shift Mode: Hold; Lock; Off
@7322.6 421,422,423,438
+Source Name^k
=Source Color: User Color 1; User Color 2; User Color 3
*Source No,Num
@7322.8 421,422,423
+Copy!
@7322.9 422,423
~Sends the names to other panels.
+Src Name Export!; Dest Name Export!
*Station ID
@7322.10 201,422,423,424,446
+Side Flags Btn Assign
@7322.12 421,422,423
+Execute!
@7323.1 190,422,423,425,426
+Inhibit; Dest Set!; Source Table Set!; SS Enable
*,,Source Table
@7323.3 425,426
=Source Table Select: 1; 2
+Source Set!
@7324 426,427,428,429,433
=Action: Menu Shortcut; Utility Command; Macro Recall{,,Macro}; Shotbox Recall{,,Shotbox}
+Action Set!; Clear!; Reg Name Display
@7324.2 429,431,433,462,472
=Action: Menu Shortcut; Utility Command; Macro Recall{,,Macro}; Shotbox Recall{,,Shotbox}
+Action Set!; Clear!; Reg Name Display
@7325 434,435,477,478
=P-Bus Control: Trigger; Timeline
=Aux Bus Override Mode: Momentary; Latch
@7326 434,435,436,437,438
=Trans Rate Display: Frame; Timecode
=Source/Dest Name: Sw’er Local; S-Bus Descript; S-Bus Type + Num
=Name Display Mode: Auto; 4 Character
@7326.2 434,435,436,551
=Recall Mode: Recall; Recall&Rewind
=REWIND&1st KF: GPI; P-Bus; DDR/VTR; Macro
+1st KF Auto Insert; Effect Auto Save; Default KF Duration^n
@7326.4 92,436,437,438,441
=Auto Trans/Take: Continue; Cancel
=Trans Pvw: Lock; Hold; One Time
+Auto Trans/Cut Swap
@7326.5 437,438,441,442
=Trackball Normal Mode: x1; x2; x4
=Trackball Fine Mode: 1/2; 1/4; 1/8
=Double Click: Fast; Normal; Slow
@7326.6 373,437,438,441
=Macro Execution Mode: Normal; Step
=Attachment Setting Mode: With Btn Function; W/o Btn Function
=Macro 2nd Recall Mode: Continue; Cancel
=Macro Recall Override: Enable; Disable
+Attchd Btn Indication
@7326.9 434,435,454,477,478
=Tally Type: R1; R2; R3; R4; R5; R6; R7; R8
@7326.13 434,435,436,438,477,478
~Gives the buttons of the 1st row their bus or function.
+Set!
@7327 437,438,441,442
+Screen Saver{Sleep Time}; Panel Sleep Mode{Sleep Time}; LCD Btn Brightness{Brightness}; Display Brightness; Switch Brightness; Touch Beep; Touch Panel Calibration!
=Mouse Wheel Direction: Scrl Down = Clockwise; Scrl Up = Clockwise
=Mouse Slider Control: Left Button; Right Button
@7331 202,205,207,208,443,444,445
=M/E Config: Standard; Multi Program
@7331.8 443
=Switching Timing: Any; Field 1; Field 2
*,,Phase
@7331.7 201,444,445
=Aspect: 4:3; 16:9
+Auto Side Flags; Auto Crop; Width{,,Left,Right,All}
@7332 212,445,446,447,448,450,451
~Settings for each primary input.
+Through Mode; FC Name^k; Frame Delay{,Frame Delay}
@7332.2 448,449,450,451
+Default!; Enhancer{,Detail Gain,Limiter,Crisp,Level Depend|,Frequency,H/V Ratio}
=Conversion: Frame; Field; Adaptive{,Motion Select}
=Aspect: Edge Crop; Letter Box; Squeeze
=Edge Crop Position: Position{,EC Position}; Center!
=Letter Box Position: Position{,LB Position}; Center!
@7332.3 403,448
+Set!
@7333 212,452,453,454,455
~Settings for each output.
+Inhibit
@7333.1 205,452
+Set!
@7333.2 452,453
~Limits the brightness and colour of an output.
+Default!
*,White Clip,Dark Clip,Chroma Clip
@7333.3 452,453
+V Blank Mask{,Mask End}; Through Mode
@7333.4 453
+Safe Title; Box1; Box2; Cross; Grid
=Box1 Adjust: Box1{,Box Size,Luminance}
@7333.5 453,454
+4:3 Crop
@7333.9 453,454
=Multi Viewer: 1; 2
=Split Mode: Split 4; Split 10
=Name Enable: Enable; Disable
*,Name Position H,Name Position V
@7333.10 453,454
+Set!
@7334 92,188,437,455,456,457,458
=Key Transition: Same; Independ
=Transition Preview: One Time; Normal
=FTB: Enable; Disable
+Bus Toggle
@7334.1 455,456
=Stroke Mode: Normal; Single
=Non Drop Key: Key1; Key2; Key3; Key4
@7334.2 455,456
=Fader Curve: Normal; Adv Tally Mode
@7335 456,457,458,459
=Key Memory: Simple; Full; Off
=Key Priority: Normal; Fix
=Xpt Hold Mode: Key Disable; Xpt Hold
=Pattern Limit Transition: Auto; Manual
+FM Auto Store
@7335.1 457,458
~Which preview output shows the key signal while you press SHOW KEY.
+Hold Time{Hold Time}
@7335.2 457,458
@7335.3 189,446,447,456,457,458,459
=Bus Select: Master Bus
+Bus CCR
@7336.1 457,458,459
~Makes one bus follow another.
+Clear!
*,,Link Table No
@7336.2 457,458,459
=Bus Select: Master Bus; Linked Bus
+Link Table Set!; Clear!
@7336.3 458,459,460
+Link Src Set!; Init Link Table!
@7336.4 458,459,460
~Sends a pulse to another device when you press a button or choose a source.
=Video/Button: Select; Clear
=Bus: Enable; Disable; All Enable
+Re-Entry Enable
@7336.5 458,459,460
+Delay Set!
*GPI Port,,,,Delay
@7336.6 458,459,460,462
=M/E Select: Master M/E; Linked M/E
+M/E Set!; Transition Only; Clear!
@7336.7 460,462
=Key Select: Master Key; Linked Key
+Key Set!; Clear!
@7337.2 460,461,462,463
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
=Target: M/E-1; P/P; Common/Setup
+Action Set!
@7337.3 462,463
+H Set!; L Set!
@7337.4 462,463,464
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Status; No Operation
=Source: M/E-1; P/P; Common
+Action Set!; Test Fire!
*,,Pulse Width,Timing
@7337.5 464
=Control: Remote1; Remote2; Remote3; Remote4
=Control Mode: Enable; Disable; Manual
@7337.8 463,464,465,479,480
=: All; Specified
@7361 208,479,480,540
=Device: SWR1; SWR2
=Matrix Size: 128 × 128
=Alias Name Gp: Gp No{Gp No}; Set!
+Set!
*Source,Destination,Level
@7362 479,480,540
=Tally Group: R1; G1; R2; G2; R3; G3; R4; G4; R5; G5; R6; G6; R7; G7; R8; G8
+SBus Tally Enable
@7363 480,481,482
~The wiring between outputs and inputs, so that tally lights follow the signal.
+Delete!; Sort!
@7363.1 480,481,482
+Execute!
*Destination (From),Destination (To),Destination (Level),Source (From),Source (Level)
@7363.2 481
~Changes one line of the wiring list.
*Destination (From),Destination (To),Destination (Level),Source (From),Source (Level)
@7364 470,473,480,482,483,484,485
+Delete!
@7364.1 480,481,482,483,484,485
=Tally Enable: Enable; Disable
+Execute!
*Destination Address,Destination Level,Tally Type
@7364.2 481,482,483,484,485
+Execute!
@7365 481,482,483,484,485
+Delete!
@7365.1 481,482,483,484,485
+Execute!
*Copy From,Copy To
@7365.2 481,482,483,484,485
+Execute!
*Copy From,Copy To
@7366 484,485
~Tally signals on the 25-pin connectors.
@7367 484,485
=Serial Tally Port: 1; 2
=Tally Group: 1; 2
@7367.1 484,485
+Source Address Set!; Clear!; All Clear!
*,Source Addr
@7411 553,554,555
~Shows the errors that are there now.
+Refresh Status!; Error Popup
@7412 554,555,556
~Shows the errors of the past.
+Clear!; Error Popup
*No
@7431 488
@0021 62,63,64,67,68,378
~The menus that you use often. Each group has 15 buttons.
@0022 64,67,68
+Rename^k; Copy!; Paste!; Clear!; Color Set
@0023 63,64,67,68,377
+Page Set^n; Rename^k; Copy!; Paste!; Clear!; Color Set
@0023.1 377
~Puts a menu macro on a button of the shortcut menu.
+Set!; Clear!
@1112.2 105,111,112,138,140
~Press the pattern that mixes the two colours, 1 to 24.
@1154.2 136,138,140
~Press the pattern that mixes the two colours, 1 to 24.
@1115.1 116,117
~Chooses which digital effects channel you see on the monitor.
=Monitor Set: DME Select
@1116.5 153
~Press the pattern that you want for a wipe with two effects channels.
@1116.7 152,154,155
~When the crop goes away during the effect.
=Crop Transition: Cut; Last 5%; Linear
=Release Transition: Last 30%; Last 5%; Off
@1162 149,150
~Press the pattern that you want for a DME wipe with two channels. Some patterns have settings of their own.
@2220 186
~The second colour background. It has the same page as Color Bkgd1.
@3232 188,454
~The time of a mix between two AUX buses.
*Transition Rate
@3311 116,121,188,190,191
~Shows which digital effects channel is in use, and by which bank. Blue: in use, but not on the final output. Red: on the final output.
@4111 233,234,235,236
~Borders, soft edges and cropping of a picture in a digital effects channel.
+Border{H,V,All,,Density|Top,Left,Right,Bottom,Density}; Border Color{%L}; Border Soft{Soft}; Crop{H,V,All|Top,Left,Right,Bottom}; Edge Soft{Soft}
=Border Fill: Flat Color{%L}; Mix Color; Ext Video
=Invert/Crop Process: Crop –> Invert; Invert –> Crop
@4112 236,237
~Gives the edge of the picture a raised look.
+Beveled Edge{H,V,All}
=Edge Mode: Light{Top,Left,Right,Bottom,All}; Color
=Color Adjust: Top{%L,Density}; Left{%L,Density}; Right{%L,Density}; Bottom{%L,Density}; All{%L,Density}
+Edge Soft{Inner Soft,Bound Soft}
@4113 236,237
~A border that follows the shape of the key. Not with the MKS-6570 or MVE-8000A.
+Key Border{H,V,All,Soft,Density}; Flat Color{%L}; Outline
@4114 236,237,238,239,240
~A border of its own colours around the picture. Not with the MKS-6570 or MVE-8000A.
+Art Edge{H,V,All,,Density|Top,Left,Right,Bottom,Density}; Edge Position{Top,Left,Right,Bottom,All}; Soft{Inner H,Inner V,Outer H,Outer V,All}; Round Corner
=Art Edge Source: Flat Color; Gradation Matte; Rainbow Matte; Radial Gradation; Radial Rainbow; Rainbow Gradation
=Rotation: Angle{Angle}; Speed{Speed}
=Color Adjust: Color 1{%L}; Color 2{%L,Hue Offset}; Color 3{%L,Hue Offset}
@4115 239,240,241,242,243,244
~A shadow of the picture that you can move, tilt and stretch.
+Flex Shadow{H,V,Size All,Soft,Density}
=Flex Shadow Source: External; Internal
=Flex Shadow Fill: Flat Color{%L}; Mix Color; Ext Video
+Size{Size H,Size V,Size All,Soft,Density}; Axis Loc{Axis Loc H,Axis Loc V}; Skew{Skew H,Skew V}; Perspective{Perspective H,Perspective V}
=Invert: H; V
+Combine Shadow{Density}; Drop Shadow{H,V,,,Density}; Drop Shdw Color{%L}
@4116 243,244,245
~Cuts the picture along a pattern.
+Wipe Crop; Pattern Select>4116.1; Position/Size{H,V,Size,,Pattern}; Invert; Aspect{Aspect}
=Rotation: Angle{Angle}; Speed{Speed}
=Modulation: H{Amplitude,Frequency,Speed}; V{Amplitude,Frequency,Speed}
+Multi{H Multi,V Multi,Invert Type}
=Border Fill: Flat Color{%L}; Mix Color; Ext Video
=Edge: Border{Width}; Soft{Soft}; Soft Border{Width,Inner Soft,Outer Soft}
@4116.1 243,244
~Press the pattern that you want: 1 to 24, or 304.
@4117 235,240,244,245,246,278
~Mixes two colours along a pattern, for borders and backgrounds.
+Mix Pattern Select>4117.1; Position/Size{H,V,Size,Soft,Pattern}; Color Invert; Color1{%L}; Color2{%L}; Aspect{Aspect}; Multi{H Multi,V Multi,Invert Type}
=Rotation: Angle{Angle}; Speed{Speed}
=Modulation: H{Amplitude,Frequency,Speed}; V{Amplitude,Frequency,Speed}
@4117.1 244,245
~Press the pattern that mixes the two colours, 1 to 24.
@4121 245,246,247
~Makes the picture unsharp. The number of settings depends on the effects unit.
+Defocus
=Defocus Mode: Video/Key{H,V,All}; Video{H,V,All}; Key{H,V,All}
+Clean Defocus; Blur
=Blur Mode: Video/Key; Video; Key
+Mask>4127
@4122 246,247
~Repeats the picture many times on the screen.
+Multi Move{Center X,Center Y,Size,Aspect}
@4123 246,247,248
~Changes the colours of the picture.
+Sepia{Mix Y,Mix C,Mix All}; Sepia Color{%L}; Mono; Poster/Solar{Poster,Solar}; Nega Y; Nega C; Contrast{Y Clip,Y Gain,Y Offset,C Gain}; Mask>4127
@4124 249,250
~Turns the picture into tiles.
+Mosaic{Size,Aspect}; Mask>4127
@4127 246,247,248,249,250,251,252
~Limits an effect to a part of the picture.
=Mask: Effect Gp1; Effect Gp2
+Position/Size{H,V,Size,Soft,Pattern}; Invert; Aspect{Aspect}
=Rotation: Angle{Angle}; Speed{Speed}
@4131 252,253
~Holds the picture, or makes it move in steps.
=Freeze Timing: Frame; Field1
=Freeze: Hard Freeze; Time Strobe{Duration,Live}; Film{Film}
@4141 253
~Bends or breaks up the picture. Only one of these effects works at a time.
+Off
@4141.1 253,254,255,256,258
~Moves the picture in waves.
=Mode: H&V{Amp H,Freq H,Offset H,Speed H,Slant|Amp V,Freq V,Offset V,Speed V,Slant}; Size{Amp H,Freq H,Offset H,Speed H}
+Lock; Form{Form H,Form V}; Random{Random H,Random V,Random All}; Range{Size H,Offset H,Size V,Offset V}; Range Envelope{Envelope H,Envelope V}; Range Rev H; Range Rev V
@4141.2 255,256
~The picture as seen through a mosaic of glass.
+Lock; Form; Range; Range Rev H; Range Rev V
@4141.3 255,256
~The picture waves like a flag.
+Lock; Form; Range; Range Rev H; Range Rev V
@4141.4 255,256
~Twists the picture.
*Amp V,Freq V,Offset V,Speed V,Slant|Amp H,,Offset H,,Slant
+Lock; Form
@4141.5 256,257,258,259
~Ripples, like water.
=Mode: Radial{Amp R,Freq R,Offset R,Speed R,Amp A}; Angular{Amp A,Freq A,Offset A,Speed A,Amp R}; Both; Shape{Amp R,Freq R,Offset R,Speed R,Shape|Aspect,Angle}
+Plus Only; Position{H,V}; Range{Size R,Offset R,Size A,Offset A}; Range Rev R; Range Rev A; Lock; Form; Random; Range Envelope
@4141.7 257,258,259
~The picture leaves in rings.
+Transition{Transition,Random,Spiral}; Partition{Width,Random,Angle}; Position{H,V}; Pixel{Density,Random}
@4141.8 257,258,259
~The picture breaks like glass.
+Transition; Partition; Position; Pixel
@4141.9 258,259
~The picture leaves in bars.
+Transition{Transition,Random,Angle}; Partition{Width,Random,Angle}
@4141.10 258,259
~Turns parts of the picture like a blind.
=Mode: Bar; Wedge
+Transition{Rotation,Perspective}; Partition; Position{H,V}
@4141.11 258,259,260
~Splits the picture.
=Mode: Single; Double
+Position{H,V}
@4141.12 258,259,260
~Splits the picture into strips that slide.
*Transition H,Random H,Skew H,Width H,Angle|Transition V,Random V,Skew V,Width V,Angle
@4141.13 259,260
~Mirrors one half of the picture onto the other half.
=Mirror: Left to Right; Right to Left; Top to Bottom; Bottom to Top
+Position{H,V}
@4141.14 259,260,261
~Mirrors the picture several times.
*Interval H,Offset H,Interval V,Offset V,Angle
+Position{H,V}
@4141.15 259,260,261
~The picture as in a kaleidoscope.
*Number,Phase,Offset H,Offset V
+Mirror H; Mirror V; Position{H,V}; Cyclic
@4141.16 260,261,262
~Enlarges a part of the picture, as with a lens.
=Mode: Circle{Magnify H,Curve H,Size H}; Rectangle{Magnify H,Curve H,Size H,Angle,Aspect}; Star{Magnify H,Curve H,Size H,Angle,Aspect}; Heart{Magnify H,Curve H,Size H,Angle,Aspect}; Bar{Magnify H,Curve H,Size H,Angle}; Cross{Magnify H,Curve H,Size H|Magnify V,Curve V,Size V}
+Lens Only; Position{H,V}
@4141.17 261,262
~Bends the picture into a circle.
+Mod V
*Radius
@4141.18 261,262
~Bends the picture like a panorama.
*Curve H,Curve V,Position H,Position V
@4141.19 261,262,263
~Turns the picture like a page.
=Split Mode: H&V; H; V
+Page Turn{Radius,Offset,Angle}
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
@4141.20 262,263
~Rolls the picture up.
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
@4141.21 262,263
~Puts the picture on a cylinder.
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
*Radius,Min R,Offset
@4141.22 262,263
~Puts the picture on a ball.
=Back Video: Self; Flat; Hue Rotation; 2nd Ch
@4141.25 262,263,264
~The picture explodes.
=Mode: Circle{Transition,Curve,Spiral}; Rectangle{Transition,Curve,Aspect,Angle}; Star{Transition,Curve,Aspect,Angle}; Heart{Transition,Curve,Aspect,Angle}; Ellipse{Transition,Curve,Aspect,Angle}
+Pixel{Density,Random}; Position{H,V}
@4141.26 264
~The picture turns away in a swirl.
*Transition,Center,Outer,Area
+Pixel{Density,Random}; Position{H,V}
@4141.27 264,265
~The picture melts away.
=Direction: Up; Down
+Transition{Transition,Curve,Random}; Border{Amp,Freq,Offset,Speed,Slant}; Lock; Form{Form}; Pixel{Density,Random}
@4141.28 264,265
~The picture leaves a trail behind.
+Transition{Transition,Expand,Trans Angle,Trail Angle}; Pixel{Density,Random}
@4142 281,282,283
~Moves each corner of the picture separately, for example to fit it on a screen in the shot.
+Corner Pinning; Corner Marker
=Corner Select: Top Left{Pos X,Pos Y}; Top Right{Pos X,Pos Y}; Bottom Left{Pos X,Pos Y}; Bottom Right{Pos X,Pos Y}; All{Pos X,Pos Y}
+Reset Corner!; Crop Link; Video Through{,,,Density}; Zoom Enable{,,,,Zoom}
@4151 264,265,266,267
~Light and shade on the picture.
+Lighting
=Light Pattern: Plane{Light,,,,Total Ambient}; Bar{Light,Ambient,,,Total Ambient}; Preset{Light,Ambient,Shade,,Total Ambient}
+Light Modify{X,Y,Angle,Width,Soft}; Light Color{%L}; Shade Modify{X,,,Width,Soft}; Shade Color{%L}
=Bar Light Mode: Normal; Specular; Mat{Intensity,Offset,Width,Soft}
+Diffuse Color{%L}
@4152 267,268,269,270,271
~Leaves a trail behind a moving picture.
+Trail{Decay,Interval,Live}; Trail Eraser
=Priority: Over; Under
=Trail Source: Freeze Video; Flat Color; Hue Rotate; Mix Color; Ext Video; Rainbow
=Trail Freeze Timing: Frame; Field
+Defocus{Defocus V,Defocus K}; DUST{Trail Dust,Dust Soft,Dust Size,Dust Aspect}
=Combine Process: Combine –> Trail; Trail –> Combine
@4153 268,269,270
~Old pictures fade away slowly.
+Motion Decay{Video Decay}
=Decay Mix Mode: Soft; Hard
+Decay Eraser
=Decay Freeze Timing: Frame; Field
+DUST
@4154 269,270
~Leaves a still picture behind at every keyframe.
+KF Strobe{Decay}
=Priority: Over; Under; Mix{Mix}
=KF Freeze Timing: Frame; Field
+KF Strobe Eraser; DUST; KF Strobe Disable
=Combine Process: Combine –> KF STRB; KF STRB –> Combine
@4155 271
~The trail is blown to one side.
+Wind{Decay,Shift H,Shift V}; Wind Eraser
=Wind Source: Freeze Video; Flat Color; Hue Rotate; Mix Color; Ext Video; Rainbow
+Modulation{Amp H,Freq H,Amp V,Freq V}
@4156 272,273,274,275,276,277,278
~Lights the picture with up to three lamps. For the MVE-9000, with a separate licence.
+Spot Lighting{Total Ambient}
=Surface Select: Flat; Texture{X,Y,Size X,Size Y,Amp}; Non Linear{,,,,Amp}
=Surface Axis: Move; Fix
+Texture Ptn Select>4156.1; Test Sphere{,,,,Amp}; Copy/Swap>4156.2
@4156.1 275
~Chooses the surface that the light falls on.
=Texture Pattern: User; Factory
+Set!
@4156.2 277,278,279
~Copies the settings of one lamp to another.
+Copy!; Swap!; Undo!
@4156.3 275,276,277,278
~The settings of the first lamp.
+Light 1{Total Ambient,Intensity,Soft}
=Spot Mode: Parallel{Longitude,Latitude}; Point{X,Y,Z}; Line; Whole
=Axis Select: Source; Target
+Test Sphere
=Area Select: FRGD; BKGD; Both
+Surface Flat; Shape{Shape Ptn,Size,Deform,Soft,Angle}; Shape Speed{,,,,Speed}; Ring{Offset,Radius,Angle}; Ring Speed; Light Invert
@4156.4 276,277,278
~The colour of the lamp.
=Fill Blending Mode: Mix; Multiply
=Fill Source: Flat Color{%L,Brilliancy}; Hue Rotation
@4161 243,278,279
~The picture behind the effect.
+Bkgd
=Bkgd Fill: Mix Color; Ext Video; Flat Color{%L}
@4162 156,233,234,243,279,280,281
~How the picture and its key go into the effect.
+Wrap Around; Separate Side
=Shaped Video: Front Input; Back Input; Output
=Front: H Invert; V Invert
=Back: H Invert; V Invert
+Key Density{Key Density}
=Front Key: Ext Key{Clip,Gain}; Int Key; Lum Key{Clip,Gain}
=Back Key: Ext Key{Clip,Gain}; Int Key; Lum Key{Clip,Gain}
@4163 280,281,282
~How the effect handles the lines of the picture.
=Video Field/Frame Mode: Adaptive Y/C{Mode}; Adaptive Y{Mode}; Field; Frame
=Key Field/Frame Mode: Adaptive{Mode}; Field; Frame
=Interpolation Mode: Multi; Linear
=Filter Mode: Mode1; Mode2; Mode3
+Anti Moire Filter
@4164 232,233,234,241,243
~Lines and names on the monitor that help you while you make an effect.
+Graphic; Axis; Axis Name; Ch ID; Wire Frame; Grid; Flex Shadow Axis; Scale{Scale}; Auto Erase{Recover Time}; Monitor Out
@4171 249,250
~Makes the picture look like a drawing.
+Sketch
=Sketch Mode: Sketch{Mix,Clip,Gain,C Gain}; Edge Color{Mix,Clip}; Draw{Mix,Clip,Gain}; Relief{Mix,Offset,Gain,Angle}; Sharp{H,V,All,,Coring}
+Edge Matte{%L}; Matte{%L}
=Chroma Type: Matte; Video
+Nega; Mask>4127
@4172 250
~Gives the picture a metal look.
+Metal{Mix Ratio,Y Clip,Y Gain,Y Offset}
=Metal Mode: Gold; Silver; Rainbow; Variable
+Mask>4127
@4173 250,251
~Makes the picture darker or fades it to a colour as it goes further away.
+Dim{Start,Gain}; Flat Color{%L}; Fade{Start,Gain}
@4174 251
~Makes the edges glow.
+Glow{Clip,Gain,Soft}; Matte{%L}; Glow Invert; Mask>4127
@4211 158,283,284,285,286
~Which of the channels Ch1 and Ch2 lies in front. For the MKS-6570.
=Priority1: Ch1; Ch2
=Priority2: Ch1; Ch2
+Mix{Mix1}; Auto
@4213 287,288
~The shadow that one channel throws on the other.
+Ch1 Shadow{Position H,Position V,Density}
=Ch1 Shadow Source: Video; Flat Color{%L}
@4221 284,285,286,287
~Which of the channels Ch5 to Ch8 lies in front. For the MVE-8000A and MVE-9000.
=Priority1: Ch5; Ch6; Ch7; Ch8
=Priority2: Ch5; Ch6; Ch7; Ch8
=Priority3: Ch5; Ch6; Ch7; Ch8
+Mix{Mix1,Mix2,Mix3}; Auto; Depth{Soft1,Soft2,Soft3}; Combiner2 Mix; Combiner1 Depth; Combiner2 Depth
@4222 287,288
~Puts pictures on the sides of a brick.
+Brick{Height,Front Overlap,Side H Overlap,Side V Overlap}
=Side V: Crop{H,V,Rotation}; Compress{Top,Left,Right,Bottom,Rotation}
=Side H: Crop{H,V,Rotation}; Compress{Top,Left,Right,Bottom,Rotation}
=Side H Front: Invert H; Invert V
=Side H Back: Invert H; Invert V
=Side V Front: Invert H; Invert V
=Side V Back: Invert H; Invert V
@4223 287,288
~The shadow that one channel throws on the others.
+Ch 5 Shadow; Ch 7 Shadow; Ch 5 + Ch 6 Shadow
@4227 285,286
~Which channels work together.
=Combine Gp Select: Ch5+Ch6; Ch6+Ch7; Ch7+Ch8
@6114 156,157,158,324,325
~How your own effect is used for a transition.
=Transition Mode: Single; Flip Tumble; Dual; P In P; Compress; Frame I/O; Frame I/O H; Frame I/O V
@7313.3 403,404
~The shape of the picture for each digital effects channel.
=DME Aspect: 16:9; 4:3
+Aspect Execute!
@7316.6 205,407,408
~Shows which software has a licence.
+License Management>7316.7
@7316.7 407,408
~Turns on extra software with the key that you got from Sony.
+Activate License^k; OK!
@7316.9 408,409,410
~Loads your own pictures as a surface pattern for the spot light of the DME.
=Texture Pattern: Select!; Delete!
+Make Package!
@7331.1 205,443,444
~Chooses which signal comes out of each output of a bank, when the bank gives several programs.
@7331.2 205,207,444
~Chooses which parts of the picture go to the program output.
@7331.3 205,444,445
~Chooses what the key preview shows.
=Mode: Video; Key
=Bkgd: Clean
=Key: Link; On; Off
@7331.4 444,445
~Puts colour backgrounds, AUX buses and frame memories in a user region.
+No Assign; Execute!
@7331.6 444,445
~Which digital effects channels a bank may use.
=DME Channel: Ch1; Ch2
@7333.6 453,454
~The settings of the format converter outputs. They are the same as for the inputs.
+Copy>3121
@7333.12 454,455
~Joins two AUX buses, so that you can mix between them.
+Set!; Execute!
@7337 461,462,463,464
~Settings for the devices on the processor's sockets.
+GPI Output>7337.4; AUX Control>7337.5; Editor I/F>7337.8
@7337.7 116,324,463,464
~Which signals go to the digital effects unit and come back.
=Select: Aux Bus; Re-Entry
+Set!
@7341 466,467
~Settings for the signals that go into the digital effects units.
=Aspect: 16:9; 4:3
+Initial Crop{Top,Left,Right,Bottom}; Unity!; TBC Center>7341.1; Matte Illeg Col Limit; System Phase{DME1 Phase,DME2 Phase}
@7341.1 466,467
~Sets the middle of the range in which the unit corrects the timing of a signal.
=Video/Key: 0H; 0.5H; 1H
=External Video: 0H; 0.5H; 1H
@7343 466,467,468
~Limits the brightness and colour of the second digital effects unit.
+Clip Adjust{White Clip,Dark Clip,Chroma Clip}; Default!
@7343.1 467,468
~Which signal comes out of each monitor socket.
+Set!
@7344 468,469
~How an editing controller talks to the digital effects unit.
@7344.1 468,469
~What a pulse on the GPI input does.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
=Target: Ch1; Ch2; Proc
+Action Set!; H/L Set>7344.2
@7344.2 468,469
~The setting for a high and for a low level.
+H Set!; L Set!
@7344.4 468,469
~What a pulse on the GPI input does.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
+Action Set!; H/L Set>7344.5
@7344.5 468,469
~The setting for a high and for a low level.
+H Set!; L Set!
@7344.6 468,469
~What sends a pulse from the GPI output.
=Trigger Type: Status; No Operation
+Action Set!
@7351 470,471
~Which GPI number belongs to which input of the device control unit (DCU).
=DCU Select: DCU1; DCU2
=Parallel Input Assign: GPI Input{From No,To No}; No Assign
+GPI Input Set!
@7352 470,471,472
~What a pulse on an input of the device control unit does.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Level; No Operation
+Action Set!; H/L Set>7352.1
@7352.1 471,472
~The setting for a high and for a low level.
+H Set!; L Set!
@7353 471,472,473,474
~Which GPI number belongs to which output of the device control unit.
=DCU Select: DCU1; DCU2
=Parallel Output Assign: GPI Output{From Slot,From Port,To Slot,To Port}; No Assign
+GPI Output Set!
@7354 474
~What sends a pulse from the device control unit.
=Trigger Type: Rising Edge; Falling Edge; Any Edge; Status; No Operation
+Action Set!; Test Fire!
*,,Pulse Width,Timing
@7355 475,476,477,478
~Which kind of device is on each 9-pin socket of the device control unit.
=DCU Select: DCU1; DCU2
+Device Type Set!; Clear!; Port Setting
=Name: Set^k; Clear!
@7355.1 475,476
~Names and delays for devices on the P-Bus.
=Name: Set^k; Clear!
+Delay Set!
*,,Delay
@7355.2 476
~Settings for a tape recorder.
=TC Source: LTC; LTC:VITC; VITC; CTL
+Set^n
@7355.4 476,477,478
~Settings of a disk recorder with the VDCP protocol.
=DDR Type: Player; Recorder
=Name Mode: Fixed 8 Character; Variable Length
=TC Sense: Zero based; SOM based
=Frame Control Mode: Drop Frame; Non Drop Frame
+Set!; Loop; Recue
*,Setting
@7355.5 477,478
~Delays of an Extended VTR.
+Set!
*,Setting
@7355.6 476,477,478
~Settings of a disk recorder with the Simple VDCP protocol.
+Set!
*,Setting
@7361.1 470,479,480
~Puts up to 12 external boxes in the router's numbering.
=Matrix Size: No Assign; 4 × 1; 8 × 1; 16 × 1; 32 × 1
*Source,Destination,Level
@7366.1 483,484
~Chooses what turns an output of the device control unit on.
=Source/Destination: Src; Dest
*Address,Level
@4100 231
~The size, position and rotation of the picture in the effects channel, in numbers.
@5311.1 293,294
~What the device does when you press REWIND on the panel.
@54x2 367,369,371,372
~Protects registers against changes. From here you can also open the macro for editing.
@711x 385,386,387
~Saves this kind of settings to a disk, loads them, or copies the files.
@6311 344,345
~Saves a master snapshot: the snapshots of several regions together.
@7316.1 406
~Shows which software is on the chosen device.
@7321.19 419,427
~Chooses what the 41 buttons on the menu panel do.
+Set!; Clear!; Default!
@7321.27 420
~Blocks the choice of an effects channel in the device control part.
+Inhibit
@7326.3 157,158,436
~How the Flexi Pad and the snapshot pages show their buttons.
=Wipe/DME Display: Pattern; Register Name
=Snapshot/Effect Display: Register No; Register Name
@7326.11 437
~What the ALL button for the next transition chooses.
@1113 112,113
=Mask Type: Key Mask; Bkgd Mask
=Mask Source: Box{Top,Left,Right,Bottom,Soft}; Pattern{Size,Soft,,,Pattern}
+Position{Position H,Position V}; Multi{H Multi,V Multi,Invert Type}; Aspect{Aspect}; Mask Invert
=Rotation: Angle{Angle}; Speed{Speed}
@1114 113
~The second mask of the key. You can use it on its own or together with the main mask.
=Mask Type: Key Mask; Bkgd Mask
=Mask Source: Wipe; Utility 1 Bus
@1115.4 126,127,128
~Extra effects for a key with resizer. The four marked "dual" in the manual (mask, drop shadow, wide key border and what belongs to them) use two resizers.
+Resizer; Dual Rszr Effect; Wide Key Border{H,V,All,Soft,Density}; Outline; Border Color{Luminance,Saturation,Hue}; Drop Shadow{H,V,Size,Soft,Density}; Edge Enhance; Mosaic{Size,Aspect}; Relief{,,Gain,Angle}; Defocus; Clean Defocus; Mask
=Mosaic/Defocus Mode: Video/Key; Video
@1115.5 128
=Mask Source: Box{H,V,Size,Soft,Aspect}; Circle{H,V,Size,Soft,Aspect}
+Mask Invert
=Rotation: Angle{Angle}; Speed{Speed}
@1115.6 128,129
~Turns the key in one direction, X or Y. You cannot turn it in both at the same time.
=Rotation: X{Rotation X,,,Perspective}; Y{,Rotation Y,,Perspective}
@1117 117
~Changes the picture that fills the key.
+Video Process{Video Gain,Y Gain,C Gain,Hue Delay,Black Level}; Unity!
@1152 133,134
~Mixes the main pattern with the sub pattern.
=Pattern Mix: Mix{Mix Ratio}; +Nam{Mix Ratio}; −Nam{Mix Ratio}; Morphing{,Start,End}
=Main/Sub Link: Full; Semi
+Dust Mix{Mix Ratio,H Size,V Size,Flash Rate}
@1153 133
~Press the second pattern, for a mix of two patterns. Not every pattern can be chosen: that depends on the main pattern.
@1156 134
~The same settings as in Main Modify, for the sub pattern.
@1163 148,149
~Press the pattern that you want for a DME wipe with three channels.
@1172 192
=Bkgd-A: Video Process{Video Gain,Y Gain,C Gain,Hue Delay,Black Level}; Unity!
@1175 207
~In Multi Program 2 mode, chooses which keys go with which output.
@2312 189
~Colour correction of the signal on an AUX bus.
=Video Process: Video Process{Video Gain,Y Gain,C Gain,Hue Delay}
=Primary CCR: Primary CCR; Unity!
=RGB Clip: RGB Clip
@2411 194,195
~Turns the colour corrector on, and changes the signal at its input.
=CCR: CCR; Unity!
=Input Process: Input Process{Video Gain,Y Gain,C Gain,Hue Delay,Black Level}; Unity!
@2412 195,196
=Primary CCR: Primary CCR; Unity!
=Primary CCR Adjust: Black{Red,Green,Blue,All}; White{Red,Green,Blue,All}; Gamma{Red,Green,Blue,All}; Knee{Red,Green,Blue,All}
=Primary/Secondary Mask: Mask1; Mask2
+Mask
@2412.1 196
=Mask Source: Box{Top,Left,Right,Bottom,Soft}; Pattern{Size,Soft,,,Pattern}
+Position{Position H,Position V}; Multi{H Multi,V Multi,Invert Type}; Aspect{Aspect}
=Rotation: Angle{Angle}; Speed{Speed}
@2412.2 196
~Press the pattern that you want for the mask.
*Size,Soft
@2413 196,197
~Changes one group of colours and leaves the others alone.
=Secondary CCR: Secondary CCR; Unity!
=Secondary CCR Adjust: Red{Luminance,Saturation,Hue Delay}; Green{Luminance,Saturation,Hue Delay}; Blue{Luminance,Saturation,Hue Delay}
+Mask
@2415 197,198
~Splits the picture into dark, middle and bright parts and changes each part.
=Luminance Process: Luminance Process; Unity!
=Mode: Tint; Color Modify; Y Modify{White,Black,Y Lift,Y Dark}
=Bound: Level{Over B Level,Mid B Level,Dark Mid Level}; Soft{Over B Soft,Mid B Soft}
@2416 198,199
~Changes one chosen colour to another colour.
=Spot CCR: Spot CCR; Unity!
=Auto: Sample Mark{Position H,Position V,Size}; Auto Start!
=Output Process: Video Process{Video Gain,Y Gain,C Gain,Hue Delay,Black Level}; Unity!
+Mask
@2417 200
=YUV Clip: YUV Clip; Unity!
=YUV Clip Adjust: Luminance{White Clip,Dark Clip}; Chroma{U Posi Clip,U Nega Clip,V Posi Clip,V Nega Clip}
=RGB Clip: RGB Clip; Unity!
=RGB Clip Adjust: Dark{Red,Green,Blue,All}; White{Red,Green,Blue,All}
@2451 194
~Copies the settings of one colour corrector to the other. The list on the left is the source, the list on the right is where the copy goes.
+Copy!; Swap!; Undo!
@4212 287
~Makes a brick from three channels: a front, a top side and a side.
+Brick{Height,Front Overlap,Side H Overlap,Side V Overlap}
=Side H: Crop; Compress
=Side V: Crop; Compress
=Side H Front: Invert H; Invert V
=Side H Back: Invert H; Invert V
=Side V Front: Invert H; Invert V
=Side V Back: Invert H; Invert V
@7171 393
~Changes the folder on the disk.
@7172 394
~Copies the set-up of one unit to another unit.
@7173 394
~Copies the set-up of one group of units to another group.
@7312 398
=Operation Mode: Single Proc; Dual Simul
=Setup Target: System1; System2
+Tally Master
@7312.1 398
=S-Bus Remote Sw’er Status: Mode1; Mode2
=1st Switcher: SWR1; SWR2
@7312.2 398,399
=DME: DME1; DME2; DME3; DME4
+FM Data Port Enbl
@7313.5 400
~Lets an AUX output carry a 59.94 (2x) signal.
=AUX Signal Format: 59.94Hz; 59.94Hz(2x)
+Clear!; Execute!
@7316.11 214
~For the MVS-7000X only. Splits one mix/effects board into up to four banks.
=M/E Split (1st Board): 1ME; 2ME; 3ME; 4ME; Disable
=M/E Split (2nd Board): 1ME; 2ME; 3ME; 4ME; Disable
=M/E Split (3rd Board): 1ME; 2ME; 3ME; 4ME; Disable
+Clear!; Execute!
@7331.5 213,445
~Chooses which bank number belongs to which physical bank.
@7321.8 416,417,418,419
~Links between banks, and the page for what each module of the control panel does.
+Key Trans Link; External Bus Link; Menu Panel
@7321.9 206,418
~Chooses what the buttons in the transition settings part of the transition block do.
@7321.34 206,418
~Chooses what the buttons in the independent key part of the transition block do.
@7321.10 418
~Chooses what the buttons beside the Flexi Pad do.
+Set!; Clear!; Default!
@7321.36 419
~Chooses what the buttons on the utility/shotbox block do.
@7321.11 205,206,207
~For Multi Program 2 mode: chooses which panel row works for the main picture and which for the sub picture.
=Main/Sub Assign: Main; Sub; Main&Sub
+Dual M/E Assign; Util 2 Inhibit
@7321.26 420
~Opens the pages that block operations.
@7322.13 422
~Chooses how the SHIFT and SHIFT ALL buttons work.
@7323 424,425
~Sets what the rows of the AUX bus control block do.
@7323.2 425
~Sets which source is on which button in router mode.
=Dest Shift Mode: Hold; Lock
@7324.1 429,430,431
~Gives a function to a button of the utility/shotbox block.
=Action: Macro Recall; Shotbox Recall; Menu Shortcut; Clear
+Action Set!; Name^k
@7324.3 432
~Chooses which transition time each button shows in transition rate mode.
+Set!
@7326.12 438,439,440
=Macro 2nd Recall Mode: Continue; Cancel
=Key Row Mode: Key Bus; Key Deleg/AUX
=A/B Bus Button Color: Source Color
+Xpt Indicator
@7326.14 439
~Chooses what the 15 buttons of the cross-point pad do. There are 14 pages for each bank.
*Page
@7326.15 440
~Chooses what the displays show in each of the six display modes.
=Upper Area: Name
+Split
@7332.4 212
~For 4K systems.
=Active Area Size: 3840×2160; 4096×2160
@7332.5 447
~Colour correction at an input.
@7333.13 212
~For 4K systems.
=Active Area Size: 3840×2160; 4096×2160
@7336 459,460
~Makes one bus follow another, or lets a bus send a GPI pulse.
+Internal Bus Link; GPI Link; M/E Link; Key Trans Link
@7337.6 464
=DME1 Type: Dedicated; SDI
=DME2 Type: Dedicated; SDI
=DME Assignment for Proc Key: Single DME unit; Dual DME units
@7344.3 469
=Trigger Type: Status; No Operation
+Action Set!
@7355.7 477,478
=TC Sense: Zero based; SOM based
*,Setting
@6117 208,316
~Chooses the regions that a snapshot or key frame works on.
@7321.18 207,420
~Blocks the utility 2 bus or a key on the control panel, for one bank.
=M/E Operation Inhibit: Util2 Bus; Key1; Key2; Key3; Key4; Key5; Key6; Key7; Key8
@7323.4 425
~Links the level buttons to router levels. One button can have more than one level.
@7325.4 434
~Chooses which device channel (DEV CH1 to DEV CH12) uses which serial port.
+Same File List Set
@7332.1 446,447
~Changes the signal of an input before you use it.
=Video Process: Video Process{Video Gain,Y Gain,C Gain,Hue Delay,Black Level}
@7337.1 461
=Remote1: Editor A; Editor B; AUX
@4156.5 275
~The same settings as for the first light, for light 2.
@4217 285
~Chooses which combiners share their settings.
@5412 372
~Protects a register from changes.
@1155.1 138
~How the copies of the pattern lie.
+H Invert; V Invert; Non-Mask; Position{Position H,Position V}
@1176.1 175
~Press the clip that you want for the clip transition.
@6113.2 327,328
~The same kind of list as on the page Path > M/E-1, but for this region.`;
/* ---------- the text of C0 as objects ---------- */
/* '@' page and pages of the manual, '~' what it is for, '=' group (choose one), '+' buttons without a group, '*' settings of the page.
   Button: ! does it at once, ^k opens the keyboard, ^n the number keys, >page opens a page, {a,b|c} its settings, place by place. */
const L3='Luminance,Saturation,Hue',M0=['+Color1{%L}; Color2{%L}; Position{Position H,Position V}; Multi{H Multi,V Multi,Invert Type}; Aspect{Aspect}','=Rotation: Angle{Angle}; Speed{Speed}'];
const prs=s=>s.split('|').map(x=>x.split(',')),CT={};
{let c;for(const l0 of C0.trim().split('\n'))for(let l of l0=='%M'?M0:[l0]){l=l.replace(/%L/g,L3);const h=l[0],r=l.slice(1);
 if(h=='@'){const[a,p]=r.split(' ');c=CT[a]={p:p.split(',').map(Number),w:'',g:[],par:null}}else if(h=='~')c.w=r;else if(h=='*')c.par=prs(r);else{let g='',b=r;if(h=='='){const i=r.indexOf(': ');g=r.slice(0,i);b=r.slice(i+2)}
 c.g.push({n:g,r:h=='=',b:b.split('; ').map(x=>{const m=x.match(/^(.*?)(!|\^[kn]|>[\d.]+)?(?:\{(.*)\})?$/);return{n:m[1],k:m[2]=='!'?'x':m[2]=='^k'?'k':m[2]=='^n'?'n':m[2]?'m':'t',to:m[2]?.[0]=='>'?m[2].slice(1):0,pr:m[3]?prs(m[3]):null}})})}}}
/* keys 2 to 8 have the same pages as key 1, with other numbers (p. 496, 499) */
const VAR=(b,k,n,pre)=>{for(const id of Object.keys(PG))if(id.startsWith(b)){const g=PG[id],q=x=>typeof x=='string'&&x.startsWith(b)?pre+x.slice(3):x;PG[q(id)]=[g[0],g[1],g[2],[n,...g[3].slice(1)],g[4].map(q),g[5],q(g[6])]}};
for(const k of[2,3,4,5,6,7,8]){VAR('111',k,'Key'+k,k<5?'11'+k:'15'+(k-4));VAR('141',k,'DSK'+k,k<5?'14'+k:'18'+(k-4))}
for(const t of[0,1]){const f=TOPS[t][1][0][3],P=t?['14','18']:['11','15'],nm=t?'DSK':'Key';for(const k of[2,3,4])TOPS[t][1][k-1][3]=f.map(h=>[h[0],h[1],P[0]+k+h[2][3]]);TOPS[t][4]=[5,6,7,8].map(k=>[k-4,nm+k,0,f.map(h=>[h[0],h[1],P[1]+(k-4)+h[2][3]])])}
/* pages of the Home > Favorites group. They are not in the Menu Tree, but on p. 62, 64 and 377 */
const FAV=TOPS.length;TOPS.push(['Home',[],[],0]);for(const[i,n,k,p]of [['0021','Shortcut',['0022','0023'],378],['0022','Group Edit',[],64],['0023','Button Edit',['0023.1'],64],['0023.1','MenuMacro Set',[],377]])PG[i]=[n,0,FAV,['Favorites',...(i=='0023.1'?['Button Edit']:[]),n],k,p,i=='0023.1'?'0023':0];
/* where the text for a page is */
const cid=i=>{i=i.replace(/^1[58][1-4](?=\d)/,'111').replace(/^14/,'11').replace(/^11[234](?=\d)/,'111').replace(/^2220/,'2210').replace(/^242/,'241').replace(/^2412\.3/,'2412.1').replace(/^2412\.4/,'2412.2').replace(/^7344\.(7|10)$/,'7344.1').replace(/^7344\.(8|11)$/,'7344.2').replace(/^7344\.(9|12)$/,'7344.3').replace(/^1156\.1/,'1155.1');if(CT[i])return i;if(/^6113\./.test(i))return'6113.2';let m=i.match(/^(62[1-6]|63[1-5])([2-7])$/);if(m)return m[2]=='3'&&(m[1]=='621'||m[1][1]=='3')?'62x3':'62x'+m[2];if(/^71[1-5]\d\.1$/.test(i))return'711x.1';if(/^62[3-5]1$/.test(i))return'6221';if(/^5(321|332|441)\.1$/.test(i))return'5311.1';if(/^54[13]2$/.test(i))return'54x2';if((m=i.match(/^(?:54[13]|641)([2-7])$/)))return'62x'+m[1];if(/^71(12|13|14|15|16|17|21|22|23|24|25|32|33|34|41|42|43|44)$/.test(i))return'711x';if((m=i.match(/^4156\.([5-8])$/)))return'4156.'+(m[1]%2?3:4);return i};
const con=i=>CT[cid(i)]||null,full=i=>TOPS[PG[i][2]][0]+' > '+PG[i][3].join(' > ');
/* pages where the part for M/E-5 is off on the MVS-8000X (p. 519-521) */
const DIS=Object.fromEntries(M5.map(i=>[i,'On the MVS-8000X the parts for M/E-5 on this page do nothing (p. 519).']));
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
/* pages with a picture in the manual, and the page of the picture */
const PICP={'0021':378,'1111':56,'1115.4':126,'1157':143,'1176':175,'1177':346,'2511':161,'2521':171,'2522':171,'2523':173,'3311':190,'4100':231,'5111':190,'5431':377,'6111':312,'6113.1':327,'6117':316,'7111':380,'7131':385,'7131.1':385,'7142.2':368,'7142.3':370,'7144.2':378,'7211':487,'7313':402,'7313.4':402,'7313.5':400,'7316.6':408,'7316.9':409,'7316.11':214,'7321':414,'7321.7':417,'7332.2':448,'7332.4':212,'7335.2':457,'7411':554,'7412':555,'7431':488,'0023.1':377};
const pic=i=>{const c=cid(i);return PICP[c]?c:0};
