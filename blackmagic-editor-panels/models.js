/* DaVinci Resolve Speed Editor, Editor Keyboard and Replay Editor. Key texts from the DaVinci Resolve 18.6 Reference Manual, chapter 49 (PDF page = printed page), and the Replay Editor manual, December 2024.
   Places measured in the flat drawings of those manuals (reference manual pp. 968 and 981, Replay Editor manual pp. 15 and 19).
   A key: x|y|w|print on top|print on the front|color|name|press|double press|hold|double press and hold|page|light (1 = has a light) */
const ED_DOC={dr:'https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_18_Reference_Manual.pdf',re:'https://documents.blackmagicdesign.com/UserManuals/DaVinciResolveReplayEditor.pdf'};
const ED=(()=>{
const DL={shtl:'Dial to shuttle: turn left to rewind, right to wind forward. The further, the faster.',scrl:'Dial to scroll: moves in seconds instead of frames.'};
/* keys that work the same on the Speed Editor and the Editor Keyboard; p = page for each */
const row=(m,s)=>{const [x,y,w,t,f,col,n,tap,dbl,hold,dh,p,led,sec,fn,fn2]=s.split('|');return{x:+x,y:+y,w:+w||0,t,f,col,n,tap,dbl,hold,dh,p:+p,led:+led||0,sec,fn,fn2}};
const SE=`317|457||SMART\\nINSRT|CLIP|s|Smart insert|Puts the clip at the nearest edit point and moves the rest along.|Puts in the whole clip and skips the In and Out points.|||963
383|457||APPND|CLIP|s|Append|Puts the clip after the last clip in the timeline.|Adds the whole clip and skips the In and Out points.|||964
449|457||RIPL\\nO/WR||s|Ripple overwrite|Replaces a clip in the timeline. The rest moves to fit the new length.||||964
317|523||CLOSE\\nUP|YPOS|s|Close up|Adds the clip zoomed in by about 20 to 40%, centered on a face if there is one.||Turn the dial to move the picture up or down.||965|1
383|523||PLACE\\nON TOP||s|Place on top|Puts the clip on a new track above all others.||||966
449|523||SRC\\nO/WR||s|Source overwrite|Puts a clip with matching timecode over the timeline, in sync. Without matching timecode it does nothing.||||966
333|615|94|IN|CLR|w|In|Sets the In point of a clip or the timeline.|Clears the In point.|||963
433|615|94|OUT|CLR|w|Out|Sets the Out point of a clip or the timeline.|Clears the Out point.|||963
317|682||TRIM\\nIN||k|Trim in|||Turn the dial to move the nearest In point. Let go to confirm.||968
383|682||TRIM\\nOUT||k|Trim out|||Turn the dial to move the nearest Out point. Let go to confirm.||968
449|682||ROLL|SLIDE|k|Roll|||Turn the dial to move the cut between two clips.|Turn the dial to slide the whole clip along the timeline.|968
317|748||SLIP\\nSRC||k|Slip source|||Turn the dial to pick another part of the clip left of the cut.||969
383|748||SLIP\\nDEST||k|Slip destination|||Turn the dial to pick another part of the clip right of the cut.||969
449|748||TRANS\\nDUR|SET|k|Transition duration||Makes this length the standard for new transitions.|Turn the dial left for a shorter transition, right for a longer one.||969
317|815||CUT||s|Cut|Removes the transition at the edit point, so that a plain cut stays. It does not cut a clip.||||969|1
383|815||DIS||s|Dissolve|Adds a dissolve of one second at the edit point.||||970|1
449|815||SMTH\\nCUT||s|Smooth cut|Adds a smooth cut, which hides a small jump within a shot.||||970|1
563|457||ESC|UNDO|s|Escape|Works as the Escape key. In the sync bin it goes back to all cameras.|Takes back your last action. Repeat to go further back.|||971
629|457||SYNC\\nBIN||s|Sync bin|Opens the sync bin, with all cameras in sync.||||971
695|457||AUDIO\\nLEVEL|MARK|k|Audio level||Adds a marker. Again: opens the window for its text.|Turn the dial to change the sound level of the clip.|Turn the dial to pick the color of the marker first. Cut page only.|972
761|457||FULL\\nVIEW|RVW|r|Full view|Shows the viewer full screen, or not.|Plays your last edit full screen, with a bit before and after it. Cut page only.|||972
563|523||TRANS|TITLE|s|Transition list|||Turn the dial to pick a transition from the list. Let go to use it.|Turn the dial to change the font of the title. Let go to set it.|972|1
629|523||SPLIT|MOVE|s|Split|Cuts the clip at the playhead. On an existing split it joins the parts again.||||973
695|523||SNAP|=|s|Snap|The playhead pauses at each edit when you jog slowly, or not.|||Turn the dial left for a larger viewer, right for a smaller one.|973|1
761|523||RIPL\\nDEL||s|Ripple delete|Deletes the selected clip and closes the gap.||||973|1
563|615||CAM\\n7||k|Camera 7|CAMTAP||CAMHOLD||974|1
629|615||CAM\\n8||k|Camera 8|CAMTAP||CAMHOLD||974|1
695|615||CAM\\n9||k|Camera 9|CAMTAP||CAMHOLD||974|1
761|615||LIVE\\nO/WR|RND|s|Live overwrite|Starts live overwrite: hold a camera key and turn the dial to add that camera. Cut page only.|Adds a random camera angle with a random length.|||975|1
563|682||CAM\\n4||k|Camera 4|CAMTAP||CAMHOLD||974|1
629|682||CAM\\n5||k|Camera 5|CAMTAP||CAMHOLD||974|1
695|682||CAM\\n6||k|Camera 6|CAMTAP||CAMHOLD||974|1
761|682||VIDEO\\nONLY||s|Video only|Adds only the picture of a clip, no sound. Press again to stop. Cut page only.||||974|1
563|748||CAM\\n1||k|Camera 1|CAMTAP||CAMHOLD||974|1
629|748||CAM\\n2||k|Camera 2|CAMTAP||CAMHOLD||974|1
695|748||CAM\\n3||k|Camera 3|CAMTAP||CAMHOLD||974|1
761|748||AUDIO\\nONLY||s|Audio only|Adds only the sound of a clip, no picture. Press again to stop. Cut page only.||||974|1
662|815|261|STOP/PLAY||s|Stop and play|Starts or stops playback.||||974
891|457|94|SOURCE||s|Source|Shows your source clips: the source tape in the Cut page, the source viewer in the Edit page.||||962
991|457|94|TIMELINE||s|Timeline|Shows the timeline in the viewer.||||962
875|548||SHTL||w|Shuttle|${DL.shtl}||||962|1
941|548||JOG||w|Jog|Dial to jog: turn left or right to go frame by frame.||||962|1
1007|548||SCRL||w|Scroll|${DL.scrl}||||962|1`;
const CAMTAP='In the sync bin: shows this camera alone, ready for an edit. In the Edit page: switches a multicam clip to this camera.',CAMHOLD='With live overwrite on: turn the dial to add this camera to the timeline. Let go to finish.';
const X=(s,i)=>s+119.3*i,NOT=(w,l)=>`Types ${l}. The key also shows the command ${w}, which this chapter of the manual does not explain.`,ek=[];
const E=(...a)=>ek.push(a.map(v=>v??'').join('|'));
E(181,288,0,'SMART\\nINSRT','','m','Smart insert','Puts the clip in at the playhead or In point, and moves the rest along. In the Cut page: at the nearest edit point.','','','',981);E(302,288,0,'APPND','','m','Append','Puts the clip after the last clip of the selected track.','','','',982);E(422,288,0,'RIPL\\nO/WR','','m','Ripple overwrite','Replaces the clip at the playhead. The rest moves to fit the new length.','','','',982);
E(181,408,0,'CLOSE\\nUP','','m','Close up','Adds the clip zoomed in by about 20 to 40%, centered on a face if there is one.','','','',983,1);E(302,408,0,'PLACE\\nON TOP','','m','Place on top','Puts the clip on a new track above all others.','','','',984);E(422,408,0,'SRC\\nO/WR','','m','Source overwrite','Puts a clip with matching timecode over the timeline, in sync. Without matching timecode it does nothing.','','','',984);
E(210,572,165,'IN','','w','In','Sets the In point of a clip or the timeline.','Clears the In point.','','',981);E(391,572,165,'OUT','','w','Out','Sets the Out point of a clip or the timeline.','Clears the Out point.','','',981);
E(181,694,0,'TRIM\\nIN','','k','Trim in','','','Turn the dial to move the In point of the clip at the playhead. Let go to confirm.','',984);E(302,694,0,'TRIM\\nOUT','','k','Trim out','','','Turn the dial to move the Out point of the clip at the playhead. Let go to confirm.','',985);E(422,694,0,'ROLL','','k','Roll','','','Turn the dial to move the cut between two clips.','',985);
E(181,814,0,'SLIP\\nSRC','','k','Slip source','','','Turn the dial to pick another part of the clip left of the cut.','',985);E(302,814,0,'SLIP\\nDEST','','k','Slip destination','','','Turn the dial to pick another part of the clip right of the cut.','',985);E(422,814,0,'TRANS\\nDUR','','k','Transition duration','','','Turn the dial left for a shorter transition, right for a longer one.','',985);
E(181,934,0,'CUT','','m','Cut','Removes the transition at the edit point, so that a plain cut stays. It does not cut a clip.','','','',986);E(302,934,0,'DIS','','m','Dissolve','Adds a dissolve of one second at the edit point.','','','',986);E(422,934,0,'SMTH\\nCUT','','m','Smooth cut','Adds a smooth cut, which hides a small jump within a shot.','','','',986);
E(684,288,228,'ESC','','m','Escape','Works as the Escape key.','','','',987);
[['SYNC\\nBIN','Sync bin','Opens the sync bin. Cut page only.','',987,'Lowers the screen brightness.'],['INSRT\\nBLACK','Insert black','Adds two seconds of black on the selected track.','',987,'Raises the screen brightness.'],['FREEZ','Freeze frame','Freezes the picture at the playhead for the rest of the clip.','',987,'Shows all windows.'],['TRANS','Transition list','','Turn the dial to pick a transition. Let go to use it. Cut page only.',987,'Shows all applications.'],['PIC IN\\nPIC','Picture in picture','','Shows four places for a small picture. Pick one with the dial or a number. Cut page only.',988,'Lowers the brightness of the keyboard lights.'],['SWAP','Swap','','Turn the dial to move the clip to another place in the timeline.',988,'Raises the brightness of the keyboard lights.'],['VIDEO\\nONLY','Video only','Adds only the picture of a clip. Press again to stop. Cut page only.','',988,'Previous track.'],['AUDIO\\nONLY','Audio only','Adds only the sound of a clip. Press again to stop. Cut page only.','',988,'Play or pause.'],['INSERT','Insert','Splits the timeline at the playhead and puts the clip in between.','',989,'Next track.'],['O/WR','Overwrite','Puts the clip over a part of the timeline. Other clips stay where they are.','',989,'Mutes the sound.'],['REPL','Replace','Matches the frame in the source viewer to the frame at the playhead.','',989,'Lowers the volume.'],['FIT TO\\nFILL','Fit to fill','Makes the clip faster or slower, so that it fills the marked part of the timeline.','',989,'Raises the volume.']].forEach(([t,n,tap,hold,p,f2],i)=>E(X(859,i),288,0,t,'','m',n,tap,'',hold,'',p,'','F'+(i+1),'F'+(i+1),f2));
E(2290,288,0,'RIPL\\nDEL','','m','Ripple delete','Deletes the selected clips and closes the gap.','','','',989);
E(654,450,170,'UNDO','','k','Undo','The key is labeled UNDO. This chapter of the manual does not explain it.','','','',992,'','~');
['!1','@2','#3','$4','%5','^6','&7','*8','(9',')0','\u2013-','+='].forEach((c,i)=>E(X(804,i),450,0,c[1],'','k','Key '+c[1]+' on the top row',`Types ${c[1]}, or ${c[0]} with Shift.`,'','','',992,'',c[0]));
E(2266,450,172,'DELETE','','k','Delete','Works as the Delete key.','','','',993,'','','Forward delete.','Forward delete.');
E(684,572,228,'','','k','Tab','Works as the Tab key.','','','',992,'','TAB');
[['Q','SRC/\\nTL','m'],['W','DYNAM\\nTRIM','m'],['E','EXTND\\nEDIT','b'],['R','RETIME','k','Retime','Opens the speed controls of the clip. Cut and Edit page.'],['T','TRIM','m'],['Y','S/CLP\\nAFTER','b'],['U','EDT PT\\nTYPE','b'],['I','IN','w'],['O','OUT','w'],['P','FULL\\nVIEW','r','Full view','Shows the viewer full screen. Cut, Edit, Color and Fusion page.'],['[  {','PREV\\nKEY','t'],[']  }','NEXT\\nKEY','t'],['\\\\ \u00a6','','k']].forEach(([s,t,c,n,tap],i)=>E(X(859,i),572,0,t,'',c,n||(t?`${t.replace('\\n',' ')} (${s[0]})`:'Backslash'),tap||(t?NOT(t.replace('\\n',' '),s[0]):'Types a backslash, or an upright line with Shift.'),'','','',992,'',s.replace('\\\\ \u00a6','\\  \u00a6')));
E(704,694,262,'','','k','Caps lock','Works as the Caps Lock key.','','','',992,'','CAPS LOCK');
[['A','NORML','m'],['S','SLIP\\nSLIDE','m'],['D','ENABL','k'],['F','MATCH\\nFRAME','b'],['G','FLAG','r'],['H','HAND','k','Hand','Meant for moving titles in the viewer. The manual says it does not work yet.'],['J','REV','t'],['K','STOP','t'],['L','FWD','t'],[';  :','FIRST\\nFRAME','t'],["'  \"",'LAST\\nFRAME','t']].forEach(([s,t,c,n,tap],i)=>E(X(899,i),694,0,t,'',c,n||`${t.replace('\\n',' ')} (${s[0]})`,tap||NOT(t.replace('\\n',' '),s[0]),'','','',992,'',s));
E(2253,694,200,'','','k','Return','Works as the Return key.','','','',990,'','RETURN');
E(730,814,320,'','','k','Shift, left','Works as the Shift key.','','','',992,'','SHIFT');
[['Z','ZOOM','k','Zoom to fit','Fits the clip in the viewer. Cut, Edit and Color page.'],['X','MARK\\nCLIP','w'],['C','AUTO\\nCOLOR','r','Auto color','Balances the color of the clip at the playhead by itself.'],['V','NRST\\nEDIT','b'],['B','BLADE','k'],['N','SNAP','k'],['M','MARKR','r'],[',  <','NUDGE\\nLEFT','k'],['.  >','NUDGE\\nRIGHT','k'],['/  ?','PLAY\\nARND','t']].forEach(([s,t,c,n,tap],i)=>E(X(951,i),814,0,t,'',c,n||`${t.replace('\\n',' ')} (${s[0]})`,tap||NOT(t.replace('\\n',' '),s[0]),'','','',992,'',s));
E(2144,814,0,'\u25b3','','m','Arrow up','Works as the arrow key.','','','',993,'','','Page Up.','Page Up.');E(2279,814,146,'','','k','Shift, right','Works as the Shift key.','','','',992,'','SHIFT');
E(628,934,0,'','','k','Fn','Gives other keys their computer functions, such as F1 or volume.','','','',992,'','Fn');E(761,934,146,'','','k','Control','Works as the Control key.','','','',992,'','CTRL');E(910,934,146,'','','k','Option or Alt','Works as the Option or Alt key.','','','',992,'','OPT ALT');E(1059,934,146,'','','k','Command, left','Works as the Command key.','','','',992,'','COMMAND');
E(1473,934,678,'STOP/PLAY','','m','Stop and play','Starts or stops playback.','','','',992);E(1874,934,0,'','','k','Command, right','Works as the Command key.','','','',992,'','CMD');
E(2008,934,146,'\u25c1','','m','Arrow left','Works as the arrow key.','','','',993,'','','Home.','Home.');E(2143,934,0,'\u25bd','','m','Arrow down','Works as the arrow key.','','','',993,'','','Page Down.','Page Down.');E(2279,934,146,'\u25b7','','m','Arrow right','Works as the arrow key.','','','',993,'','','End.','End.');
const O='Press again to turn the order around.';E(2492,288,0,'TIME\\nCODE','','m','Sort by timecode','Sorts the clips in the media pool by timecode. '+O,'','','',980,'','','Pause.','Pause.');E(2612,288,0,'CAM','','m','Sort by camera','Sorts the clips in the media pool by camera number. '+O,'','','',980,'','','Print Screen.','Print Screen.');E(2732,288,0,'DATE\\nTIME','','m','Sort by date and time','Sorts the clips in the media pool by when they were made. '+O,'','','',981);E(2852,288,0,'CLIP\\nNAME','','m','Sort by clip name','Sorts the clips in the media pool by clip name, not file name. '+O,'','','',981);
E(2492,450,0,'TRIM\\nEDITOR','','k','Trim editor','Opens the trim editor at the edit point. Cut page only.','','','',991);E(2612,450,0,'HOME','','k','Home','Works as the Home key.','','','',991,'','','End.','End.');E(2732,450,0,'F/TC','','k','Frames or timecode','The number keys type a number of frames, or a timecode.','','','',991);E(2852,450,0,'DUR\\nENTER','','k','Duration enter','Changes the length of a clip or transition by the number you typed.','','','',991,'','','Num Lock.','Num Lock.');
[['7',572,0],['8',572,1],['9',572,2],['-',572,3],['4',694,0],['5',694,1],['6',694,2],['+',694,3],['1',814,0],['2',814,1],['3',814,2],['0',934,0],['00',934,1],['.',934,2]].forEach(([t,y,i])=>E(2492+120*i,y,0,t=='-'?'\u2013':t,'','k',{'-':'Minus','+':'Plus','.':'Period','00':'Double zero'}[t]||'Number '+t,{'-':'Before a timecode: goes back by that time.','+':'Before a timecode: goes forward by that time.','.':'Stands for a pair of zeros in a timecode.','00':'Types two zeros at once.'}[t]||'Types '+t+' for a timecode or a number of frames.','','','',t=='00'?991:990));
E(2852,874,0,'','','k','Enter','Goes to the timecode you typed.','','','',990,'','ENTER','Opens the calculator.','Opens the calculator.');
E(3200,288,176,'SOURCE','','m','Source','Shows your source clips: the source tape in the Cut page, the source viewer in the Edit page.','','','',979);E(3381,288,176,'TIMELINE','','m','Timeline','Shows the timeline in the viewer.','','','',979);
E(3171,450,0,'SHTL','','w','Shuttle',DL.shtl+' The dial has end stops.','','','',979,1);E(3291,450,0,'JOG','','w','Jog','Dial to jog: turn left or right to go frame by frame.','','','',980,1);E(3412,450,0,'SCRL','','w','Scroll',DL.scrl,'','','',980,1);
const cam=n=>`${n<5?783+104*(n-1):1266+104*(n-5)}|916||CAM\\n${n}|${n+8}|k|Camera ${n}|Picks this camera. On air it switches to it.|On air: jumps to the In point on this camera.|In the sync bin: turn the dial to add this camera to the timeline.||${70}|1`;
const RE=`169|225||UNDO||k|Undo|Takes back your last change. Repeat to go further back.||||66
398|225||NEW\\nT/LINE||t|New timeline|Saves and closes the timeline, and starts a new one.||||66
398|369||TRIM\\nALL||k|Trim all|||Turn the dial to make the whole edit shorter or longer. Extra sound tracks are not trimmed.||62
606|369||RIPL\\nDEL||m|Ripple delete|Deletes the clip at the playhead and closes the gap.||||62
195|512|150|LIVE SPEED||m|Live speed|Switches the speed fader on or off.||||68|1
398|512||SMART\\nINSRT|:CLIP|m|Smart insert|Puts the clip at the nearest edit point.|Puts in the whole clip and skips the In and Out points.|||61
502|512||APPND|:CLIP|m|Append|Puts the clip after the last clip in the timeline.|Adds the whole clip and skips the In and Out points.|||61
606|512||RIPL\\nO/WR||m|Ripple overwrite|Replaces a clip in the timeline. The rest moves to fit the new length.||||61
398|617||CLOSE\\nUP|ZOOM|m|Close up|Makes a close up of the shot, centered on a face if there is one.||Turn the dial to zoom in or out.||62|1
502|617||PLACE\\nON TOP|XPOS|m|Place on top|Puts the clip on the next empty track above.||Turn the dial to move the picture left or right.||62
606|617||SRC\\nO/WR|YPOS|m|Source overwrite|Puts another camera angle with the same timecode over the marked part.||Turn the dial to move the picture up or down.||62
424|761|150|IN|:CLEAR|w|In|Sets the In point.|Clears the In point.|||63
580|761|150|OUT|:CLEAR|w|Out|Sets the Out point.|Clears the Out point.|||63
398|865||TRIM\\nIN||k|Trim in|||Turn the dial to move the nearest In point.||63
502|865||TRIM\\nOUT||k|Trim out|||Turn the dial to move the nearest Out point.||63
606|865||ROLL||k|Roll|||Turn the dial to move the cut between two clips.||63
398|969||SLIP||k|Slip|||Turn the dial to pick another part of the clip. Its place stays the same.||63
502|969||SLIDE||k|Slide|||Turn the dial to move the clip along the timeline.||63
606|969||TRANS\\nDUR|:SET|k|Transition duration||Makes the last length the standard for new transitions.|Turn the dial to change the length of a transition.||63
398|1072||CUT||m|Cut|Removes a transition. On air: camera changes are plain cuts again.||||64|1
502|1072||DIS||m|Dissolve|Adds a dissolve at the edit point. On air: camera changes dissolve.||||64|1
606|1072||TRANS|SEL|m|Transition|Adds your chosen transition. On air: camera changes use it.||Shows the list. Turn the dial to pick a transition.||64|1
783|369||VIDEO\\nONLY||m|Video only|Adds only the picture of a clip, no sound. Press again to stop.||||62|1
887|369||AUTO\\nSTING||s|Auto sting|Plays a stinger at the start and end of your replay, or not.||||69|1
783|473||AUDIO\\nONLY|LEVEL|m|Audio only|Adds only the sound of a clip, no picture. Press again to stop.||Turn the dial right for more sound, left for less.||62|1
887|473||SEL\\nSTING||s|Select sting|With this on, the six title keys pick a stinger.||||69|1
783|617||SET\\nPOI|:CLEAR|m|Set POI|Marks this moment as the point of interest for your replay.|Clears it.|||66|1
887|617||GO TO\\nPOI|P/ROLL|m|Go to POI|Jumps to the point of interest.||Press a time key to jump to that many seconds before it.||66
783|761||ALL\\nCAMS||k|All cameras|Goes back from one camera to all cameras.||||70|1
887|761||CAM\\n9-16||k|Cameras 9 to 16|||The camera keys pick 9 to 16, as printed on their front.||70|1
1058|225||CUE||k|Cue|Goes to the start of the timeline or the In point, ready to play. A red box shows it.||||67|1
1162|225||RUN||k|Run|Plays your replay to air.||||67|1
1266|225||DUMP|:KILL|k|Dump|Ends the replay, with the stinger if it is on.|Ends it at once.|||67|1
1058|369||RAMP\\nDOWN|:K/FRM|m|Ramp down|Slows the clip down smoothly from 100% to 50%. Each press halves it again.|Adds a speed keyframe at the playhead.|||68
1162|369||SPEED\\nPOS||m|Speed position|||Turn the dial or press a percentage key to move the speed keyframe.||69|1
1058|473||SLOW|:CLEAR|m|Slow motion|Plays the whole clip at 50% speed.|Clears all speed changes of the clip.|||68
1162|473||SET\\nSPEED||m|Set speed|||Turn the dial or press a percentage key to set the speed of the clip.||69|1
1370|369||SYNC\\nBIN||m|Sync bin|Opens the sync bin, with all cameras in sync.||||65
1474|369||ADD\\nMARK|SCRL|k|Add mark|Adds a marker.||Turn the dial to step through the markers.||65
1577|369||FULL\\nVIEW|:RVW|r|Full view|Shows the viewer full screen, or not.|Plays full screen from just before the last edit.|||65|1
1370|473||SPLIT|MOVE|m|Split|Cuts the clip at the playhead. On an existing split it joins the parts again.||Turn the dial to move the clip.||65
1474|473||SNAP|=|k|Snap|The playhead pauses at each edit when you jog, or not.||Turn the dial left for a larger viewer, right for a smaller one.||65|1
1577|473||M/V\\nVIEW||r|M/V view|Hides the media pool for a large viewer. Press again to go back.||||66|1
1474|225||GO TO\\nEND||m|Go to end|Jumps to the last frame, the newest picture of a recording that is still running.||||60
1577|225||INPUT\\nVIEW||r|Input view|Shows the live multiview of an ATEM switcher.||||66|1
${[2,3,4,5,6,7].map((n,i)=>`${1058+104*i}|617||${n}\\nSEC|${n}0%|m|${n} seconds|||With a camera key: starts that camera ${n} seconds before the point of interest. In an edit: adds a clip of ${n} seconds. With SET SPEED or SPEED POS: ${n}0%.||67|1`).join('\n')}
${[1,2,3,4,5,6].map((n,i)=>`${1058+104*i}|761||TITLE\\n${n}|STNG ${n}|s|Title ${n}|Adds favorite title ${n} for five seconds on a new track. With SEL STING on: picks stinger ${n}.||||69|1`).join('\n')}
${[1,2,3,4,5,6,7,8].map(cam).join('\n')}
1180|1072|893|STOP/PLAY||m|Stop and play|Starts or stops playback.||||59
1754|225||MULTI\\nSRC||m|Multi source|Shows all cameras with the same timecode at once.||||60|1
1962|225||SINGLE\\nCLIP||m|Single clip|Shows one clip instead of the source tape. Press again to go back.||||60|1
1780|473|150|SOURCE||m|Source|Shows your source clips.||||60
1936|473|150|TIMELINE||m|Timeline|Shows the timeline.||||60
1754|617||SLOW||w|Slow dial|Dial to slow: a very slow jog, frame by frame.||||59|1
1858|617||JOG||w|Jog|Dial to jog: faster than slow, still exact.||||59|1
1962|617||SCRL|:SHTL|w|Scroll|Dial to scroll: for long clips.|Dial to shuttle: turn left or right to wind, up to 64 times. Turn back to stop.|||59|1`;
const mk=(id,src,s,x0,y0,o)=>{const K=src.map((l,i)=>{const q=row(id,l);q.id=id+i;q.x=(q.x-x0)/s;q.y=(q.y-y0)/s;q.w=q.w?q.w/s:18;q.h=18;for(const k of ['tap','hold'])if(q[k]=='CAMTAP')q[k]=CAMTAP;else if(q[k]=='CAMHOLD')q[k]=CAMHOLD;for(const k of ['t','f','n','sec'])q[k]=(q[k]||'').replace(/\\n/g,'\n');return q});return{id,K,s,x0,y0,by:Object.fromEntries(K.map(q=>[q.n,q])),px:(x,y)=>[(x-x0)/s,(y-y0)/s],...o}};
const R={se:mk('se',SE.split('\n'),3.47,237,354,{n:'Speed Editor',W:244.9,H:155.9}),ek:mk('ek',ek,6.226,32,36,{n:'Editor Keyboard',W:584.2,H:222.8}),re:mk('re',RE.split('\n'),5.45,18,31,{n:'Replay Editor',W:380.2,H:216.7})};
R.ek.by.Enter.h=37;
/* wells around groups of keys, in drawing pixels: middle of the first and the last key */
const wells=(m,l)=>m.wells=l.map(([a,b])=>{const A=m.by[a],B=m.by[b];if(!A||!B)throw Error(a+b);return[A.x-A.w/2,A.y-A.h/2,B.x+B.w/2,B.y+B.h/2]});
wells(R.se,[['Smart insert','Source overwrite'],['In','Smooth cut'],['Escape','Ripple delete'],['Camera 7','Audio only'],['Source','Timeline'],['Shuttle','Scroll']]);R.se.wells[3][3]=R.se.by['Stop and play'].y+9;
wells(R.ek,[['Smart insert','Source overwrite'],['In','Smooth cut'],['Escape','Ripple delete'],['Undo','Arrow right'],['Sort by timecode','Sort by clip name'],['Trim editor','Enter'],['Source','Timeline'],['Shuttle','Scroll']]);
wells(R.re,[['Undo','Undo'],['New timeline','New timeline'],['Trim all','Trim all'],['Ripple delete','Ripple delete'],['Live speed','Live speed'],['Smart insert','Source overwrite'],['In','Transition'],['Video only','Select sting'],['Set POI','Go to POI'],['All cameras','Cameras 9 to 16'],['Cue','Dump'],['Go to end','Input view'],['Ramp down','Set speed'],['Sync bin','M/V view'],['2 seconds','7 seconds'],['Title 1','Title 6'],['Camera 1','Camera 4'],['Camera 5','Camera 8'],['Stop and play','Stop and play'],['Multi source','Multi source'],['Single clip','Single clip'],['Source','Timeline'],['Slow dial','Scroll']]);
R.se.dial=[...R.se.px(941,745),-10.4,-11];R.ek.dial=[...R.ek.px(3303,804),-7.9,-13.8];R.re.dial=[...R.re.px(1860,914),11.2,-13];
/* which press a key needs: the double press sign on the Replay Editor is printed as two dots */
const mode=k=>[['tap','Press'],['dbl','Double press'],['hold','Hold'],['dh','Double press and hold'],['fn','With Fn'],['fn2','Tap Fn, then hold Fn']].filter(([q])=>k[q]);
const COL={s:'#39454a',k:'#1d2022',m:'#303336',w:'#dcd9d4',r:'#701f28',t:'#14917c',b:'#4080c6'};
/* one timecode entry by the rules on pp. 990 and 991; returns [hh,mm,ss,ff] with null for parts not typed, or 0 if the rules do not cover it */
const tc=s=>{const m=/^(\.*)([\d.]*?)(\.*)$/.exec(s);if(!m)return 0;let t=m[2];if(/\.\./.test(t))return 0;t=t.replace(/(\d+)\.(?=(\d+))/g,(a,l,r)=>l.length%2==0&&r.length%2==0?l:l+'0');t='00'.repeat(m[1].length)+t+'00'.repeat(m[3].length);if(!t||t.length>8)return 0;const o=[];while(t){o.unshift(t.slice(-2).padStart(2,'0'));t=t.slice(0,-2)}while(o.length<4)o.unshift(null);return o};
return{...R,L:[R.se,R.ek,R.re],mode,COL,tc}})();
