/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["SB168-ES owner's manual (PDF)", "https://data.yamaha.com/files/download/other_assets/9/313519/sb168es_en_om_e0.pdf", ""]], "items": [
{"id": "f1", "n": "Setup ID is discontinuous", "msg": 1, "p": [17], "do": [["The Setup IDs are not in sequence", "Set them in order from #1 with the DIP switches. Turn the unit off first."]]},
{"id": "f2", "n": "There are two or more with same Setup ID", "msg": 1, "p": [17], "do": [["Two SB168-ES units have the same ID. Their IN/OUT [TX]/[RX] lamps flash", "Give each unit its own ID. Turn it off before you change the switches."]]},
{"id": "f3", "n": "There are two or more MY16-ES64(s).", "msg": 1, "p": [17], "do": [["Quick Setup works with only one MY16-ES64 card", "Connect just one card to the network."]]},
{"id": "f4", "n": "MY16-ES64 is not found in ES network.", "msg": 1, "p": [17], "do": [["There is no MY16-ES64 card on the network. Quick Setup does not support other EtherSound cards", ""]]},
{"id": "f5", "n": "MY16-ES64 is not Primary Master.", "msg": 1, "p": [17], "do": [["The card is not the primary master of the daisy chain", "Change the connections so that it is."]]},
{"id": "f6", "n": "Setup ID of all SB168-ES is not assigned.", "msg": 1, "p": [17], "do": [["No SB168-ES has a Setup ID", "Set the ID of the connected units with the DIP switches."]]},
{"id": "f7", "n": "MY16-ES64 is not 48kHz. 96kHz is selected.", "msg": 1, "p": [17], "do": [["The SB168-ES does not work at 88.2 or 96 kHz", "Set switch SW2 on the MY16-ES64 card to [48K]."]]},
{"id": "f8", "n": "The power supply was turned off or the cable was disconnected.", "msg": 1, "p": [17], "do": [["A device lost power or its cable during Quick Setup", "Check the power and the cables and run Quick Setup again."]]},
{"id": "f9", "n": "Audio routing locked on device.", "msg": 1, "p": [17], "do": [["Lock Routing is on", "Turn off all Lock Routing settings on the Control page, then run Quick Setup again."]]}]});
