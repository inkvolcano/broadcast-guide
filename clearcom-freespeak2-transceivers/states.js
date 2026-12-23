/* What the lights mean. t: [LED 1, LED 2] for the IP model, [data light, power light] for the others. b: blinks. Sources: Eclipse user guide PUB-00064C (p. 59, 75, 80), Base II user guide (p. 33, 42), IP quick start guide (p. 2, 4). */
const AMB='#ffa526',PWR={tc19:'#35d95a',tc24:'#3b7dff'};
const TS={
 e1:[
  {id:'off',n:'No power',t:[0,0],d:'Both lights are off. Connect the data cable or the power supply.',p:80},
  {id:'nodata',n:'Power, no data yet',t:[0,1],d:'The power light is on: green on the 1.9 GHz model, blue on the 2.4 GHz model. The amber light is off, so there is no data connection.',p:80},
  {id:'data',n:'Data, waiting for sync',t:[1,1],b:1,d:'The amber light flashes. There is a data connection, but no radio (DECT) sync yet.',p:80},
  {id:'ready',n:'Ready',t:[1,1],d:'The amber light is steady. The transceiver works and beltpacks can connect.',p:80},
  {id:'alone',n:'Standalone, open for pairing',t:[1,1],b:1,d:'The amber light keeps flashing. A beltpack can pair with this transceiver without a base station, to test the coverage.',p:'42 (Base II)'}],
 ip:[
  {id:'noip',n:'No data connection',t:['#ffffff',0],b:1,d:'LED 1 flashes white. The transceiver has no network connection yet. At start-up this takes about 30 seconds.',p:59},
  {id:'ptp',n:'Locking to the network clock',t:['#a050ff',0],b:1,d:'LED 1 flashes purple. The transceiver waits for the network clock (PTP). This can take up to 3 minutes.',p:59},
  {id:'sync',n:'Waiting for radio sync',t:[AMB,0],b:1,d:'LED 1 flashes amber. The clock is locked and the transceiver waits for radio (DECT) sync, about 10 seconds.',p:59},
  {id:'ready',n:'Ready',t:[AMB,0],d:'LED 1 is steady amber. Beltpacks can connect.',p:59},
  {id:'entered',n:'Standalone mode started',t:[AMB,AMB],d:'Both lights are steady amber. The transceiver has entered standalone mode: let go of the Mode button. Wait 2 to 3 minutes.',p:[59,62]},
  {id:'alone',n:'Standalone mode, ready',t:[AMB,AMB],b2:1,d:'LED 2 gives a double flash and LED 1 is steady. Two beltpacks can now connect and talk to each other.',p:[59,62]},
  {id:'hot',n:'Too hot',t:['#ff3a2c',0],b:1,d:'LED 1 flashes red twice a second. The inside has reached 60 °C. Check the fans and the filters.',p:59},
  {id:'fan',n:'Fan fault',t:['#ff3a2c',0],b:2,d:'LED 1 flashes red four times a second. A fan has failed.',p:59},
  {id:'cold',n:'Too cold',t:['#7fd0ff',0],b:1,d:'LED 1 flashes light blue. The transceiver is too cold.',p:59},
  {id:'test',n:'Self-test failed',t:[0,'#ff3a2c'],b:1,d:'LED 2 flashes red. The test at power-on has failed.',p:59},
  {id:'updok',n:'Update file found',t:['#7fd0ff','#7fd0ff'],b:3,d:'Both lights flash light blue once a second, for 5 seconds. The USB stick with the update is accepted.',p:75},
  {id:'upderr',n:'Update error',t:['#ff3a2c','#ff3a2c'],d:'Both lights are steady red. Something went wrong during the update.',p:75}]};
/* Mode button of the IP model: how long you hold it, and the colour of LED 2 */
const HOLD=[[3,'#ffffff','white'],[6,'#35d95a','green'],[9,AMB,'amber'],[12,'#ff3a2c','red']];
