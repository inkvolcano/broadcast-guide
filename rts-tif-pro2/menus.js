/* Menus of the TIF-PRO2, from Figures 9.10 to 9.22 of the manual (p. 32 to 38). PDF page = printed page.
   Two spaces per level. "= a|b" are the choices in the figure, "~" a range, "!" a screen of which the figure gives only the name, "> CHANGE" the soft key that opens the next screen. */
const TP_TXT=`SYSTEM SETTINGS
  AUDIO
    AUDIO INPUT = ANALOGUE|DIGITAL
    AUDIO OUTPUT = ANALOGUE|DIGITAL
    NOMINAL LEVEL IN AUDIO 1 ~ -3 ... 9 dBu
    NOMINAL LEVEL IN AUDIO 2 ~ -3 ... 9 dBu
    NOMINAL LEVEL OUT AUDIO 1 ~ -3 ... 9 dBu
    NOMINAL LEVEL OUT AUDIO 2 ~ -3 ... 9 dBu
    AUDIO HEADROOM ~ 0 ... 15 dBr
  LAN SETTINGS
    DHCP = ENABLE
    IP ADDRESS !
    SUBNET MASK !
    DEFAULT GATEWAY !
    DNS SERVER !
    LINK TYPE LAN = AUTO|TYPE 1|TYPE 2
    CTRL UDP PORTS
      PC1 ~ 0 ... 65535
      PC2 ~ 0 ... 65535
      PC3 ~ 0 ... 65535
      PC4 ~ 0 ... 65535
      PC5 ~ 0 ... 65535
      PC6 ~ 0 ... 65535
      PC7 ~ 0 ... 65535
      PC8 ~ 0 ... 65535
    CTRL IP ADDR. RESTRICTION = ACTIVE
  VLAN
    ENABLE = ENABLE
    CTRL AND STREAMING
      TPID = NONE|802.1QTAG
      PRIORITY = 0 (DEFAULT, BEST EFFORT)|1 (BACKGROUND)|2 (SPARE)|3 (EXCELLENT EFFORT)|4 (CONTROLLED LOAD)|5 (VIDEO)|6 (VOICE)|7 (NETWORK CONTROL)
      VID ~ 0 ... 4094
    VOIP
      TPID = NONE|802.1QTAG
      PRIORITY = 0 (DEFAULT, BEST EFFORT)|1 (BACKGROUND)|2 (SPARE)|3 (EXCELLENT EFFORT)|4 (CONTROLLED LOAD)|5 (VIDEO)|6 (VOICE)|7 (NETWORK CONTROL)
      VID ~ 0 ... 4094
  DISPLAY
    BACKLIGHT = ON|AUTO
    CONTRAST ~ 0-15
    VOIP !
  FRONT KEYPAD = KEY TONE
  LANGUAGE = ENGLISH|DEUTSCH
  DATE / TIME !
  SYSTEM NAME !
OPERATION SETTINGS
  LINE INTERFACE
    LINE MODE = POTS|ISDN|VOIP
    (MSN SETTINGS)
      MSN 1 !
      MSN 2 !
    (LINE TYPE)
      LINE 1 = PABX|OUTSIDE LINE
      LINE 2 = PABX|OUTSIDE LINE
    (POTS INTERFACE: PABX)
@POTS
    (POTS INTERFACE: OUTSIDE)
@POTS
    INTERNATIONAL PREFIX !
    EXTERNAL PREFIX NUMBER
      INTERNAL NO. LENGTH ~ 0 ... 10
      EXTERNAL PREFIX NUMBER !
      PBX NUMBER !
      PREFIX NUMBER ON CALL IN = SKIP
    RING TONE
      SYSTEM = SYSTEM
      AUDIO OUTPUTS = AUDIO OUTPUTS
    AUTO ANSWER
      AUTO ANSWER MODE = ON|OFF
      AUTO ANSWER DELAY ~ 0 ... 31 s
    DISABLE LOCK FUNCTION = Disable
    WHITE LIST = USE INTERNAL PHONE BOOK
  SIGNAL PROCESSING
    AGC > CHANGE
      ON FOR ALL LINES *
      OFF FOR ALL LINES *
      LINE 1 = AGC ENABLE
      LINE 2 = AGC ENABLE
    EXPANDER !
    AGC / EXP. THRESHOLD ~ -45 ... -35 dBFs
    AGC LEVEL ~ -30 ... -20 dBFs
    AGC SPEED = SLOW|MEDIUM|FAST
    LOAD DEFAULT SETTINGS !
    LINE BASIS DELAY ~ 0 ...120 ms
    TX LINE LEVEL OFFSET ~ -15 ... -6 dBr
  CHANNEL 1 SETTINGS
    OPERATING MODE CHANNEL 1 = 1: TELEPHONE TO KEYPANEL|(2: KEYPANEL TO MATRIX)|3: MATRIX TO MATRIX
    RS485 ADDRESS CHANNEL 1 ~ 1 ... 8
  CHANNEL 2 SETTINGS
    OPERATING MODE CHANNEL 2 = 1: TELEPHONE TO KEYPANEL|(2: KEYPANEL TO MATRIX)|3: MATRIX TO MATRIX
    RS485 ADDRESS CHANNEL 2 ~ 1 ... 8
PRESETS @presets
STATUS INFORMATION
  ALARM !
  RS485 COMMUNICATION !
  VERSION !
  AUDIO LINES !
  LAN STATUS !
  SOFTWARE OPTIONS !
  SYSTEM TEMPERATURE !
LOGIN @login`;
const TP_POTS=`      COUNTRY > CHANGE
        COUNTRY !
      CALL IN SIGNALLING = WAIT FOR RECEIVED NUMBER
      BUSY TONE ACTION = DROP WHEN DETECTED
      LOOP-BREAK TIMEOUT ~ 100 ... 1000 ms
      HOOK FLASH DURATION ~ 80 ... 600 ms
      BUSY/DROP TONE
        TONE DURATION ~ 0 ... 3000 ms
        PAUSE DURATION ~ 0 ... 3000 ms
        MEASURE VALUES !`;
/* node: n name, k children, o choices, r range, x name only, c soft key to the next screen, act own action */
const TP_TREE=(()=>{const root={n:'MENU',k:[]},st=[root];for(const l of TP_TXT.replace(/@POTS/g,TP_POTS).split('\n')){const d=l.search(/\S/)/2+1,t=l.trim();let m,q;if(m=t.match(/^(.*?) = (.*)$/))q={n:m[1],o:m[2].split('|')};else if(m=t.match(/^(.*?) ~ (.*)$/))q={n:m[1],r:m[2]};else if(m=t.match(/^(.*?) !$/))q={n:m[1],x:1};else if(m=t.match(/^(.*?) \*$/))q={n:m[1],pick:1};else if(m=t.match(/^(.*?) @(\w+)$/))q={n:m[1],act:m[2]};else if(m=t.match(/^(.*?) > (\w+)$/))q={n:m[1],c:m[2],k:[]};else q={n:t,k:[]};st.length=d;st[d-1].k.push(q);st[d]=q}return root})();
const TP_TABS=(()=>{const A='SYSTEM SETTINGS/AUDIO',N='SYSTEM SETTINGS/LAN SETTINGS',V='SYSTEM SETTINGS/VLAN',Y='SYSTEM SETTINGS',L='OPERATION SETTINGS/LINE INTERFACE',G='OPERATION SETTINGS/SIGNAL PROCESSING',P=L+'/(POTS INTERFACE: OUTSIDE)',O='OPERATION SETTINGS',T='STATUS INFORMATION';
const i=(n,what,p,go,opts,def)=>({n,what,p,go,...(opts?{opts}:{}),...(def?{def}:{})}),lv='-3 to +9 dBu';return [
{n:'Screens',what:'What the display shows when you are not in the menu.',p:[26,27,28,29,30],items:[
 i('Logo screen','Appears for a few seconds after the start. LEVEL goes to the level screen, MENU opens the menu. The hang-up button shows system name, IP address, VLAN state and SIP registration.',[26,27],'logo'),
 i('Level screen','The normal screen while nothing happens. Top: the line mode, and for VoIP the two registered user names, or INVALID. Bottom: the level of audio input 1.',28,'level'),
 i('Connection screen','Shows both lines: DISC, CALL IN, CALL OUT or CALL SETUP. During a call the meters show what comes in (R) and goes out (T) in dBFS. A 7 at the meter means HD voice, a T means normal telephone sound.',[28,29],'conn'),
 i('Dial screen','Type a number and press the green key. DELETE removes the last digit. OPTS saves the number in the phone book or under a key.',29,'dial'),
 i('Phone book','Type to search, and choose with the arrow keys. OPTS makes, edits, shows or deletes an entry, or saves it under a key.',[29,30,32],'book'),
 i('Keypad lock','MENU and then * locks the keys and turns the light off. The same keys unlock it.',30,'lock'),
 i('First start','You must set an administrator password first: at least 8 characters with a letter, a digit and one of + * . - ! # @.',[26,30],'first')]},
{n:'System: audio',what:'The XLR connectors. These settings are not part of a preset.',p:[33,81,82],items:[
 i('Audio input','Analogue uses AUDIO 1 IN and AUDIO 2 IN for one mono signal each. Digital uses AES IN for a stereo signal.',[33,81],A+'/AUDIO INPUT','Analogue, digital'),
 i('Audio output','Analogue uses AUDIO 1 OUT and AUDIO 2 OUT. Digital uses AES OUT.',[33,81],A+'/AUDIO OUTPUT','Analogue, digital'),
 i('Nominal level in, audio 1','Sensitivity of the analog input.',[33,82],A+'/NOMINAL LEVEL IN AUDIO 1',lv,'6 dBu'),i('Nominal level in, audio 2','Sensitivity of the analog input.',[33,82],A+'/NOMINAL LEVEL IN AUDIO 2',lv,'6 dBu'),
 i('Nominal level out, audio 1','Gain of the analog output.',[33,82],A+'/NOMINAL LEVEL OUT AUDIO 1',lv,'6 dBu'),i('Nominal level out, audio 2','Gain of the analog output.',[33,82],A+'/NOMINAL LEVEL OUT AUDIO 2',lv,'6 dBu'),
 i('Audio headroom','Lowers the analog inputs and raises the analog outputs by this amount.',[33,82],A+'/AUDIO HEADROOM','0 to 15 dBr','9 dBr')]},
{n:'System: network',what:'Address of the unit and the PC software.',p:[33,83,84],items:[
 i('DHCP','Gets an address from the network by itself.',[33,84],N+'/DHCP','Enable'),i('IP address','The address of the unit. It must be unique.',[33,84],N+'/IP ADDRESS','','192.168.96.102'),
 i('Subnet mask','Size of the network.',[33,84],N+'/SUBNET MASK','','255.255.255.0'),i('Default gateway','Address of the router.',[33,84],N+'/DEFAULT GATEWAY','','192.168.96.1'),
 i('DNS server','Needed to find SIP and STUN servers by name.',[33,84],N+'/DNS SERVER'),i('Link type LAN','How it detects a crossover cable.',[33,84],N+'/LINK TYPE LAN','Auto, type 1, type 2','Auto'),
 i('Control UDP ports','Each PC with the software needs its own port. Up to eight PCs, depending on the license.',[33,84],N+'/CTRL UDP PORTS','PC1 to PC8, 0 to 65535','10000 to 10007'),
 i('Control IP address restriction','Limits which PC access is allowed.',[33,84],N+'/CTRL IP ADDR. RESTRICTION','Active')]},
{n:'System: VLAN',what:'Virtual networks. After a change you must also change the network switches, or the PC software loses the unit.',p:[34,84,85],items:[
 i('Enable','Turns virtual networks on or off for the whole unit.',[34,84,85],V+'/ENABLE'),i('Control and streaming','Tag, priority and VLAN number for control and streaming.',[34,84,85],V+'/CTRL AND STREAMING','TPID: none or 802.1QTAG. Priority: 0 to 7. VID: 0 to 4094'),
 i('VoIP','The same three settings for telephone sound. The manual advises priority 6 for audio.',[34,85],V+'/VOIP','TPID: none or 802.1QTAG. Priority: 0 to 7. VID: 0 to 4094')]},
{n:'System: display and clock',what:'Display, keys, language and time.',p:[34,81,89],items:[
 i('Backlight','Auto turns the light on when you press a key and off again after a few seconds.',[34,81],Y+'/DISPLAY/BACKLIGHT','On, auto'),i('Contrast','Makes the display easier to read.',[34,81],Y+'/DISPLAY/CONTRAST','0 to 15'),
 i('Front keypad','A click when you press a key.',[34,81],Y+'/FRONT KEYPAD','Key tone'),i('Language','Language of the display.',[34,81],Y+'/LANGUAGE','English, Deutsch'),
 i('Date and time','The clock on the display.',[34,89],Y+'/DATE \u002F TIME'),i('System name','Name of the unit in the PC software, in the network and on the display.',[34,81],Y+'/SYSTEM NAME')]},
{n:'Operation: line',what:'The telephone lines. These settings can be saved in a preset. Items in brackets only appear in some line modes.',p:[35,36,66,67],items:[
 i('Line mode','VoIP is standard. POTS (analog telephone) and ISDN are options you buy.',[35,66],L+'/LINE MODE','POTS, ISDN, VoIP'),i('MSN settings','Only for ISDN: the subscriber number of each line.',[35,71],L+'/(MSN SETTINGS)'),
 i('Line type','PABX: the line goes to a telephone exchange of your own. Outside line: it goes straight to the provider.',[35,67],L+'/(LINE TYPE)','PABX, outside line'),
 i('Country','Only for POTS: sets the impedance. The right choice keeps echo low. Use your own country, or the country where the exchange was made.',[35,36,70],P+'/COUNTRY'),
 i('Call in signalling','Waits for the caller\'s number, so a call shows only from the second ring.',[36,70],P+'/CALL IN SIGNALLING','Wait for received number'),
 i('Busy tone action','Ends the call by itself when it hears the busy tone.',[36,70],P+'/BUSY TONE ACTION','Drop when detected'),
 i('Loop-break timeout','How long the line current must be gone before the call is dropped. Too short gives accidental disconnects.',[36,70],P+'/LOOP-BREAK TIMEOUT','100 to 1000 ms','300 ms'),
 i('Hook flash duration','Change it when forwarding calls does not work.',[36,70],P+'/HOOK FLASH DURATION','80 to 600 ms'),
 i('Busy/drop tone','Length of tone and pause that mean the other side hung up. MEASURE VALUES reads them from the line.',[36,71],P+'/BUSY\u002FDROP TONE','0 to 3000 ms'),
 i('International prefix','Digits for calls to other countries. Do not use +.',[36,67],L+'/INTERNATIONAL PREFIX','','00'),
 i('External prefix number','Length of internal numbers, the digit for an outside line, and the number of the exchange. Longer numbers get the outside digit by themselves.',[36,67],L+'/EXTERNAL PREFIX NUMBER'),
 i('Ring tone','Rings with the built-in beeper (system) or on the audio outputs.',[36,66],L+'/RING TONE','System, audio outputs'),
 i('Auto answer','Answers calls on all lines by itself, after the delay.',[36,67],L+'/AUTO ANSWER','On, off. Delay 0 to 31 s'),
 i('Disable lock function','The manual lists it without an explanation.',36,L+'/DISABLE LOCK FUNCTION'),i('White list','Rejects calls from numbers that are not in the phone book of the unit.',[36,67],L+'/WHITE LIST','Use internal phone book')]},
{n:'Operation: sound',what:'Treatment of the caller\'s sound.',p:[37,73,74],items:[
 i('AGC','Keeps the caller at an even level. It can lower or raise the sound by 16 dB.',[37,73],G+'/AGC','All lines on, all lines off, or per line'),i('Expander','Makes quiet sound even quieter, against noise.',[37,73],G+'/EXPANDER'),
 i('AGC / expander threshold','AGC works above this level, the expander below it.',[37,73],G+'/AGC \u002F EXP. THRESHOLD','-45 to -35 dBFS'),i('AGC level','The level that AGC aims for.',[37,73],G+'/AGC LEVEL','-30 to -20 dBFS'),
 i('AGC speed','How fast AGC follows the caller.',[37,73],G+'/AGC SPEED','Slow, medium, fast'),i('Load default settings','Puts the sound settings back.',37,G+'/LOAD DEFAULT SETTINGS'),
 i('Line basis delay','Moves the 120 ms window of the echo canceller. Advice in the manual: 0 ms for POTS and ISDN, 40 ms for ISDN with an exchange, 60 ms for VoIP.',[37,73,74],G+'/LINE BASIS DELAY','0 to 120 ms'),
 i('TX line level offset','Lowers what the caller gets. Use it when too much echo comes back.',[37,74],G+'/TX LINE LEVEL OFFSET','-15 to -6 dBr')]},
{n:'Operation: channels',what:'What each of the two channels does.',p:[24,25,37,65,66],items:[
 i('Operating mode','1: a telephone uses the matrix like a keypanel. 2: a remote keypanel to the matrix, only with VoIP. 3: a link between two matrices.',[24,37,65,66],O+'/CHANNEL 1 SETTINGS/OPERATING MODE CHANNEL 1','1, 2 or 3'),
 i('RS485 address','Address of the data channel to the matrix. Needed for modes 1 and 3.',[37,66],O+'/CHANNEL 1 SETTINGS/RS485 ADDRESS CHANNEL 1','1 to 8')]},
{n:'Presets',what:'Store and load the operation settings.',p:[38,65],items:[i('Presets','OPTS: load, new, save, save as shortcut, delete, load factory settings.',38,'PRESETS')]},
{n:'Status information',what:'Read only.',p:38,items:[i('Alarm','Alarms that are active.',38,T+'/ALARM'),i('RS485 communication','State of the data link to the matrix.',38,T+'/RS485 COMMUNICATION'),i('Version','Version of the software in the unit.',[26,38],T+'/VERSION'),i('Audio lines','State of the audio lines.',38,T+'/AUDIO LINES'),i('LAN status','State of the network connection.',[26,38],T+'/LAN STATUS'),i('Software options','Options that are licensed on this unit.',[26,38],T+'/SOFTWARE OPTIONS'),i('System temperature','Temperature inside.',[18,38],T+'/SYSTEM TEMPERATURE')]},
{n:'Login',what:'Passwords protect the settings. You are logged out by itself after 60 seconds.',p:[30,31,38],items:[i('Log in','Enter the administrator password to reach the settings.',[30,32],'login'),i('Logout','Leaves the protected part.',[30,38],'LOGIN'),i('Administrator password','Protects settings, presets, and export and import.',[30,38],'LOGIN'),i('User password','Lets someone load presets. It must differ from the administrator password.',[30,38],'LOGIN'),i('Deactivate secure login','Turns the protection off. It asks for the administrator password.',[30,31,38],'LOGIN')]}]})();
if(typeof module!='undefined')module.exports={TP_TREE,TP_TABS};
