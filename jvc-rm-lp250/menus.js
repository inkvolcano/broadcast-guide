/* RM-LP250S and RM-LP250M: functions and set-up from the user guide of March 2020. go = menu|shift|control in the working panel. */
const I=(n,p,what,go,x={})=>({n,p,what,...(go?{go}:{}),...x});
const lpTabs=id=>{const m=id=='m',p=m?14:12,p2=m?15:13,st=(a,b)=>({model:id,menu:a,shift:b}),K=(a,i)=>{const f=lpFn(st(a,0),'K'+i);return I(f[0],p,f[1],a+'|0|K'+i)},B=(b,k,w)=>{const f=lpFn(st(0,b),k);return I(f[0]+(w?' ('+w+')':''),f[2],f[1],'0|'+b+'|'+k)};
return [
{n:'Menu: WB/Sh',p,items:[1,2,3,4,5,6,7,8].map(i=>K(0,i))},
{n:'Menu: Lens',p,items:[1,2,3,4,5,6,7,8].map(i=>K(1,i))},
{n:'Buttons',p,items:[B(0,'M1','M1'),B(0,'M2','M2'),B(0,'M3','M3'),B(0,'M4','M4'),B(0,'M5','M5'),B(0,'M6','M6'),B(0,'M7','M7'),B(0,'B7','B7'),B(0,'B8','B8'),B(0,'B9','B9'),B(0,'B10','B10'),B(0,'B11','B11'),I('Preview (B13)',p2,'Hold the lower edge to switch the preview contact on the EXT I/O connector.','0|0|B13'),I('Preview (B13), upper edge',p2,'Hold it to see on the main display what the eight small buttons do.','0|0|user')]},
{n:'With Shift on',p,items:[B(1,'M4','M4'),I('Menu Toggle (M5, up)',p,'Opens or closes the camera menu.','0|1|M5'),I('Status Toggle (M5, down)',p,'Shows or hides the camera status screen.','0|1|M5'),I('Menu Cancel (M5, left)',p,'Goes back without a change.','0|1|M5'),I('Menu Set (M5, right)',p,'Confirms your choice in the camera menu.','0|1|M5'),I('Menu Up, Down, Left, Right (M6)',p,'Moves through the camera menu. Press the matching edge of the button.','0|1|M6'),...(m?[]:[B(1,'B9','B9'),B(1,'B10','B10'),B(1,'B11','B11')]),B(1,'B13','B13')]},
{n:'Set-up',p:8,note:'Done on the camera or on a computer, not on this panel.',items:[
 I('Camera web access',9,'Must be on. Login name jvc, password skaarhoj. The controller uses these to log in.'),
 I('Camera firmware',9,'GY-HC900: v0230-0217 or newer. GY-HC550: v0120-0166 or newer.'),
 I('Camera network',9,'Give the camera a fixed IP address. A camera without a network connector needs a USB to Ethernet adapter in its USB HOST connector.'),
 I('Same network',[8,10],'The controller and the camera must be on the same subnet. The network must support 100 Mbps.'),
 I('IP Configuration',10,'Sets the address of the controller and the cameras. Connect the USB cable, open the Firmware Updater on a computer and press IP Configuration. Then press Save Settings.'),
 I('Check for Updates',10,'Loads new firmware into the controller from the same program.'),
 I('Login name and password',[18,19],'Changed on the configuration web page of the controller. A name or password has at most 9 characters.'),
 ...(m?[I('Iris Range: reset points',[20,21],'Repairs an LED bar that shows no iris value. You assign this action to button C1 for each camera, and press C1.')]:[])]}
]};
