/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["UHL-43 Operation Manual (PDF)", "https://www.ikegami.com/dl/_en/29161198c249f4df4183c5d43209ba95", "2005 version 1"]], "items": [
{"id": "f1", "n": "VOLTAGE warning (V blinking, STATUS lamp red)", "msg": 1, "p": [54], "do": [["The supply voltage is at or below the set value", "Check the power supply. The limit is set with \"BATT WARN VOLT\" in the menu."]], "k": "power, battery"},
{"id": "f2", "n": "TEMP!! (blinking, STATUS lamp red)", "msg": 1, "p": [54], "do": [["It is too hot inside the camera", ""]], "k": "overheating"},
{"id": "f3", "n": "FAN!! (blinking, STATUS lamp red)", "msg": 1, "p": [54], "do": [["The fan has stopped", ""]], "k": "overheating"},
{"id": "f4", "n": "MEM BATT WARN (blinks for a few seconds at power on)", "msg": 1, "p": [54], "do": [["The voltage of the memory battery is low", ""]], "k": "battery"},
{"id": "f5", "n": "The camera does not turn on, although power and connections are fine", "p": [56], "do": [["The fuse may be blown", "Turn the AC adapter off, unplug the DC cable and replace the 15 A fuse behind the blank panel. The manual gives the type."]], "k": "power"},
{"id": "f6", "n": "NO DEVICE", "msg": 1, "p": [51], "do": [["There is no USB memory in the camera", "Insert a USB memory."]], "k": "usb"},
{"id": "f7", "n": "No related data found. / Writing error. / Reading error", "msg": 1, "p": [51], "do": [["Saving or loading on the USB memory failed", ""]], "k": "usb"}]});
