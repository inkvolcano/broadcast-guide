/* Settings of the Zoom Q3HD from the user guide (printed page numbers; PDF page = printed page + 1). See zoom-shared/qmenu.js */
const Q3HD_MENU = {
  SETTING: [5, 'Settings of the recorder.', [
    ['Set Date', '!date', 5, 'The clock. New files get this date and time.'],
    ['Battery', '*Alkaline;Ni-MH', 5, 'The type of battery, so that the remaining time is right.'],
    ['SD Format', '?Format SD Card?', 6, 'Deletes everything on the card and in the built-in memory.'],
    ['Beep', '*ON;OFF', 7, 'The beeps at power on and when you press buttons.'],
    ['Sound Monitor', '*ON;OFF', 8, 'Lets you hear the sound that is recorded on the headphones, TV and HDMI.'],
    ['TV Out', '!none', 18, 'The picture format of your region for the TV jack. The manual does not list the choices.'],
    ['Reset', '?Reset All Settings.|Are You Sure?', 19, 'Back to the factory settings, also for scene, video and sound quality.']]],
  'LO CUT': [7, 'Less wind and other low noise.', [['LO CUT', '*ON(MIC Only);OFF', 7, 'Reduces wind and other low noise.', ['Works on the built-in microphones.', 'The full sound.']]]],
  'AUTO LEVEL': [8, 'How AUTO sets the recording level.', [['AUTO LEVEL', '*Up and Down;One Way Down', 8, 'How the MIC GAIN position AUTO works.', ['The level goes up and down with the sound.', 'The level only goes down, to fit the loudest sound.']]]],
  SCENE: [9, 'Fits the picture to the light.', [['SCENE', '*Auto;Concert Lighting;Night', 9, 'Fits the picture to the light.', ['Adjusts to the light by itself.', 'For concerts and other places with bright lights.', 'For night and other dark places.']]]],
  VIDEO: [9, 'Size of the video and pictures per second.', [['VIDEO QUALITY', '*HD1080/30;HD720/60;HD720/30;WVGA/60;WVGA/30', 9, 'Size of the video and pictures per second. Higher quality takes more room on the card.']]],
  SOUND: [10, 'Quality of the sound.', [
    ['Format', '*PCM;AAC', 10, 'The type of sound file. AAC makes smaller files.'],
    ['Sample Rate', '44.1kHz;*48kHz;96kHz', 10, 'Only for PCM. Higher is better and takes more room.'],
    ['Bit Length', '*16-bit;24-bit', 10, 'For PCM the bit length, for AAC the bit rate. Higher is better and takes more room.']]],
  CAMERA: [11, 'Records video with sound, or only sound.', [['CAMERA', '*ON;OFF', 11, 'Records video with sound, or only sound.', ['Video with sound.', 'Only sound.']]]]
};
