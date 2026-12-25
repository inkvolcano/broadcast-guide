/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Platinum IP3 Frame and Modules Installation and Operation Manual, edition D", "https://archive.org/download/manualzilla-id-5924089/5924089.pdf", "February 2015"]], "items": [
{"id": "f1", "n": "A signal light on a module flashes", "p": [276], "do": [["There is a signal, but the module can't lock to it", "Check the signal."]], "k": "led unstable"},
{"id": "f2", "n": "A signal light on a module is off", "p": [276], "do": [["There is no signal on this input or output", "Check the source and the cable."]], "k": "led no signal"},
{"id": "f3", "n": "The module lights show something strange", "p": [276], "do": [["The module is not fitted well, or is the wrong kind for this slot", "Check that."]], "k": "led"},
{"id": "f4", "n": "ALARM2 on the resource module is red", "p": [43], "do": [["The two resource modules could not synchronize. Blinking amber means that they are busy", ""]], "k": "led backup"},
{"id": "f5", "n": "ALARM1 on the resource module stays amber", "p": [43], "do": [["The module runs in fail-safe mode", ""]], "k": "led"},
{"id": "f6", "n": "The FAN ALM light is on", "p": [54], "do": [["A front or rear fan has a fault", "Check the fan modules."]], "k": "cooling led"},
{"id": "f7", "n": "The PS ALM light is on", "p": [54], "do": [["A power supply has a fault in its 24 V, its 5 V or its fan", "Check it."]], "k": "led psu"},
{"id": "f8", "n": "You want to know what sets off the alarm", "p": [50], "do": [["A lost input or output signal, a power supply or fan fault, a missing front fan module, a hot video crosspoint, or a failed synchronization of the resource modules", ""]], "k": "overheating"}]});
