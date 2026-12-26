/* The practice remote is shared with the Lumens cameras (lumens-shared/remote.js). These lines change what the manuals of the PTZ1 and PTZ2 say differently. */
MI[0] = 'Dig-Effect'; MI[1] = 'Mirror';
{ const say0 = say, T = [['The light STANDBY is orange and the light POWER is off. Press', 'The camera sleeps. Press'], ['The camera works again. The light POWER is green.', 'The camera works again. After the self-test only the power light stays on.'], ['On the web page you type the number and choose Load.', 'On the web page you click the number to go to that preset.'], [' Switch the camera off and on again.', '']]; say = (b, t, ...p) => say0(b, T.reduce((s, [x, y]) => s.replace(x, y), t), ...p); }
paint();
