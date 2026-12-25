/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Makito X4 Encoder User’s Guide (PDF)", "https://docs.orbitalconnect.com/files/haivision-s-mx4e-sdi1-uhd-makito-x4-sdi-encoder-appliance-single-channel-user-s.pdf", "HVS-ID-UG-MX4E-14 Issue 01, 28 February 2024"]], "items": [
{"id": "f1", "n": "An SDI light is orange", "p": [28], "do": [["The encoder is still starting, or it finds no valid video on that input", "Check the SDI source and the cable."]], "k": "led no picture amber"},
{"id": "f2", "n": "The STATUS light flashes green fast", "p": [28], "do": [["If nobody presses the Reset button, there is a power fault", ""]], "k": "led"},
{"id": "f3", "n": "The STATUS light is off", "p": [28], "do": [["There is no power", "Check the power supply."]], "k": "led dead"},
{"id": "f4", "n": "The LINK light is off", "p": [27], "do": [["The network cable is not connected", "Check the cable."]], "k": "led ethernet"},
{"id": "f5", "n": "The encoder has a problem and does not react normally", "p": [31], "do": [["", "Do a system reset with the Reset button."]], "k": "reboot hangs"},
{"id": "f6", "n": "The video does not play in Milestone XProtect", "p": [154], "do": [["The firewall on the PC may block it", "Switch it off completely as a test. If that works, ask your administrator to allow the stream."]], "k": "no picture onvif"}]});
