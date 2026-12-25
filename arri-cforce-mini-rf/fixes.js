/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["cforce mini RF user manual (PDF)", "https://www.arri.com/resource/blob/77686/2795567b67e8795f1fb9051eedf1d667/cforce-mini-rf-manual-data.pdf", ""]], "items": [
{"id": "f1", "n": "The upper light of the motor flashes green and red", "p": [18], "do": [["No device that controls the motor is found", "Turn on the hand unit or controller and check the connection."]], "k": "LED, idle, no master"},
{"id": "f2", "n": "The upper light of the motor flashes green and yellow", "p": [18], "do": [["The motor must be calibrated", "Calibrate it."]], "k": "LED, calibration"},
{"id": "f3", "n": "The upper light of the motor is solid yellow", "p": [18], "do": [["The calibration took too long and stopped", "Calibrate again."]], "k": "LED, timeout"},
{"id": "f4", "n": "The upper light of the motor is solid red", "p": [18], "do": [["The power supply gives less than 10 V", "Use a better power source."]], "k": "LED, low voltage"},
{"id": "f5", "n": "The lower light of the motor flashes yellow and red", "p": [18], "do": [["Another device already uses this radio channel", "Choose another channel."]], "k": "LED, radio, interference"},
{"id": "f6", "n": "The lower light of the motor is solid red", "p": [18], "do": [["The motor is still starting, or it has a fault", "Wait. If it stays red, contact ARRI service."]], "k": "LED, hardware fault"}]});
