/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["Maevex Series User Guide (PDF)", "https://video.matrox.com/wp-content/uploads/2026/08/en_maevex_user_guide.pdf", "Matrox, August 2024"]], "items": [
{"id": "f1", "n": "The light is off", "p": [46], "do": [["The unit gets no power", ""]], "k": "led power dead"},
{"id": "f2", "n": "The light flashes red", "p": [46], "do": [["Encoder: there is no valid audio or video signal", "Check the source and the cable."], ["Decoder: it is not in use", ""]], "k": "led no signal"},
{"id": "f3", "n": "The light is red", "p": [46], "do": [["There is a fatal error", ""]], "k": "led fault"},
{"id": "f4", "n": "The light is amber", "p": [46], "do": [["The unit was set back to the factory settings, or it needs maintenance", ""], ["Flashing: it is being set up or updated", "Wait."]], "k": "led firmware"},
{"id": "f5", "n": "The network light is off", "p": [46], "do": [["There is no network connection, or no data", "Check the network cable."]], "k": "led lan"},
{"id": "f6", "n": "The Maevex is not found on the network", "p": [54, 55], "do": [["The software or firmware is old", "Update PowerStream Plus and the firmware."], ["It is not connected well", "Check the cables and the status lights."], ["Windows Server has the SSDP Discovery service off", "Turn it on."], ["Network discovery and file sharing are off in Windows", "Turn them on."], ["A firewall blocks it", "Allow the ports listed in the manual."]], "k": "not discovered detect"},
{"id": "f7", "n": "You can't record to LAN2", "p": [55], "do": [["The recording place has no IP address of its own", "Give it a unique IP address."]], "k": "nas"}]});
