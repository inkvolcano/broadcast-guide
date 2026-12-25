/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["LV 5770A Instruction Manual, main unit", "https://www.leader.co.jp/uploads/2022/12/lv5770a_e_5_25.pdf", "November 2022, Ver. 5 (firmware 2.5), 212 pages"]], "items": [
{"id": "f1", "n": "FAN ALARM", "msg": 1, "p": [62], "do": [["There is a problem with the fan", "Contact Leader."]], "k": "overheating"},
{"id": "f2", "n": "OVER HEAT", "msg": 1, "p": [62], "do": [["The inside is much too hot", "Contact Leader."]], "k": "overheating temperature"},
{"id": "f3", "n": "An error shows on the screen after switching", "msg": 1, "p": [61], "do": [["Switching the input or channel can cause errors", ""]], "k": "error indication"},
{"id": "f4", "n": "The keys do nothing", "p": [64], "do": [["The key lock is on", "Hold SYS until the lock is released."]], "k": "locked keylock"},
{"id": "f5", "n": "An error message appears at CAP", "msg": 1, "p": [100], "do": [["Frame capture needs an SDI signal in the waveform, vector or picture display", "Press SDI, then WFM, VECT or PIC, and CAP again. It does not work in the 5 bar display."]], "k": "capture still"},
{"id": "f6", "n": "You can't recall a frame", "p": [104], "do": [["The frame has another format than the input, FORMAT is then red", "Use an input signal in the same format."]], "k": "capture recall"},
{"id": "f7", "n": "TELNET does not work", "p": [116], "do": [["The LV 7770-01 remote controller is in use", ""]], "k": "network remote"}]});
