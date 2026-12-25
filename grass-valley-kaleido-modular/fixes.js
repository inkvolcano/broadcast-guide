/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Kaleido-Modular-X Hardware Description & Installation Manual", "https://cdn-docs.av-iq.com/other/Kaleido-Modular-X_Manual.pdf", "M933-9802-105, 16 December 2014"]], "items": [
{"id": "f1", "n": "The status light of a card blinks red", "p": [38], "do": [["A fan has failed, or there is no rear panel for this card (it may be in the wrong slot)", "Check both."]], "k": "led"},
{"id": "f2", "n": "The status light of a card stays red", "p": [38], "do": [["The card is starting or an update runs, which can take 10 minutes", "Look at the card status on the control panel of the frame. Don't take the card out during an update."]], "k": "led firmware"},
{"id": "f3", "n": "The status light of a card blinks orange", "p": [38], "do": [["The card is starting, or it is chosen for local control. This is normal", ""]], "k": "led"},
{"id": "f4", "n": "The power light of a card is off", "p": [39], "do": [["The 1.8 V or 3.3 V power on the card has failed", ""]], "k": "led dead"},
{"id": "f5", "n": "The light of an SDI input or the REF light is red", "p": [39], "do": [["There is no signal", "Check the source or the reference, and the cable."]], "k": "no signal led genlock"},
{"id": "f6", "n": "Boot status light 1 blinks orange", "p": [39], "do": [["There is an error, or no connection with an output card", ""]], "k": "led"}]});
