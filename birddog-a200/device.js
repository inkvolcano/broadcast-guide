/* BirdDog A200. The guide text is in guide.js, the body in ../bolin-sd500/model.js (the same hardware). */
{ const b = BIRDAGUIDE('a200');
Guide({ ...b,
 dist: 24, center: [4, 0, 0], floor: -7.3,
 views: { main: { n: 'Camera and cable', az: 14, el: 4, d: 22, t: [4.4, .6, 0] }, front: { n: 'Front', az: 0, el: 0, d: 18, t: [0, 0, 0] }, face: { n: 'Lens and lights', az: 0, el: 0, d: 9.5, t: [0, -3.9, 0] }, side: { n: 'Side', az: -90, el: 0, d: 18, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 18, t: [0, 0, 0] }, cable: { n: 'Cable', az: 0, el: 0, d: 13.5, t: [9.4, -.6, 0] }, under: { n: 'From below', az: 0, el: -60, d: 17, t: [0, -1, 0] } },
 modelNote: 'The A200 has the body of the Bolin SD500 series: the size drawings are the same, and a photo of BirdDog shows the name Bolin on the back. So the model follows the drawings of both makers and BirdDog’s photo of the front.',
 unsure: ['The tail cable follows a photo in the Bolin manual. BirdDog draws the same twelve plugs only as symbols. It is drawn shorter here.', 'The lens elements behind the window are a simple stand-in, and the wiper turns by a guessed angle.', 'The bird on the round side caps is left out.'],
 gaps: [
  'The size drawing in the guide shows the names BirdDog and NDI the other way round than the photo. This model follows the photo.',
  'The guide says that the camera tilts 120 degrees to both sides. The specifications say 90 degrees down to 15 up, which fits the shape. This copy uses the specifications.',
  'The newer guide confirms a value in the camera menu by pushing the joystick to the left, the first edition by pushing it to the right. This copy uses right.',
  'The guide does not picture the smaller pages of the camera menu, such as INTERFACE SET and PRESET SETUP. They are described in words.',
  'The guide does not show how a value changes on the screen. Here you push right, change it with up and down, and push right again.',
  'In the web page pictures the camera has the name zoom-p100. They come from another BirdDog camera.',
  'Two editions of the guide give a different first network address: 192.168.0.13 in the first, 192.168.100.100 in the newer one.',
  'The guide describes the tabs for camera control and white balance on the web page but does not picture them.',
  'The picture in the copy is a practice pattern. Most settings do not change it.'
 ],
 build: k => SD500(k, { words: w => { w('NDI', 10.3, 219, 100.2, { N: .86, D: .82, I: .4 }, .08, '#8b9094'); w('BirdDog', 11.8, 153, 105.2, { B: .84, i: .36, r: .5, d: .8, D: .88, o: .8, g: .8 }, 0, '#1ba84a'); } })
}); }
