/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["Manual: V-Series Panels user guide, 399G301B (PDF)", "https://www.clearcom.com/DownloadCenter/manuals/EclipseHX_v12/V-Series_Panels_User_Guide-399G301B.pdf", ""]], "items": [
{"id": "f1", "n": "Network not connected", "msg": 1, "p": [149], "do": [["The LAN cable is not in, or no DHCP server was found", "Check the cable and the DHCP server."]], "k": "ivc"},
{"id": "f2", "n": "IVC Server not found", "msg": 1, "p": [149], "do": [["The login server can't be reached or does not run", ""]], "k": "ivc, network"},
{"id": "f3", "n": "Login USER xyz denied", "msg": 1, "p": [149], "do": [["The login server found no online IVC card for the panel", ""]], "k": "ivc"},
{"id": "f4", "n": "Err 1:0 Check User ID", "msg": 1, "p": [150], "do": [["The name or password is not valid", "Correct the login."]], "k": "ivc, password"},
{"id": "f5", "n": "Err 4:0 Media busy", "msg": 1, "p": [150], "do": [["The system is busy and tries again soon", ""]], "k": "ivc"},
{"id": "f6", "n": "Err 8:0 Connection lost", "msg": 1, "p": [150], "do": [["The connection to the IVC was lost", ""]], "k": "ivc"},
{"id": "f7", "n": "Err 6:3 Remote cleared call / Err 6:4 Remote refused call", "msg": 1, "p": [150], "do": [["The IVC-32 card ended or refused the call", ""]], "k": "ivc"},
{"id": "f8", "n": "Err 6:5 Remote ans. timeout / Err 6:6 Remote stopped", "msg": 1, "p": [150], "do": [["The IVC-32 card does not answer in time, or has stopped responding", ""]], "k": "ivc"},
{"id": "f9", "n": "Panel Offline / Unable to Supervise", "msg": 1, "p": [143], "do": [["The panel you want to supervise is offline, or it is an invalid port or panel type", ""]], "k": "supervise"}]});
