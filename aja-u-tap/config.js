/* AJA U-TAP: the AJA U-TAP Updater program, from the U-TAP manual v1.5.6 (p. 9 to 11). Read by the guide and by the working copy. */
const UT_LOS=['Black','Blue Matte','100% Color Bars'];
const UT_TABS=[
 {n:'Connect',p:[9,10],what:'AJA U-TAP Updater is a free program for Windows and Mac. You only need it for new firmware and for the picture without a signal. You don’t need it to use the U-TAP.',items:[
  {n:'No module connected',go:'win/none',p:10,what:'The program shows this when it has not found a U-TAP.'},
  {n:'Scan for U-TAPs',go:'win/scan',p:10,what:'Looks for the U-TAP on the USB cable. Connect only one U-TAP.'},
  {n:'Versions and serial number',go:'win/ver',p:10,what:'The line under the picture shows the two firmware versions in the U-TAP and its serial number.'}]},
 {n:'Update',p:10,what:'Puts new firmware into the U-TAP.',items:[
  {n:'Installed',go:'Update/ins',p:10,what:'The firmware versions that are in the U-TAP now: one for the CPU and one for the FPGA.'},
  {n:'Update (versions)',go:'Update/new',p:10,what:'The firmware versions that the program will install.'},
  {n:'Update (button)',go:'Update/upd',p:10,what:'Starts the update. It takes about 1 minute on Windows and 2 or 3 minutes on a Mac. Take the USB cable out and put it back when it is done.'},
  {n:'Progress',go:'Update/bar',p:10,what:'Shows how far each firmware update is.'}]},
 {n:'Configure',p:11,what:'Sets what the computer sees when the video signal stops.',items:[
  {n:'Loss of Signal Image',go:'Configure/los',p:11,opts:'Black (default), Blue Matte, 100% Color Bars',what:'The picture that the U-TAP sends when nothing comes in. Black fits a live stream or a recording. Blue is usual with a projector. Bars help while you set up.'},
  {n:'Set',go:'Configure/set',p:11,what:'Sends your choice to the U-TAP. Without Set nothing changes.'}]}];
