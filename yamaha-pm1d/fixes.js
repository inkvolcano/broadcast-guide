/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["CS1D Owner's Manual (PDF)", "https://usa.yamaha.com/files/download/other_assets/8/335608/cs1d_en_om_r41.pdf", ""]], "items": [
{"id": "f1", "n": "Couldn't Write File.", "msg": 1, "p": [581], "do": [["A file could not be saved to the USB drive", ""]], "k": "usb, save"},
{"id": "f2", "n": "MIDI: Data Framing Error! / Data Overrun!", "msg": 1, "p": [580], "do": [["A wrong signal comes in at the MIDI input", ""]]},
{"id": "f3", "n": "MIDI: Rx / Tx Buffer Full!", "msg": 1, "p": [580], "do": [["Too much MIDI data comes in or goes out", ""]]},
{"id": "f4", "n": "Sync Error!", "msg": 1, "p": [580], "do": [["The console is not in sync with the signal that is named", "Check the word clock settings."]], "k": "word clock, clicks"},
{"id": "f5", "n": "Wrong Word Clock!", "msg": 1, "p": [580], "do": [["The chosen word clock source is not suitable", "Choose the right source in the WORD CLOCK screen."]], "k": "clock, sync"},
{"id": "f6", "n": "The console does not turn on", "p": [582], "do": [["The POWER switch is off", "Turn it on. If that does not help, contact your Yamaha dealer."]], "k": "power"},
{"id": "f7", "n": "No sound comes in", "p": [582], "do": [["The I/O card is not seated right, or there is no signal", "Check the card and the source."], ["The input is not patched to a channel", "Check the patch."], ["The gain or the EQ attenuator is too low", "Set them right."]], "k": "audio, silent"},
{"id": "f8", "n": "No sound goes out", "p": [582], "do": [["The STEREO channel or the output is off, or the fader is down", "Turn on [ON] and raise the fader."], ["No output port is patched", "Check the output patch."], ["LCR is on with CSR at 1.0", "Check the LCR setting."]], "k": "audio, silent"},
{"id": "f9", "n": "The sound is distorted", "p": [583], "do": [["The word clock is not right", "Check the word clock."], ["The gain, a fader or the EQ gain is too high", "Lower it."]], "k": "audio"},
{"id": "f10", "n": "Sound comes out of an output that is not patched", "p": [583], "do": [["A channel is assigned to direct out or insert out", "Check those assignments."]], "k": "audio"},
{"id": "f11", "n": "The level of a channel goes up and down", "p": [583], "do": [["GATE/COMP is set to ducking", "Change its type."]], "k": "audio"},
{"id": "f12", "n": "The high tones are too weak", "p": [584], "do": [["Emphasis does not match the input signal, or EQ is on", "Check emphasis and EQ."]], "k": "audio"},
{"id": "f13", "n": "MIDI does not work", "p": [583], "do": [["The MIDI PORT, the mode or the channel is wrong", "Set them right on both sides."], ["No event is assigned to the program change", "Assign one."]]}]});
