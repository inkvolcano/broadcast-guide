/* Settings of the Zoom Q4n from the user guide (pages 23 to 39). See zoom-shared/qmenu.js */
const Q4N_MENU = {
  RECORDING: [25, 'What the camera records, and in what quality.', [
    ['Create', '*MOV;STEREO AUDIO', 25, 'Record video with sound, or only sound.', ['Video files with sound.', 'Only sound, as WAV or AAC.']],
    ['Video', '3M HD/30 24M;*HD1080/30 24M;HD1080/30 16M;HD720/60 15M;HD720/30 8M;WVGA/60 8M;WVGA/30 5M', 25, 'Size, pictures per second and data rate of the video.', ['2304 x 1296. The highest resolution.', '1920 x 1080. For all kinds of video.', '1920 x 1080 with more recording time.', '1280 x 720 for fast movement.', '1280 x 720. Balance between time and resolution.', '800 x 480 for fast movement, for a long time.', '800 x 480. The most recording time.']],
    ['Audio', 'WAV 96/24;WAV 96/16;*WAV 48/24;WAV 48/16;WAV 44.1/24;WAV 44.1/16;AAC 320kbps;AAC 256kbps;AAC 192kbps;AAC 128kbps;AAC 64kbps', 26, 'WAV sounds best, AAC makes smaller files. Higher numbers are better.']]],
  CAMERA: [27, 'Settings of the picture.', [
    ['Scene', 'Auto;*Concert Lighting;Night;Concert-Low Light;Dance Club;Jazz Club;Concert Hall;Rehearsal-Studio;Garage;Outdoor;Sunset', 27, 'Fits brightness and tone to the light around you.', ['No special conditions.', 'Bright concert light that changes a lot.', 'Night and other dark places.', 'Small concert halls with dim light.', 'Dance clubs, where the light changes a lot.', 'Jazz clubs.', 'Classical concerts.', 'Recording and rehearsal studios.', 'Bands in a garage.', 'Recording outdoors.', 'Sunsets.']],
    ['Upside Down', '*Off;On', 29, 'Turns the picture 180 degrees, for a camera that hangs upside down.'],
    ['Self Timer', '*Off;3 sec;5 sec;10 sec', 28, 'Waits before the recording starts. Works only when the display is turned towards you.']]],
  'LCD ROTATION': [38, 'Whether the picture on the display turns along.', [['Unlock', '!rot0', 38, 'The picture turns with the display.'], ['Lock', '!rot1', 38, 'The picture stays as it is.']]],
  SETTING: [39, 'Settings of the camera.', [
    ['Set Date/Time', '!date', 15, 'The clock. New files get this date.'],
    ['HDMI Out', '*NTSC;PAL', 39, 'Format of the picture on HDMI. With PAL the video records 25 or 50 pictures a second.'],
    ['Beep', 'Off;*Small;Large', 39, 'Sounds at power on and when you touch something.'],
    ['Auto Power Off', '*Off;2 min;5 min;10 min', 39, 'Switches off when you do nothing. Not during recording or with the adapter.'],
    ['Play Mode', '*Play One;Play All', 39, 'Play one file, or all files one after another.'],
    ['Playback Lvl Meter', '*Off;On', 39, 'Level meters on the playback screen.'],
    ['SD Card', '>SD Card', 16, 'Free space and formatting.'],
    ['Reset', '?Reset.|Are you sure?', 39, 'Back to the factory settings.'],
    ['Information', '!ver', 40, 'The firmware version.']]],
  'SD Card': [16, 'Free space and formatting.', [['Information', '!space', 16, 'How much space is free.'], ['Format', '?Format SD Card.|Are you sure?', 16, 'Deletes everything on the card. The write protection of the card must be off.']]],
  'INPUT SETTING': [23, 'Settings of the sound.', [
    ['Lo Cut', '*Off;On', 23, 'Cuts low noise, such as wind and popping sounds.'],
    ['Auto Gain', '*Off;Concert;Solo;Meeting', 24, 'The camera sets the recording level. The dial then does nothing.', ['Set the level yourself with the dial.', 'Bands, concerts and other loud sound.', 'Solo playing and softer sound.', 'Meetings and recording outdoors.']],
    ['Plug-in Power', '*Off;On', 33, 'Power for an external microphone that needs it. It shows only when something is in the EXT IN jack.']]]
};
