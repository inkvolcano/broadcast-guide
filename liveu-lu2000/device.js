/* LiveU LU2000 and LU4000. Facts: LiveU's support articles (support.liveu.tv) and data sheets. */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), I = (n, go, p, what, opts) => ({ n, go, p, what, ...(opts ? { opts } : {}) });
Guide({
 title: 'LiveU LU2000 and LU4000', maker: 'LiveU', example: 'switch on, SDI output, fixed address, ports',
 intro: 'Rack servers in the station that receive live video from LiveU field units and play it out over SDI and the network. LiveU supplies them on servers from different makers.',
 manual: { url: PAGE.setup[1], name: 'Setting up the server (web page)', date: 'LiveU support site, November 2026', size: '5 articles', label: k => PAGE[k][0], page: PAGE_URL, note: 'LiveU publishes no manual as a file. This guide uses the five articles about the server and the data sheets.' },
 sources: ['intro', 'box', 'sdi', 'conf', 'd2', 'd4', 'old'].map(k => ({ n: (k[0] == 'd' || k == 'old' ? '' : 'LiveU: ') + PAGE[k][0], url: PAGE[k][1] })),
 models: [{ id: 'sm2', n: 'LU2000, Supermicro' }, { id: 'sm4', n: 'LU4000, Supermicro' }, { id: 'd1', n: 'LU2000, Dell with round holes' }, { id: 'd2', n: 'LU2000, Dell with open front' }],
 dist: 13, center: [0, 0, 2.6], floor: -.46,
 views: { main: { n: 'Front and top', az: 24, el: 22, d: 13 }, front: { n: 'Straight on', az: 0, el: 1, d: 10 }, left: { n: 'Left half', az: -22, el: 8, d: 7 }, right: { n: 'Right half', az: 22, el: 8, d: 7 }, wide: { n: 'Further away', az: 34, el: 30, d: 20 } },
 groups: [{ id: 'front', n: 'Front', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Choose the front that looks like your server with the buttons above, and tap a part. Below you can go through the setup program and look up the order of the SDI connectors.' },
 controls: [
  { id: 'pwr2', n: 'Power button', label: 'Power symbol', g: 'front', m: ['sm2'], what: 'Switches the server on and off.', p: 'intro', k: 'on off switch aan uit' },
  { id: 'reset', n: 'Reset button', label: 'RESET', g: 'front', m: ['sm2'], what: 'LiveU pictures this button but does not explain it.', p: 'intro', k: 'restart herstart' },
  { id: 'leds', n: 'Lights', label: 'Five symbols', g: 'front', m: ['sm2'], what: 'The symbols show a thermometer, two networks, a disk and a lamp. LiveU does not explain them.', p: 'intro', k: 'led status temperature network disk lampjes' },
  { id: 'lever', n: 'Lever of the front cover', label: 'No label', g: 'front', m: ['sm4'], what: 'Opens the front cover. The ON/OFF switch is behind it.', use: 'Press the lever to the left.', p: 'intro', k: 'bezel power switch on off aan uit open' },
  { id: 'lock', n: 'Key lock', label: 'Open and closed lock', g: 'front', m: ['sm4'], what: 'Lock of the front cover, with symbols for open and closed. LiveU does not explain it.', p: 'intro', k: 'key slot sleutel bezel' },
  { id: 'leds4', n: 'Status lights', label: 'Five symbols', g: 'front', m: ['sm4'], what: 'The symbols show a thermometer, networks 2 and 1, a disk and a lamp. LiveU does not explain them.', p: 'intro', k: 'led temperature network disk lampjes' },
  { id: 'pwra', n: 'On and off button', label: 'Power symbol', g: 'front', m: ['d1'], what: 'Switches the server on and off. It is at the top of the narrow strip on the right.', p: 'intro', k: 'power switch aan uit' },
  { id: 'usba', n: 'USB port', label: 'USB symbol', g: 'front', m: ['d1'], what: 'LiveU pictures this port but does not explain it. A keyboard and a mouse are needed for the setup.', p: ['intro', 'setup'], k: 'keyboard mouse toetsenbord' },
  { id: 'usbb', n: 'Small port', label: 'Not readable in the picture', g: 'front', m: ['d1'], what: 'A small port below the USB port. LiveU does not name it.', p: 'intro', k: 'micro usb' },
  { id: 'disp', n: 'Dark panel with three buttons', label: 'Left, check mark, right', g: 'front', m: ['d1'], what: 'LiveU pictures it switched off and does not explain it.', p: 'intro', k: 'lcd display screen scherm' },
  { id: 'lockd', n: 'Round lock', label: 'No label', g: 'front', m: ['d1', 'd2'], what: 'Round lock in the front cover. LiveU does not explain it.', p: 'intro', k: 'key slot sleutel bezel' },
  { id: 'bez', n: 'Press here to take the cover off', label: 'No label', g: 'front', m: ['d2'], what: 'Releases the orange front cover. You need this to reach the ON/OFF switch.', p: 'intro', k: 'bezel remove front cover release' },
  { id: 'pwrb', n: 'Place of the ON/OFF switch', label: 'Not visible in the picture', g: 'front', m: ['d2'], what: 'LiveU points to this place. The switch is behind the front cover.', use: 'Take the cover off first.', p: 'intro', k: 'power button aan uit' },
  { id: 'jack', n: 'Round audio jack', label: 'Headphones symbol', g: 'front', m: ['d2'], what: 'LiveU pictures it but does not explain it.', p: 'intro', k: 'headphone koptelefoon' },
  { id: 'usbc', n: 'Blue port', label: 'No label', g: 'front', m: ['d2'], what: 'Looks like a USB port with a blue inside. LiveU does not name it.', p: 'intro', k: 'usb keyboard mouse' },
  { id: 'slot', n: 'Narrow slot', label: 'Not readable in the picture', g: 'front', m: ['d2'], what: 'LiveU pictures it but does not name it.', p: 'intro', k: 'card sd' }
 ],
 tasks: [
  T('Switch the server on', 'power, start, aanzetten', ['Press the red power button at the right of RESET.'], { m: ['sm2'], c: ['pwr2'], p: 'intro' }),
  T('Reach the ON/OFF switch', 'power, start, open bezel, aanzetten', ['Press the lever on the right to the left. The front cover opens.', 'The ON/OFF switch is behind the cover.'], { m: ['sm4'], c: ['lever'], p: 'intro' }),
  T('Turn the server on', 'power, start, aanzetten', ['Press the button at the top of the narrow strip on the right.'], { m: ['d1'], c: ['pwra'], p: 'intro' }),
  T('Get to the power switch', 'power, start, remove bezel, aanzetten', ['Press the square on the left to take the front cover off.', 'The ON/OFF switch is in the right half, behind the cover.'], { m: ['d2'], c: ['bez', 'pwrb'], p: 'intro' }),
  T('Install the server', 'rack, mount, connect, installeren', ['Put the server in a 19 inch rack. It is 1U high.', 'Connect the network, the power, a monitor, a keyboard and a mouse.', 'Open the ports for LiveU Central in your network, and the firewall rules for WebRTC.', 'Switch the server on and run liveu-config.', 'Connect the SDI cables.'], { go: 'u:intro', p: 'setup' }),
  T('Run the setup program', 'liveu-config, wizard, mmh, instellen', ['Log in to the server.', 'Double-click LiveU MMH Configuration on the desktop.', 'Press ENTER, choose Wizard Flow and press ENTER.', 'Follow the six steps.'], { go: 'u:intro', p: 'conf' }),
  T('Find the right SDI output', 'bnc, video out, order, uitgang, aansluiten', ['Look up your server type in the drawings of the SDI connectors.', 'The order differs between Supermicro and Dell, and between the server types.'], { go: 'u:sdi', p: 'sdi' }),
  T('Connect a 4K output', '12g, uhd, sdi, uitgang', ['Use OUT 1. The label 4K is beside it.'], { m: ['sm4'], go: 'u:sdi', p: ['sdi', 'd4'] }),
  T('Set a fixed address', 'static ip, network, gateway, dns, netwerk', ['In the setup program, choose the network port that says connected.', 'Choose Manual and press ENTER.', 'Type the address, netmask, gateway and DNS servers.', 'Press ENTER.'], { go: 'u:ip', p: 'conf' }),
  T('Get an address automatically', 'dhcp, ip, network, netwerk', ['In the setup program, choose the network port that says connected.', 'Choose DHCP. All sections are filled in by themselves.'], { go: 'u:ip', p: 'conf' }),
  T('Choose how many channels the server has', 'instances, mmh, single, quad, kanalen', ['In the setup program, answer Yes to configuring the channels.', 'Press 1, 2, 3 or 4 and then ENTER.', 'Check the port of each channel.'], { go: 'u:num', p: 'conf' }),
  T('Look up the ports to forward', 'firewall, udp, tcp, nat, router, poorten', ['The setup program suggests UDP ports 9001 to 9004 for the channels.', 'Video preview uses TCP port 1935, the file server 18255 and the fail-safe control 10022.', 'Forward them in your router or firewall.'], { go: 'u:ext', p: 'conf' }),
  T('Give each channel an SDI output', 'sdi output per channel, disabled, uitgang', ['Answer Yes to configuring the SDI output per channel.', 'Select a channel, go to Configure with TAB and press ENTER.', 'Do this for every channel and then choose OK.'], { go: 'u:sdo', p: 'conf' }),
  T('Check if the setup is right', 'verification, test, ports open, controleren', ['Answer Yes when the program asks to verify the configuration.', 'It says All tests passed when the ports are open.', 'In LU Central, look under Manage, Devices. A green sign beside the server means that it is online.'], { go: 'u:ver', p: 'conf' })
 ],
 menus: { title: 'Setup program and SDI connectors', intro: 'A working copy of the setup program and of the drawings of the SDI rows, redrawn from the pictures in LiveU’s articles.', frame: 'menu.html', tabs: [
  { n: 'Setup program', p: 'conf', items: [I('Start', 'u:intro', 'conf', 'Opens with the shortcut on the desktop of the server.'), I('Wizard or manual', 'u:flow', 'conf', 'The wizard is for the first setup.', 'Wizard Flow, Manual Flow'), I('Network', 'u:dev', 'conf', 'Which network port to set up.'), I('Address', 'u:ip', 'conf', 'How the server gets its address.', 'DHCP, Manual, No IP'), I('Fixed address', 'u:stat', 'conf', 'Address, netmask, gateway and DNS.'), I('Number of channels', 'u:num', 'conf', 'How many videos the server handles at the same time.', '1, 2, 3, 4'), I('Channel ports', 'u:udp', 'conf', 'The UDP port of each channel.'), I('External ports', 'u:ext', 'conf', 'Ports for preview, files and fail-safe control.'), I('SDI outputs', 'u:sdo', 'conf', 'The output of each channel.'), I('Verification', 'u:ver', 'conf', 'Checks if the ports are open.')] },
  { n: 'SDI connectors', p: 'sdi', items: [I('Order on the back', 'u:sdi', 'sdi', 'LiveU’s drawings for each server type, from left to right.')] } ] },
 modelNote: 'The size of the LU2000 is from LiveU’s data sheet of 2021: 437 x 43 x 503 mm. The places of the parts on the fronts were measured in LiveU’s straight pictures.',
 unsure: ['A data sheet of 2018 gives the LU2000 a depth of 369 mm. This guide uses the newer one.', 'LiveU gives no size for the LU4000 and the Dell servers. They are drawn as deep as the LU2000 from Supermicro.', 'How far handles, locks and front covers stick out is estimated.', 'What lies behind the open front of the second Dell server is only partly visible in the picture and is drawn in a simple way.'],
 gaps: [
  'LiveU does not picture the whole back, the sides or the underside, so they are drawn plain. The order of the SDI connectors is in the drawings below the model.',
  'LiveU does not picture the ON/OFF switches behind the front covers.',
  'LiveU does not picture the front of the LU4000 on a Dell server, or the servers from Advantech that it also names.',
  'The setup program is shown as in the pictures of the wizard. The screens of Manual Flow and of the choices that LiveU skips are not pictured.',
  'The article about the network needs of the server is not public, so this guide only names the ports that the setup pictures show.',
  'The addresses are our own examples. The login of the server is left out. You find it in LiveU’s article.',
  'The logos are drawn as plain text.'
 ],
 build: (k, id) => LiveUServer(k, id)
});
}
