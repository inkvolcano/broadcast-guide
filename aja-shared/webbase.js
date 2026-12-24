// Shared texts for the web pages of AJA units. FWT is the text of the firmware screen, which is the same in every manual apart from the name.
// [..] = button, ! = first word red, * = yellow note, . = small print
const FWT=(n,link,extra,up='[Browse....]')=>`Upload New Firmware ${up}
${extra?extra+'\n':''}!WARNING: You are uploading new firmware to the ${n}. After the new firmware is uploaded, it will be verified and the version number of the firmware will be displayed.
You will then be asked if the firmware should be committed to internal flash memory.
After the firmware has been committed to flash, you will be asked to confirm a reboot of the ${n}. Note: Your settings and configuration will remain as they are now.
Upon confirming a reboot, you will be redirected to the front page of the web UI and when the new software is up and running, this web UI will start working again. The progress meter on this web page should keep you informed of the progress.
Note: Current and past releases of ${n} software are available on the World Wide Web from AJA's website. To get the software, point your browser to: ${link||n+' Update Page'}`;
