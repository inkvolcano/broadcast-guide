/* Settings of the Zoom Q2HD from the user guide (printed page numbers; PDF page = printed page + 1). See zoom-shared/qmenu.js */
const Q2HD_MENU = {
  VIDEO: [10, 'Size of the video and pictures per second.', [['VIDEO QUALITY', 'HD1080/30;*HD720/60;HD720/30;WVGA/60;WVGA/30', 10, 'Size of the video and pictures per second. Higher quality takes more room on the card.', ['1920 x 1080, 30 pictures a second. For HD televisions. The largest files.', '1280 x 720, 60 pictures a second. For fast movement.', '1280 x 720, 30 pictures a second. For HD televisions and computers.', '800 x 480, 60 pictures a second. Fast movement in small files.', '800 x 480, 30 pictures a second. The smallest files.']]]],
  CAMERA: [13, 'Records video with sound, or only sound.', [['CAMERA', '*On;Off', 13, 'Records video with sound, or only sound.', ['Video with sound.', 'Only sound.']]]],
  SCENE: [9, 'Fits the picture to the light.', [['SCENE', '*Auto;Concert Lighting;Night', 9, 'Fits the picture to the light.', ['Adjusts to the light by itself.', 'For concerts and other places with bright lights.', 'For night and other dark places.']]]],
  SOUND: [11, 'Quality of the sound.', [['SOUND QUALITY', 'PCM 96/24;PCM 96/16;PCM 48/24;PCM 44.1/24;PCM 48/16;PCM 44.1/16;AAC 320kbps;AAC 256kbps;*AAC 192kbps;AAC 128kbps;AAC 64kbps', 11, 'PCM sounds best, AAC makes smaller files. Higher numbers are better.']]],
  MIC: [12, 'Width of the stereo sound.', [['MIC ANGLE', 'MONO;30°;60°;90°;*120°;150°', 12, 'Width of the stereo sound. You can change it with the left and right buttons, also while recording.']]],
  INPUT: [7, 'Level, noise and listening.', [
    ['Lo Cut', 'On;*Off', 7, 'Reduces wind and other low noise.'],
    ['Auto Gain', '*Off;Concert;Solo;Meeting', 8, 'Lets the recorder set the recording level.', ['You set the level with the MIC GAIN dial.', 'For bands, concerts and other loud sound.', 'For solo playing and other quiet sound.', 'For meetings and other recordings on location.']],
    ['Sound Monitor', 'On;*Off', 7, 'Lets you hear the sound that is recorded on the headphones and HDMI.']]],
  SETTING: [5, 'Settings of the recorder.', [
    ['Set Date', '!date', 5, 'The clock. New files get this date and time.'],
    ['Battery', '*Alkaline;Ni-MH', 5, 'The type of battery, so that the remaining time is right.'],
    ['SD Format', '?Format SD Card.|Are you sure?', 6, 'Deletes everything on the card. The write protection of the card must be off.'],
    ['Backlight', '>Backlight', 24, 'Brightness of the display and power saving.'],
    ['HDMI Out', '*NTSC;PAL', 25, 'Format of the picture on HDMI.', ['Used in North America.', 'Used in most other English-speaking regions.']],
    ['Information', '!info', 26, 'The version of the recorder and the free space on the card.'],
    ['Reset', '?Reset all settings.|Are you sure?', 26, 'Back to the factory settings, also for scene, video and sound quality.']]],
  Backlight: [24, 'Brightness of the display and power saving.', [
    ['Brightness', '!bright', 24, 'Makes the display lighter or darker.'],
    ['Power Saving', '*On;Off', 24, 'Darkens the display after 30 seconds without a button press. It does nothing on the mains adapter.']]]
};
