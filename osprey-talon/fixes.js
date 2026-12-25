/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Osprey Talon User Guide (PDF)", "https://www.markertek.com/Attachments/Manuals/Osprey/96-02011-Manual.pdf", "25 April 2018"]], "items": [
{"id": "f1", "n": "You can't find the Talon on the network", "p": [52], "do": [["", "Check that the computer with BOSS is in the same subnet or VLAN."], ["The firewall blocks BOSS", "Allow broadcast traffic for BOSS on port 10024."], ["Network Discovery is off in Windows", "Switch it on."]], "k": "locate connect"},
{"id": "f2", "n": "The Talon has a wrong fixed IP address and its web page can't be opened", "p": [52], "do": [["", "In BOSS, click the icon left of the Talon and choose Set IP to give it a temporary address. Then correct the IP settings on its web page before you restart it."]], "k": "network"},
{"id": "f3", "n": "The closed captions can't be read", "p": [57], "do": [["", "Set the Frame Rate divider to 1."]], "k": "subtitles"},
{"id": "f4", "n": "The web page does not load properly", "p": [57], "do": [["", "Open the IP address in another browser."], ["", "Clear the cache of the browser."], ["", "Open the page by clicking the system in BOSS."]], "k": "gui"},
{"id": "f5", "n": "The web page does not react after an upgrade", "p": [57], "do": [["", "Do a clear configuration/system from BOSS. This erases the settings."]], "k": "firmware"},
{"id": "f6", "n": "Bad destination", "msg": 1, "p": [57], "do": [["The address of the stream is wrong", "Check the URL."]], "k": "start encoder error"},
{"id": "f7", "n": "The output is grey or blue", "p": [57], "do": [["Grey: no SDI input signal. Blue: no HDMI input signal", "Check the source."]], "k": "no picture screen"},
{"id": "f8", "n": "The encoder shows \"polling\"", "p": [57], "do": [["No valid signal is connected", "Check the source."]], "k": "no picture"},
{"id": "f9", "n": "No video when you stream to Wowza or Akamai", "p": [57], "do": [["", "Set Frame Align to False, and then back to True."]], "k": "no picture cdn"},
{"id": "f10", "n": "The upgrade does not succeed", "p": [57], "do": [["", "Use a 2 GB USB stick, or upgrade in the web page if that is available."]], "k": "firmware"}]});
