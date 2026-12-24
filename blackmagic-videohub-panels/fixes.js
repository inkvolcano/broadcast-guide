/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Videohub Hardware Control manual (PDF)", "https://documents.blackmagicdesign.com/UserManuals/VideohubHardwareControl.pdf", ""]], "items": [
{"id": "f1", "n": "The top left button stays pink, or takes minutes to turn red", "msg": 1, "p": [6], "do": [["The panel gets no IP address from the network", "Check the network cables."], ["", "Take the power off the panel and put it back, so that it asks for a new address."]], "k": "led ip dhcp"},
{"id": "f2", "n": "The top left button keeps flashing red", "msg": 1, "p": [6], "do": [["The panel has an IP address, but it controls no Videohub yet", "Choose the Videohub in the setup software."]], "k": "led connect"},
{"id": "f3", "n": "The top left button flashes yellow", "msg": 1, "p": [6], "do": [["The Videohub has older internal software", "Update the Videohub."]], "k": "led firmware"},
{"id": "f4", "n": "A macro button flashes", "msg": 1, "p": [30], "do": [["The macro could not be done", ""]], "k": "led"},
{"id": "f5", "n": "The panel gets no power over the network cable", "p": [5], "do": [["The Ethernet switch has no PoE+", "Use a power cable."]], "k": "power dead"}]});
