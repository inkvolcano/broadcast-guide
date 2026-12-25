/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Digital 6000 instruction manual v5.4", "https://assets.sennheiser.com/download/assets/digital-6000_instruction_manual_07_2026_en.pdf/0aa37f1af2f111f0b1be2e4518a8e27d", "July 2026"]], "items": [
{"id": "f1", "n": "No Link", "msg": 1, "p": [71], "do": [["No transmitter is connected", "Check the radio link between the transmitter and this channel."]], "k": "no sound"},
{"id": "f2", "n": "Low Signal", "msg": 1, "p": [71], "do": [["Reception is poor", "Check the link, and change to another frequency if needed."], ["", "Check that the antennas are placed well."]], "k": "range dropouts"},
{"id": "f3", "n": "Low Battery", "msg": 1, "p": [71], "do": [["The transmitter has less than 30 minutes left", "Replace the battery."]], "k": "power"},
{"id": "f4", "n": "Sync Fail / No Frequency", "msg": 1, "p": [71], "do": [["The auto setup finds no more free frequencies in the range of the transmitter", ""]], "k": "synchronize"},
{"id": "f5", "n": "Sync Fail / Frequency Rejected", "msg": 1, "p": [71], "do": [["The transmitter can't work on the frequency of this channel", "Set another frequency in the receiving channel."]], "k": "synchronize"},
{"id": "f6", "n": "Sync Fail / Timeout", "msg": 1, "p": [72], "do": [["The infrared link was not made", "Hold the transmitter correctly in front of the receiver's infrared interface."]], "k": "synchronize"},
{"id": "f7", "n": "Sync Fail / Unsupported Encryption", "msg": 1, "p": [72], "do": [["AES 256 is on, but an SK 9000 or SKM 9000 can't use it", "Use an SK 6000 or SKM 6000 for encryption."]], "k": "synchronize"},
{"id": "f8", "n": "Encryption Error / Sync Needed", "msg": 1, "p": [72], "do": [["AES 256 is on in the receiver, but not yet in the transmitter", "Synchronize the channel and the transmitter."]]},
{"id": "f9", "n": "Clock Error", "msg": 1, "p": [72], "do": [["The word clock is off, or there is no external word clock", "Check the word clock settings."]], "k": "sync dante aes"},
{"id": "f10", "n": "RF Peak", "msg": 1, "p": [72], "do": [["The RF signal is too strong", "Put more distance between the antennas and the receiver."], ["", "Use passive antennas, or lower the gain of active antennas."]], "k": "overload"},
{"id": "f11", "n": "AF Peak", "msg": 1, "p": [73], "do": [["The audio level of the transmitter is too high and may distort", "Lower it in the Gain menu of the transmitter."]], "k": "distortion clip"}]});
