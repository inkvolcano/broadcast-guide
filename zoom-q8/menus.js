/* Settings of the Zoom Q8 from the operation manual. Page numbers are the printed ones. See zoom-shared/qmenu.js */
const Q8_MENU = {
  'RECORDING MODE': [25, 'What the camera records, and in what quality.', [
    ['Create', '*MOV;MOV+WAV;STEREO AUDIO;MULTI AUDIO', [15, 25], 'Which files the camera makes.', ['One video file with all the sound mixed to stereo.', 'A video file, and an extra WAV file of each audio track.', 'No video. All the sound mixed to one stereo file.', 'No video. A WAV file of each audio track.']],
    ['Video', '3MHD/30 24M;HD1080/30 24M;HD1080/30 16M;HD720/60 15M;*HD720/30 8M;WVGA/60 8M;WVGA/30 5M', 26, 'Size, pictures per second and data rate of the video.', ['2304 x 1296. Higher than Full HD.', '1920 x 1080. For HD televisions.', '1920 x 1080 with smaller files.', '1280 x 720, 60 pictures a second. For fast movement.', '1280 x 720. For HD televisions and computers.', '800 x 480, 60 pictures a second. Small files with fast movement.', '800 x 480. The smallest files.']],
    ['Audio', 'WAV 96kHz/24bit;WAV 96kHz/16bit;WAV 48kHz/24bit;WAV 48kHz/16bit;WAV 44.1kHz/24bit;WAV 44.1kHz/16bit;AAC 320kbps;*AAC 256kbps;AAC 192kbps;AAC 128kbps;AAC 64kbps', 26, 'WAV sounds best, AAC makes smaller files. Higher numbers are better. With MOV+WAV and MULTI AUDIO only WAV at 44.1 and 48 kHz can be chosen.']]],
  CAMERA: [27, 'Settings of the picture.', [
    ['Scene', '*Auto;Concert Lighting;Night', 27, 'Fits the camera to the light around you.', ['Adjusts to the light by itself.', 'For shows, concerts and other bright light.', 'For night and other dark places.']],
    ['Upside Down', '*Off;On', 27, 'Saves the video turned by 180 degrees, for a camera that hangs upside down.'],
    ['Self Timer', '*Off;3 sec;5 sec;10 sec', 27, 'Waits before the recording starts. Works only when the display is turned round.']]],
  'LCD ROTATION': [43, 'Whether the picture on the display turns along.', [['Unlock', '!rot0', 43, 'The picture turns with the display.'], ['Lock', '!rot1', 43, 'The picture stays as it is.']]],
  SETTING: [44, 'Settings of the camera.', [
    ['Set Date', '!date', 13, 'The clock. New files get this date and time.'],
    ['HDMI Out', '*NTSC;PAL', 44, 'Format of the picture on HDMI.'],
    ['Beep', 'Off;*Small;Large', 44, 'Sounds at power on and when you touch something.'],
    ['Auto Power Off', 'Off;2min;*5min;10min', 44, 'On batteries, the camera switches off when you do nothing for this long.'],
    ['Play Mode', '*Play One;Play All', 44, 'Play one file, or all files one after another.'],
    ['Playback Lv Meter', '*Off;On', 44, 'Level meters on the playback screen.'],
    ['SD Card', '>SD Card', [14, 44], 'Free space and formatting.'],
    ['Reset', '?Reset.|Are you sure?', 44, 'Picture and sound quality, scene and other settings go back to the factory settings.'],
    ['Information', '!ver', [44, 45], 'The firmware version.']]],
  'SD Card': [14, 'Free space and formatting.', [['Information', '!space', 44, 'How much space is free on the card.'], ['Format', '?Format SD Card.|Are you sure?', 14, 'Deletes everything on the card and prepares it for the Q8.']]]
};
