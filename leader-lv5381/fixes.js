/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "25 Dec 2026", "man": [["LV 5381 Instruction Manual", "https://www.leader.co.jp/uploads/2018/03/lv5381_e_5_20.pdf", "March 2013, Ver. 5 for firmware 2.0, 224 pages"]], "items": [
{"id": "f1", "n": "NO SIGNAL", "msg": 1, "p": [172], "do": [["There is no SDI signal", "Check the cable and the source."], ["The signal is weak or has a lot of jitter", ""]], "k": "no picture"},
{"id": "f2", "n": "CRC or EDH errors", "msg": 1, "p": [172], "do": [["The signal has errors: CRC for HD, EDH for SD", ""]], "k": "sdi cable error count"},
{"id": "f3", "n": "GAMUT, COMP GAMUT or LUMA errors", "msg": 1, "p": [173], "do": [["The picture goes past the levels that are set", "Check the levels in ERROR CONFIG."]], "k": "error count"},
{"id": "f4", "n": "The keys do nothing", "p": [43], "do": [["The key lock is on", "Hold SYS for 2 seconds or more."]], "k": "locked keylock"},
{"id": "f5", "n": "System reconfiguration.", "msg": 1, "p": [48], "do": [["The LV 5381 is switching to another link format", ""]], "k": "message"}]});
