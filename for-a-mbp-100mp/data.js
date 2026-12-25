// MBP-100MP: texts and values from the operation manual, pages 8 to 25.
const DIS=['Disabled','360 KB 5¼"','1.2 MB 5¼"','720 KB 3½"','1.44 MB 3½"','2.88 MB 3½"'],HD='HDD:3M-MTRON MSD-SATA3025';
const D={xp:1,name:'MBP-100MP',ip:'192.168.1.50',wait:10,fkey:'F1',batt:'Turn on after a flat battery',off:6,pdf:'https://www.for-a.com/download_file.php?id=26314&product_id=27914',
 p:{ewf:10,dmg:11,pw:2,ip2:15},ewf:['RAM','DISABLED'],postNote:'The manual shows this screen after the battery has gone flat. Press F1.',
 systabs:['General','Computer Name','Hardware','Advanced','Remote'],lantabs:['General','Authentication','Advanced'],nic:'Intel(R) 82566DM-2 Gigabit Network',tcp:'Internet Protocol (TCP/IP)',
 items:[['File and Printer Sharing for Microsoft Networks',1],['Microsoft TCP/IP version 6',1],['Internet Protocol (TCP/IP)',1,1]],
 post:`<pre>Initializing USB Controllers .. Done.
983MB OK
USB Device(s): 1 Keyboard, 1 Mouse
Auto-Detecting Pri Master..IDE Hard Disk
Auto-Detecting Sec Master..IDE Hard Disk
Auto-Detecting 3rd Master..IDE Hard Disk
Pri Master : MTRON MSD-SATA3525  0.20R1H1
             Ultra DMA Mode-5, S.M.A.R.T. Capable and Status OK
Sec Master : MTRON MSD-SATA3525  0.20R1H1
             Ultra DMA Mode-5, S.M.A.R.T. Capable and Status OK
3rd Master : MTRON MSD-SATA3525  0.20R1H1
             Ultra DMA Mode-5, S.M.A.R.T. Capable and Status OK
Auto-detecting USB Mass Storage Devices ..
00 USB mass storage devices found and configured.

CMOS Settings Wrong
CMOS Date/Time Not Set
<mark>Press F1 to Run SETUP</mark>
Press F2 to load default values and continue</pre>`,
 bios:{title:'BIOS SETUP UTILITY',foot:'v02.61 (C)Copyright 1985-2006, American Megatrends, Inc.',d:[12,18,2009],t:[11,50,18],
  v:{fa:'Disabled',fb:'Disabled',f1:'Disabled',b1:'1st FLOPPY DRIVE',b2:HD,ac:'Power On',qb:'Enabled',ql:'Disabled',ao:'Force BIOS',nl:'On',ps:'Auto',de:'Enabled',i19:'Disabled',us:'12 USB Ports',up:'6X6 USB Ports',lb:'Disabled',wk:'Disabled',hd:'Enabled',sm:'Enabled',sl:'4 to 5 seconds',pe:'Auto'},
  tabs:[{n:'Main',id:'main',t:'System Overview',rows:[['h','AMIBIOS'],['i','Version',':08.00.15'],['i','Build Date',':05/14/09'],['i','ID',':1AAAA000'],['-'],['h','Processor'],['i','Intel(R) Core(TM)2 Duo CPU','E4300 @ 1.80GHz'],['i','Speed',':1800MHz'],['i','Count',':1'],['-'],['h','System Memory'],['i','Size',':983MB'],['-'],['t','System Time','Use [ENTER], [TAB] or [SHIFT-TAB] to select a field. Use [+] or [-] to configure system Time.'],['d','System Date','']]},
   {n:'Advanced',id:'advanced',t:'Advanced Settings',rows:[['h','WARNING: Setting wrong values in below sections may cause system to malfunction.'],['-'],['x','CPU Configuration','Configure CPU.'],['x','IDE Configuration'],['s','Floppy Configuration','floppy'],...['SuperIO','Hardware Health','ACPI','AHCI','APM','Event Log','Intel AMT','MPS','PCI Express','Smbios','Remote Access','USB'].map(x=>['x',x+' Configuration'])]},
   {n:'PCIPnP',id:'pnp'},{n:'Boot',id:'boot',t:'Boot Settings',rows:[['s','Boot Settings Configuration','bset','Configure Settings during System Boot.'],['s','Boot Device Priority','bdev','Specifies the Boot Device Priority sequence.'],['x','Hard Disk Drives'],['x','USB Drives']]},{n:'Security',id:'sec'},
   {n:'Chipset',id:'chipset',t:'Advanced Chipset Settings',rows:[['h','WARNING: Setting wrong values in below sections may cause system to malfunction.'],['-'],['x','North Bridge Configuration','Configure North Bridge features.'],['s','South Bridge Configuration','south'],['x','ME Subsystem Configuration']]},{n:'Exit',id:'exit'}],
  subs:{floppy:{t:'Floppy Configuration',rows:[['v','Floppy A','fa',DIS,'Select the type of floppy drive connected to the system.'],['v','Floppy B','fb',DIS,'Select the type of floppy drive connected to the system.']]},
   bset:{t:'Boot Settings Configuration',first:5,rows:[['v','Quick Boot','qb'],['v','Quiet Boot','ql'],['v','AddOn ROM Display Mode','ao'],['v','Bootup Num-Lock','nl'],['v','PS/2 Mouse Support','ps'],['v','Wait For ‘F1’ If Error','f1',['Disabled','Enabled'],'Wait for F1 key to be pressed if error occurs.'],['v','Hit ‘DEL’ Message Display','de'],['v','Interrupt 19 Capture','i19']]},
   bdev:{t:'Boot Device Priority',rows:[['v','1st Boot Device','b1',['1st FLOPPY DRIVE',HD,'Disabled'],'Specifies the boot sequence from the available devices. A device enclosed in parenthesis has been disabled in the corresponding type menu.'],['v','2nd Boot Device','b2']]},
   south:{t:'South Bridge Chipset Configuration',first:7,rows:[['v','USB Functions','us'],['v','USB Port Configure','up'],['i','USB 2.0 Controller','[Enabled]'],['i','GbE Controller','[Enabled]'],['v','  GbE LAN Boot','lb'],['v','  GbE Wake Up From S5','wk'],['v','HDA Controller','hd'],['v','SMBUS Controller','sm'],['-'],['v','SLP_S4# Min. Assertion Width','sl'],['v','Restore on AC Power Loss','ac',['Power Off','Power On'],'Options: Power Off, Power On'],['-'],['h','PCIE Ports Configuration'],...[0,1,2,3,4].map(n=>['i','  PCIE Port '+n,'[Auto]'])]}},
  need:[['b3',b=>b.v.fa=='Disabled'&&b.v.fb=='Disabled'],['b4',b=>b.v.f1=='Disabled'],['b5',b=>b.v.b1==HD],['b6',b=>b.v.ac=='Power On']]},
 steps:[['Genlock',8,[['g1','Open MCServer on the desktop'],['g2','Choose Mode, VIDEO CONFIG...'],['g3','Choose the TV Format and Genlock Format'],['g4','Move H Phase or V Phase'],['g5','Click OK']],'vc'],
  ['Turn write protection off',10,[['e2','Open D:\\forawork and start ewf_disable.bat'],['e3','Press any key'],['e4','Check Boot Command and press any key. Windows restarts']],'ewf'],
  ['Change the computer name',12,[['n1','My Computer, Properties'],['n2','Click Change...'],['n3','Type a new name and click OK'],['n4','Click OK in the message'],['n5','Click OK in System Properties'],['n6','Click Yes to restart']],'name'],
  ['Change the IP address',14,[['i1','My Network Places, Properties'],['i2','LAN1, Properties'],['i3','Open Internet Protocol (TCP/IP)'],['i4','Enter the addresses and click OK'],['i5','Click OK in LAN1 Properties']],'nc'],
  ['Turn write protection on',15,[['f1','Open D:\\forawork and start ewf_enable.bat'],['f2','Press any key'],['f3','Check Boot Command and press any key. Windows restarts']],'ewf'],
  ['BIOS after a flat battery',19,[['b0','Press F1 at the start screen'],['b1','Main: set System Time'],['b2','Main: set System Date'],['b3','Advanced, Floppy Configuration: A and B are Disabled'],['b4','Boot, Boot Settings Configuration: Wait For ‘F1’ If Error is Disabled'],['b5','Boot, Boot Device Priority: 1st Boot Device is the HDD'],['b6','Chipset, South Bridge Configuration: Restore on AC Power Loss is Power On'],['b9','Press F10 and choose Yes']],'bios']]};
