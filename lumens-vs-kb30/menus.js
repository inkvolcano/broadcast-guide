/* Lumens VS-KB30: the setup menu as the manual lists it. p = printed page. Row: [name, start value, choices, what it does]. Choices: list, 'text' or 0 (explained only). */
const KB_URL = 'https://www.adorama.com/col/productManuals/LMVSKB30.pdf';
const FKEY = ['Camera 1', 'Camera 2', 'Camera 3', 'Camera 4', 'Camera 5', 'Camera 6', 'Home', 'P/T Reset', 'Power', 'Mute', 'Picture Freeze', 'Picture Flip', 'Picture LR_Reverse', 'None'];
const KB_MENU = {
  'CAMERA SETTING': { p: 10, rows: [['CAM', '1', 'num', 'Assigns the camera number, 1 to 255.'], ['Title', '', 'text', 'Names the camera with the letters on the keys.'], ['Protocol', 'VISCA', ['VISCA', 'PELCO-D', 'PELCO-P', 'VISCAIP'], 'The control protocol for this camera. Press P/T SPEED for its advanced settings.']] },
  'VISCA / PELCO advanced': { p: 10, rows: [['Baud Rate', '9600', ['2400', '4800', '9600', '19200', '38400'], 'Speed of the serial connection. It must be set for VISCA, PELCO-D and PELCO-P.'], ['Port', 'RS232', ['RS232', 'RS422'], 'Which connection is used for VISCA control.']] },
  'VISCAIP advanced': { p: 10, rows: [['IP Address', '192.168.0.168', 'text', 'The IP address of the camera.']] },
  'IP CONFIGURATION': { p: 11, rows: [['Type', 'STATIC', ['STATIC', 'DHCP'], 'A fixed address, or an address from the network.'], ['IP Address', '192.168.0.100', 'text', 'The address of the control panel itself.'], ['Subnet Mask', '255.255.255.0', 'text', 'Needed with a fixed address.'], ['Gateway', '192.168.0.1', 'text', 'Needed with a fixed address.']] },
  'BUTTON LIGHT': { p: 11, rows: [['Level', '2', ['1', '2', '3'], 'Brightness of the light in the buttons.']] },
  'ASSIGNED KEY': { p: 11, rows: [1, 2, 3, 4, 5, 6].map(n => ['F' + n, 'Camera ' + n, FKEY, 'What the F' + n + ' button does.']) },
  'FACTORY DEFAULT': { p: 12, rows: [['FACTORY DEFAULT', 'No', ['No', 'Yes'], 'Puts the menu of the control panel back to the factory settings. “Succeed” shows when it is done. Do not touch the joystick or the zoom rocker during the reset.']] },
  'GPI I/O': { p: 12, rows: [['Setting', 'Input', ['Input', 'Output'], 'Direction of the signals on the tally connector.'], ['Tally Mode', 'Normal', ['Normal', 'On Air'], 'Shows which camera number has its tally input on. With Normal, that camera is also selected automatically.'], ['Command Sel', 'Standard', ['Standard', 'Expand'], 'Standard or binary processing of the camera number.'], ['Camera Link', 'On', ['On', 'Off'], 'Switches the control of the tally lights on or off.']] },
  'PASSWORD SETTING': { p: 12, rows: [['Old Password', '', 0, 'Enter the current password. The first one is 0000.'], ['New Password', '', 0, 'Enter a new password.'], ['Confirm', '', 0, 'Enter the new password again.'], ['Save', '', 0, 'Saves the new password.']] },
  'JOYSTICK ZOOM': { p: 12, rows: [['JOYSTICK ZOOM', 'ON', ['ON', 'OFF'], 'Chooses if the joystick can also zoom.']] },
  'MODEL INFO': { p: 13, rows: [['IP Address', '', 0, 'The address that controls the panel.'], ['FW Version', '', 0, 'The firmware version.']] }
};
