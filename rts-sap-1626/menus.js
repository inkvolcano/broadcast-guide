/* State of the switches on the SAP-1626 (a) and SAP-612 (b). c = CAMERAS, e = EXTERNAL USER STATIONS, 1 = upper row, 2 = lower row. a = 24 slide switches, t = five termination switches, pushed in or not. */
const SAP={start:id=>id=='b'?{id,a:Array.from({length:24},(_,i)=>i%2?2:1),t:[0,0,0,0,0]}:id=='a'?{id,c1:Array(6).fill(0),c2:Array(6).fill(0),e1:Array(20).fill(0),e2:Array(20).fill(0)}:{id}};
