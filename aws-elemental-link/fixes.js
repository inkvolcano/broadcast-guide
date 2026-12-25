/* Problem solver: the maker's own fixes, from the manual. Made from fixes-source/ by the thread "Add problem solver to site". Do not edit here. */
Fixes({"checked": "24 Dec 2026", "man": [["AWS Elemental Link UHD Specification Sheet (PDF)", "https://elemental-activations-hw-spec-sheets.s3.amazonaws.com/AWS+Elemental+Link+UHD+Specification+Sheet.pdf", "18 July 2025"]], "items": [
{"id": "f1", "n": "The Online light flashes red", "p": [4], "do": [["The network gives no gateway", "Check the router and the IP settings."]], "k": "LED, DHCP, network"},
{"id": "f2", "n": "The Online light is solid red", "p": [4], "do": [["There is no internet connection", "Check the network and firewall."]], "k": "LED, offline"},
{"id": "f3", "n": "The Online light flashes purple", "p": [4], "do": [["There is internet, but port 123 is closed", "Open port 123 in the firewall."]], "k": "LED, NTP, firewall"},
{"id": "f4", "n": "The AWS Link light is red", "p": [4], "do": [["The device cannot connect to AWS", "Check the internet connection and the firewall."]], "k": "LED, cloud"},
{"id": "f5", "n": "The Streaming light is red", "p": [4], "do": [["There is no locked video signal", "Check the SDI or HDMI source and its format."]], "k": "LED, no video"},
{"id": "f6", "n": "The Streaming light flashes purple", "p": [4], "do": [["You are live without a good video signal", "Check the source and cable now."]], "k": "LED, no input, on air"},
{"id": "f7", "n": "You have forgotten the password or IP setting", "p": [4], "do": [["", "Hold the settings button: 5 seconds for DHCP, 10 seconds for a static IP, 15 seconds for the default password. Let go after one, two or three blinks."]], "k": "reset, lost password"}]});
