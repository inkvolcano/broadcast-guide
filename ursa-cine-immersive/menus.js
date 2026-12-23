/* Settings of the URSA Cine Immersive, from pages 8 to 27 of its Camera Guide (October 2025). */
const MENUS=(()=>{
const S=(n,at,what,p,o={})=>({n,at,what,p,...o});
return {title:'Menus',intro:'The settings that the Camera Guide explains or shows, with the page. To open the menu, tap the icon with the sliders in the top right corner of the fold-out or assist touchscreen.',tabs:[
{n:'Touchscreen',p:10,what:'Buttons and values around the picture on both touchscreens.',items:[
 S('Left or right eye','Left side, L R','Switches the picture between the left and the right eye. All outputs show the same eye.',10,{k:'stereo 3d lens',go:'eye'}),
 S('Overlay','Left side','Shows a circle for the 180 degree edge, a cross in the middle, and an inner guide for what an Apple Vision Pro shows when you look straight ahead.',11,{k:'framing guide vision pro',go:'overlay'}),
 S('LCD monitor options','Top left','Opens the settings of the touchscreen, such as brightness and the exposure tools.',23),
 S('Zebra','Monitor options','Draws diagonal lines over parts brighter than the level you set. A second setting marks mid gray, or mid gray plus one stop.',23,{k:'exposure overexposed',go:'zebra'}),
 S('Grids','Monitor options','Shows a thirds grid, horizon meter, crosshair or center dot.',24,{opts:'Thirds, horizon meter, crosshair, center dot'}),
 S('Horizon meter','Grids','Two crosshairs that line up when the camera is completely level.',24,{k:'level tilt',go:'horizon'}),
 S('False color','Monitor options','Paints exposure levels in color. Pink fits lighter skin tones and green darker skin tones. Red means overexposed.',24,{k:'exposure skin',go:'false'}),
 S('FPS','Top','Opens the frame rate settings. With off speed on, it shows the sensor rate and then the project rate.',22,{k:'frame rate slow motion',go:'fps'}),
 S('Shutter','Top','Steps through the common values. Double tap the value at the bottom left to type your own.',[19,20],{opts:'11.2 to 360 degrees',k:'flicker',go:'shutter'}),
 S('ISO','Top','Sets the light sensitivity. Tap a number for whole stops, or use the slider for 1/3 stops. 800 is the optimum.',20,{opts:'200 to 3200',k:'gain sensitivity',go:'iso'}),
 S('ND filter indicator','Top left','Shows which ND filter is in. With the clear filter it disappears after four seconds.',22,{go:'nd'}),
 S('Histogram','Bottom left','Shows how dark and bright tones are spread. The sign on its right side shows when a color channel clips.',23,{k:'exposure'}),
 S('Timecode','Bottom right','EXT appears next to the counter when external timecode is locked, and INT when it runs on the clock of the camera.',18,{go:'tc'}),
 S('Storage indicators','Bottom','Show how much recording time is left. Tap one to open the media pool with all clips.',[24,25],{opts:'Bar in blue, white or red, depending on the status',k:'card space media pool',go:'store'}),
 S('Media pool','Tap a storage indicator','Shows a small picture of every clip, in three rows per page. Swipe for more pages. Tap the X or press a record button to leave.',[25,26],{k:'playback clips'})]},
{n:'Record',p:[8,9],what:'The guide shows two of the three pages of this tab.',items:[
 S('Codec and quality','Page 1','Sets how strongly Blackmagic RAW is compressed. For 90 frames per second and Apple Vision Pro, 12:1 or Q3 is highly recommended.',[8,15],{opts:'Constant bitrate: 5:1, 8:1, 12:1, 18:1. Constant quality: four settings',k:'compression bitrate raw data rate',go:'codec'}),
 S('Resolution','Page 1','There is one size for this camera, 8K Immersive.',[9,15],{opts:'8160 x 7200 for each eye'}),
 S('Project frame rate','Page 2','The speed at which clips play back. For Apple Vision Pro, use 90.',[9,22],{opts:'23.98, 24, 25, 29.97, 30, 50, 59.94, 60, 90',k:'fps',go:'pfps'}),
 S('Off speed recording','Page 2','Lets the sensor run at another rate than the project, for slow motion.',22,{k:'slow motion hfr',go:'off'}),
 S('Off speed frame rate','Page 2','The rate of the sensor when off speed is on. 90 is the highest.',22,{k:'slow motion',go:'offr'}),
 S('Dynamic range','Page 2','The guide shows this setting in a picture, but does not explain it.',9,{opts:'Film (Wide Gamut), Extended Video (Rec 709), Video (Rec 709)',k:'color gamut log'}),
 S('Gamut compression','Page 2','The guide shows this switch in a picture, but does not explain it.',9),
 S('Apply LUT in file','Page 2','The guide shows this switch in a picture, but does not explain it.',9)]},
{n:'Setup',p:[19,22],what:'The guide has no picture of this tab. It names two of its settings.',items:[
 S('Shutter measurement','','Chooses how the shutter is shown.',19,{opts:'Shutter angle, shutter speed'}),
 S('ND filter display','','Chooses how the ND filter is shown.',22,{opts:'ND number, stops, fractions',k:'neutral density'})]},
{n:'Camera Setup on a computer',p:[26,27],what:'Settings in the program Blackmagic Camera Setup, with the camera connected over USB.',items:[
 S('File sharing (SMB)','Network access','Lets a computer open the clips over the network. It is off from the factory.',[26,27],{k:'network ethernet copy',go:'smb'}),
 S('URL','Network access','The network address of the camera. Click the icon to fill it in, then click save.',27,{k:'address smb'})]}
]}})();
