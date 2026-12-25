/* BirdDog A300. The guide text is in ../birddog-a200/guide.js, the 3D model in model.js. */
{ const b = BIRDAGUIDE('a300');
Guide({ ...b,
 dist: 26, center: [3, 0, 0], floor: -11.4,
 views: { main: { n: 'Camera and cable', az: 24, el: 6, d: 25, t: [3.4, -.6, 0] }, front: { n: 'Front', az: 0, el: 0, d: 20, t: [0, 0, 0] }, face: { n: 'Lens and laser', az: 14, el: 4, d: 11, t: [0, 4.2, 0] }, side: { n: 'Side', az: -90, el: 0, d: 20, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 20, t: [0, 0, 0] }, cable: { n: 'Cable', az: 0, el: 0, d: 14, t: [8.4, -7, 0] }, under: { n: 'Underside', az: 0, el: -88, d: 14, t: [0, -7, 0] } },
 modelNote: 'Built from the size drawing on printed page 46 of the guide and the product photos of BirdDog.',
 unsure: ['The drawing in the guide shows two square windows. The photos show two round ones, so the model has round ones, measured in a photo.', 'There is no photo of the rear and the underside. They follow the drawing, and their colour is taken from the front.', 'The tail cable follows a photo in the manual of the Bolin SD500, which has the same twelve plugs. BirdDog draws them only as symbols. The cable is drawn shorter here.', 'The parts behind the glass are simple stand-ins.', 'The bird on the sides is left out.'],
 gaps: [
  'The guide says that the camera tilts 120 degrees to both sides. The specifications say 90 degrees up to 30 down. This copy uses the specifications.',
  'The guide gives two distances for the infrared light: 100 m on page 4, and 1000 to 1500 ft (300 to 450 m) on page 14. The specifications say up to 500 m.',
  'The newer guide confirms a value in the camera menu by pushing the joystick to the left, the first edition by pushing it to the right. This copy uses right.',
  'The guide does not picture the smaller pages of the camera menu, such as INTERFACE SET and PRESET SETUP. They are described in words.',
  'The guide does not show how a value changes on the screen. Here you push right, change it with up and down, and push right again.',
  'The pictures of the web page in the guide come from other BirdDog cameras. They show the names zoom-p100 and birddog-p240w.',
  'The text speaks of a rotary selector for the video format on the back. The A300 has none in the drawings.',
  'The guide describes the tabs for camera control and white balance on the web page but does not picture them.',
  'The picture in the copy is a practice pattern. Most settings do not change it.'
 ],
 build: A300MODEL
}); }
