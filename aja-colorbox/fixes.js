/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["ColorBox manual (PDF)", "https://www.aja.com/support/item-download/9835/AJA_ColorBox_Manual_v3.0.pdf", "version 3.0"]], "items": [
{"id": "f1", "n": "The update failed or the software is damaged", "p": [14], "do": [["", "Hold SELECT on the front for five seconds as you turn the unit on. The STATUS light turns amber."], ["", "Then install the firmware again on the web page. In safeboot there is no picture processing."]], "k": "firmware brick"},
{"id": "f2", "n": "STATUS light red", "msg": 1, "p": [8], "do": [["The unit is too hot, or the fan failed", ""]], "k": "led temperature overheat"},
{"id": "f3", "n": "STATUS light amber", "msg": 1, "p": [8], "do": [["The unit runs the safeboot software", ""]], "k": "led"},
{"id": "f4", "n": "STATUS light purple", "msg": 1, "p": [8], "do": [["The unit is in bypass, so there is no color processing", "Release the SELECT button."]], "k": "led no lut effect"},
{"id": "f5", "n": "The SDI LOCK light is off", "p": [8], "do": [["There is no valid or supported SDI format on the input", ""]], "k": "led no signal picture"}]});
