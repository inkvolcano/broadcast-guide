/* Settings of the Zoom Q4 from the user guide (printed page numbers; PDF page = printed page + 1). See zoom-shared/qmenu.js */
const Q4_MENU = {
  VIDEO: [14, 'Size of the video, light and position.', [
    ['Resolution', 'HD1080/30;HD720/60;*HD720/30;WVGA/60;WVGA/30', 14, 'Size of the video and pictures per second.', ['1920 x 1080, 30 pictures a second. For HD televisions.', '1280 x 720, 60 pictures a second. For fast movement.', '1280 x 720, 30 pictures a second. For HD televisions and computers.', '848 x 480, 60 pictures a second. Fast movement in small files.', '848 x 480, 30 pictures a second. The smallest files.']],
    ['Scene', '*Auto;Concert Lighting;Night', 14, 'Fits the picture to the light.', ['Adjusts to the light by itself.', 'For concerts and other places with bright lights.', 'For night and other dark places.']],
    ['Upside Down', 'On;*Off', 14, 'Turns the picture 180 degrees, for a camera that hangs upside down.']]],
  AUDIO: [15, 'Quality and level of the sound.', [
    ['Format', 'WAV 96kHz/24bit;WAV 96kHz/16bit;WAV 48kHz/24bit;WAV 48kHz/16bit;WAV 44.1kHz/24bit;WAV 44.1kHz/16bit;AAC 320kbps;*AAC 256kbps;AAC 192kbps;AAC 128kbps;AAC 64kbps', 15, 'WAV sounds best, AAC makes smaller files. Higher numbers are better.'],
    ['Plugin Power', 'On;*Off', [15, 20], 'Power for an external microphone that needs it. Set it before you connect the microphone.'],
    ['Auto Gain', '*Concert;Solo;Meeting', [15, 12], 'How the camera sets the level when the GAIN switch is on AUTO.', ['Bands, concerts and other loud sound.', 'Solo playing and other quiet sound.', 'Meetings and recording outdoors.']]]],
  'LCD Rotation': [24, 'Whether the picture turns along with the display.', [['Unlock', '!rot0', 24, 'The picture turns with the display.'], ['Lock', '!rot1', 24, 'The picture stays as it is.']]],
  SETTING: [25, 'Settings of the camera.', [
    ['Set Date', '!date', 10, 'The clock. New files get this date.'],
    ['Beep', 'Off;*Small;Large', 25, 'Sounds at power on and when you press a button.'],
    ['HDMI Out', '*NTSC;PAL', 25, 'Format of the picture on HDMI.'],
    ['Auto Power Off', 'Off;2min;*5min;10min', 25, 'Switches off on battery when you do nothing.'],
    ['SD Format', '?Format SD Card.|Are you sure?', 11, 'Deletes everything on the card. The write protection of the card must be off.'],
    ['Reset', '?Reset|Are you sure?', 25, 'Back to the factory settings.'],
    ['Remove LCD', '?Remove LCD|Are you sure?', 5, 'Do this before you take the display off while the camera is on.'],
    ['Information', '!info', 25, 'The version of the camera and the free space on the card.']]]
};
