/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const s=(n,p)=>[['Insta360 support, '+n,'https://onlinemanual.insta360.com/goultra/en-us/troubleshooting/'+p]];
Quirks({checked:'23 Dec 2026',items:[
{id:'overheat',n:'Stops recording when it gets too hot',who:'maker',now:'design',
 what:'Insta360 says that the camera warms up in normal use. After long recording or charging it can reach its temperature limit, stop recording and shut down.',
 fix:'Let the camera cool down, and record in a well-ventilated place out of direct sunlight. If it happens after short recordings, Insta360 asks you to contact support.',src:s('camera overheating','heat/camera')},
{id:'charge-pause',n:'Action Pod shows "Charging Paused"',who:'maker',now:'design',
 what:'When the battery gets warmer than 45 °C (113 °F), the Action Pod stops charging the camera. You can keep recording.',
 fix:'Put the Action Pod in a cool, well-ventilated place. Charging starts again when the camera has cooled down.',src:s('Charging Paused','charge/action-pod')},
{id:'pod-disconnect',n:'Camera loses its connection to the Action Pod',who:'maker',now:'open',
 what:'The screen of the Action Pod can show "Camera Disconnected" while you use the camera away from it. Insta360 names distance, metal objects, walls, routers and microwaves as possible causes.',
 fix:'Stay within 30 m in the open, and check that the firmware is v1.1.26 or later. If that does not help, hold the camera button and the power button of the Action Pod for 7 seconds each to reset both.',src:s('connection to the Action Pod','connect/action-pod')},
{id:'battery-meter',n:'"Battery meter abnormal" after long storage',who:'maker',now:'open',
 what:'If the camera has not been used for a long time, it can show this message or a wrong battery state.',
 fix:'Charge the camera in the Action Pod for five minutes. Then hold the camera button and the power button of the Action Pod for seven seconds each to reset both.',src:s('Battery meter abnormal','charge/battery-meter-abnormal')}
]})})();
