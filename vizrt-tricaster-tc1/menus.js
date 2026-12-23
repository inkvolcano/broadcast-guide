/* Setup screens for the control panels. go = 'screen|part' as in menu.html. p = printed page of the TriCaster family manual. */
const TCP=[
{n:'First screen',p:[24,206,241],what:'The Startup Screen of the TriCaster. Click Add-Ons to see the list with the program for the control panels.',items:[
 {go:'start|new',n:'New Session',what:'Makes a new session. A session keeps the settings of one production.',p:24},
 {go:'start|open',n:'Open Session',what:'Opens a session that you made before.',p:24},
 {go:'start|addons',n:'Add-Ons',what:'Shows the list with extra programs.',p:206},
 {go:'start|cs',n:'NewTek Control Surfaces',what:'Starts the program that finds the panels in the network and changes the button layout.',p:[206,241]},
 {go:'start|list',n:'Other add-ons',what:'Other extra programs. The manual shows them in this list, but this chapter does not explain them.',p:241},
 {go:'start|help',n:'Help',what:'The help part of the first screen.',p:241},
 {go:'start|shutdown',n:'Shutdown',what:'Switches the system off. Administrator Mode is here too.',p:[20,241]}]},
{n:'Control Surfaces',first:'map|surfaces',p:[207,229,240],what:'The program for the panels, with the tabs Surfaces and Mappings.',items:[
 {go:'map|surfaces',n:'Surfaces tab',what:'The list of panels that the program finds in the network.',p:207},
 {go:'map|id',n:'ID and tick box',what:'Tick the panel that you want to use with this system. The ID number also shows on the first display at the top left of a panel that is not paired yet, while this window is open.',warn:'The number is not fixed. It can change when panels are added or removed.',p:207},
 {go:'map|name',n:'Surface: (Channel)',what:'The kind of panel, and after the colon the channel (1 to 8) that the panel itself is set to.',p:[207,208]},
 {go:'map|memo',n:'Memo',what:'Type your own short description of the panel here.',p:207},
 {go:'map|channel',n:'Local Channel',what:'The channel on which this system listens. Normally you set it to the number after the colon.',warn:'The TC1LP works only on channel 1. Any other channel fails (page 229).', p:[207,208]},
 {go:'map|bang',n:'Warning sign',what:'The Local Channel is not the same as the channel of the panel.',p:208},
 {go:'map|auto',n:'Auto Connect to Single Surface',what:'The manual shows this box, but does not explain it.',p:207},
 {go:'map|refresh',n:'Refresh',what:'The manual shows this button, but does not explain it.',p:207},
 {go:'map|close',n:'Close',what:'Closes the window.',p:207},
 {go:'map|mappings',n:'Mappings tab',what:'Here you change what the source buttons on a panel do. The manual shows only a part of this tab.',p:240},
 {go:'map|type',n:'Surface Type',what:'Choose which panel you want to change. The picture shows CS8000.',p:240},
 {go:'map|list',n:'Surface Mapping',what:'The list of buttons with their source. In the picture button 0 is input1, button 1 is input2 and button 2 is input3.',p:240},
 {go:'map|save',n:'Save Mapping',what:'Keeps your changes.',p:240},
 {go:'map|revert',n:'Revert Changes',what:'Goes back to the layout before your changes.',p:240}]}];
