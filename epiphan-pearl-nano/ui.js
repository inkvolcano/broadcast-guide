/* Epiphan Pearl Nano: what this device has. The web pages are in ../encoder-shared/pearl.js, the front screen in front.js. Facts: Pearl Nano User Guide, release 4.24.x */
const NANO_UI = () => PEARL_UI({
  name: 'Pearl Nano', nano: 1, one: 1, front: NFS.make, sdcard: 1, sdi: 'Install and format an SD card for the Pearl Nano', outs: ['HDMI'], edgeName: 'Epiphan Cloud™', pages: PEARL_PAGES,
  inputs: [['HDMI', 'video'], ['SDI', 'video'], ['XLR/RCA Audio', 'xlrb'], ['HDMI Audio', 'dig'], ['SDI Audio', 'dig'], ['USB Audio', 'usb']], outDef: ['Channel: Auto'],
  chans: [['Auto', 'HDMI', 'HDMI Audio']], sigs: ['HDMI', 'SDI'], sigp: 'Front and back view of Pearl Nano',
  grid: ['1x2'], res: ['1024x768', '1280x720', '1280x960', '1360x768', '1400x1050', '1920x1080'],
  xlrb: ['XLR/RCA', ['XLR+RCA', 'XLR', 'RCA']], xlr: 'XLR/RCA', gain: [0, 30], gainNote: 'Not more than 12 dB when you use RCA.',
  addon: 'Current list of Pearl Nano add-ons', serial: 'Pearl Nano Tech specs|Flow control', rs232: 'For a USB to serial adapter.',
  usbl: [['Idle', '', 'Disable'], ['Recording', 'Red', 'Solid'], ['Streaming', 'Red', 'Solid'], ['CMS event is about to start', 'Red', 'Slow pulse'], ['CMS event is running', 'Red', 'Solid'], ['CMS event is paused', 'Red', 'Slow pulse'], ['CMS event is about to end', 'Red', 'Solid'], ['Error', 'Red', 'Solid']],
  kbl: ['American English', 'Dutch', 'French', 'German', 'Italian', 'Netherlands', 'Norwegian (Bokmal)', 'Portuguese (European)', 'Spanish (Spain)', 'Swiss', 'Russian'],
  cp: ['System', 'Network', 'Inputs', 'EDID', 'Channel', 'Automatic File Upload', 'Content Management System', 'Epiphan Edge', 'Front screen', 'Output port'],
  nort: 1, noweb: 1, cms: ['Kaltura', 'Panopto', 'Opencast', 'YuJa'],
  drop: ['one', 'rone', 'mj', 'shd', 'vp', 'ext', 'dei', 'ue'], /* not on this unit */
  wake: 'Pull out the power and connect it again to start the unit.'
});
const NANO_TASKS = () => {
  const pg = (...q) => [...new Set(q.map(k => PEARL_PAGES[k]).filter(Boolean))].sort((a, b) => a - b), MENU = 'On the unit press the left key until you see Menu.', AP_ = 'Apply a configuration preset using the front screen menu';
  /* tasks that go differently on the Nano: by name, with what changes */
  const FIX = {
    'Listen with headphones': { steps: ['Plug the headphones into the jack on the front.', 'Show the Channel view on the screen, or an input that you want to hear.', 'Press the up or down key. Each press changes the volume by 10%.'], p: pg('The front screen Channel view', 'Monitoring audio and VU sensitivity'), go: 'f-chan/' },
    'Use the two XLR inputs as separate microphones': { n: 'Use the two XLR inputs as separate mono inputs', say: 'mono, stereo pair, dual mono, twee losse ingangen' },
    'Restart or switch off': { steps: [MENU, 'Choose System and scroll down to Reboot. You can also click Reboot now under Maintenance in the Admin panel.', 'To switch off, pull out the power. There is no power button. Stop the recording first.'], go: 'f-rb/' },
    'Load saved settings': { steps: [MENU, 'Choose System and scroll down to Configuration preset.', 'Choose the preset, then Apply. If the screen says Reboot required, restart the unit.', 'Or click Apply selected under Maintenance in the Admin panel.'], p: pg(AP_, 'Apply a configuration preset using the Admin panel'), go: 'f-cp/' },
    'Get back in after a lost password': { steps: ['Operator or viewer: log in as admin and set a new password.', 'Admin: apply the preset Default on the front screen, under System, Configuration preset. This changes your settings.', 'Or ask Epiphan Support for a remote reset, if remote support is on.'], p: pg('Overcome lost passwords', AP_), go: 'f-cp/' }
  };
  const L = PEARL_TASKS({ one: 1, sd: 1, sdi: 'Install and format an SD card for the Pearl Nano', ids: { lan: 'lan', leds: 'kstm', ledr: 'krec', sd: 'sd', phones: 'phones', usb: 'usb', xlr: 'xlr1', rca: 'rca', out: 'hdmio', power: 'dc', hdmi: 'hdmii' } }).map(t => ({ ...t, ...FIX[t.n] }));
  const T = (n, say, steps, p, go, c) => L.push({ n, say, steps, p: pg(...p), go, c });
  T('Record with one key', 'start recording, opnemen, rec knop, stop recording, record button', ['Put a formatted SD card in.', 'Connect a camera to HDMI IN or SDI. The channel Auto shows it by itself.', 'Press the Record key. It turns red and the clock runs.', 'Press it again to stop.'], ['Record and stream using the control keys'], 'f-chan/', ['krec', 'sd', 'screen']);
  T('Start and stop a stream on the unit', 'go live, streamen, stream button, uitzenden, stream knop', ['Make the stream in the Admin panel first.', 'Press the Stream key. It turns blue. All streams of the channel start.', 'Press it again to stop.'], ['Record and stream using the control keys'], 'f-chan/', ['kstm']);
  T('Start recording and streaming with one key', 'one touch, single button, alles tegelijk, both', [MENU, 'Choose System, then Controls.', 'Switch on One Touch control. From now on the Record key and the Stream key each start and stop both.'], ['Enable One Touch control|front screen', 'About One Touch streaming and recording'], 'f-ct/', ['krec', 'kstm']);
  T('Type a fixed address on the unit itself', 'static ip, vast ip adres, no computer, dhcp off, front screen network', [MENU, 'Choose System, then Network, and switch DHCP off.', 'Open IP address, choose the numbers with the arrows and the check mark, and choose Set IP address. Do the same for the mask and the gateway.', 'Restart the unit: System, Reboot.'], ['Configure a static IP address|screen menu on Pearl Nano', 'Configure a static IP address|Set IP address'], 'f-ip/', ['arrows', 'ok', 'lan']);
  T('Find the IP address', 'ip adres opzoeken, address, network, netwerk', ['Press the left key until you see System status.', 'Read the first line.'], ['View system status using the front screen menu'], 'f-stat/', ['screen', 'arrows']);
  T('Lock the front screen with a code', 'pin, vergrendelen, slot, lock keys, code', ['In the Admin panel, open Front Screen.', 'Type a PIN of 4 digits and click Apply.', 'The keys only work after you type the code. It is asked after a start and after the screen went dark.'], ['Set a PIN security code'], 'fsc/fpin', ['screen']);
  T('Make the front screen dark', 'dim, screen off, scherm uit, lights off, timeout, licht', [MENU, 'Choose System, Controls, Front screen, and then Turn off front screen.', 'Press any key to wake it.', 'To do this by itself after some time, set Inactivity timeout under Front Screen in the Admin panel.'], ['Dim the front screen and control interface', 'Set the Pearl device screen timeout'], 'f-fso/', ['screen']);
  T('Mute the XLR and RCA inputs on the unit', 'mute, dempen, geluid uit, silence', [MENU, 'Choose Inputs, then XLR/RCA Audio.', 'Go down to Mute and press the check mark.'], ['Mute audio|front screen'], 'f-xlr/', ['xlr1', 'rca']);
  T('Connect a microphone', 'microfoon aansluiten, mic, dynamic, condenser, phantom power, preamp', ['The XLR inputs are for line level, not for microphones. Put a preamp or a sound mixer in between.', 'Or use a USB microphone. Choose USB Audio as the sound of the layout.'], ['Adjust audio gain and delay|preamp', 'Connecting microphones to the XLR line level inputs'], 'in/sp', ['xlr1', 'usb']);
  T('Build in an SSD', 'install ssd, more storage, meer opslag, m.2, harde schijf inbouwen', ['Download the recordings from the SD card. With an SSD in the unit, the card no longer works.', 'Follow the steps in the guide to fit a SATA M.2 2280 SSD. NVMe drives do not work.', 'The unit formats the SSD the first time you switch it on.'], ['Install and format a SATA M.2 2280 SSD for Pearl Nano'], undefined, ['sd', 'case']);
  return L;
};
for (const q of ['Record and stream using the control keys', 'Adjust audio gain and delay|preamp', 'Connecting microphones to the XLR line level inputs', 'Install and format a SATA M.2 2280 SSD for Pearl Nano']) PEARL_UI.seen?.add(q);
