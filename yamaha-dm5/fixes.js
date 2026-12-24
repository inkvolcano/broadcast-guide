/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["DM5 Series User Guide (PDF)", "https://data.yamaha.com/download/files/3236300", "En A1, 433 pages"]], "items": [
{"id": "f1", "n": "There is no sound", "p": [428], "do": [["The input patch is wrong", "Check the Input Patch screen."], ["[ON] is off, the fader is down or mute is on", "Turn the channel on, raise the fader and check the mute groups."], ["A condenser microphone has no phantom power", "Turn on +48V Active and the +48V button of the input."], ["The gate is too strong", "Check the DYN1 screen."]], "k": "audio, silent"},
{"id": "f2", "n": "The sound is too soft", "p": [428], "do": [["The gain is too low", "Raise it on the INPUT screen."], ["The gate or compressor is too strong", "Check the DYN1 and DYN2 screens."]], "k": "audio, level"},
{"id": "f3", "n": "The sound is distorted", "p": [428], "do": [["The gain or the input level is too high", "Lower the gain or the volume of the source."]], "k": "audio"},
{"id": "f4", "n": "The computer can't connect to the console", "p": [428], "do": [["The subnet masks differ", "Match the IP settings, or use a router with DHCP."]], "k": "network, editor"},
{"id": "f5", "n": "The motor faders are not in the right position", "p": [428], "do": [["", "Calibrate the faders on the MAINTENANCE screen."]]},
{"id": "f6", "n": "Points on the LCD stay on or off", "p": [428], "do": [["This is normal for TFT color LCDs, not a fault", ""]], "k": "pixel"},
{"id": "f7", "n": "Dante Control Communication Error!", "msg": 1, "p": [127], "do": [["Dante Primary and Device Control are in different subnets", "Put them in the same subnet."]], "k": "network"},
{"id": "f8", "n": "Network Address Error! Device Control and Mixer Control", "msg": 1, "p": [127], "do": [["Both are in the same subnet", "Put them in different subnets."]], "k": "network"},
{"id": "f9", "n": "Network Address Error! The entered IP Address", "msg": 1, "p": [127], "do": [["The address is in a subnet that is reserved", "Choose another subnet."]], "k": "network"},
{"id": "f10", "n": "Network Address Error! 192.168.4.xxx", "msg": 1, "p": [127], "do": [["The console uses 192.168.4.xxx itself", "Choose another address."]], "k": "network"}]});
