/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'ipad',n:'Older iPad Pro gives green lines or a distorted picture',who:'maker',now:'part',
 what:'Roland describes this for the V-8HD and many of its other switchers.',
 fix:'On the iPad, open Settings, Display and Brightness, Roland, and switch on Allow Display Mode Changes. Plug the cable in again. If needed, set the EDID of the switcher to 1080P.',
 src:[['Roland Support','https://support.roland.com/hc/en-us/articles/360048249012-Roland-Switchers-How-to-Fix-Distorted-iPad-Pro-Input']]},
{id:'hdmi-in',n:'Some cameras give no picture on HDMI 1 to 6',who:'maker',now:'fixed',ver:'Before versions 2.02 and 2.03',
 what:'Certain equipment was not accepted. Some cameras at 1080/24p also gave no picture.',
 fix:'Update to 2.03 or later.',
 src:[['Roland update history','https://proav.roland.com/de/support/by_product/v-8hd/updates_drivers/14fa33c1-c7c1-49e8-a23f-a3d0bf64277d/']]},
{id:'dvi-display',n:'No picture on an older display',who:'maker',now:'part',
 what:'An older screen may not accept the HDMI signal of Output 1.',
 fix:'In menu 2, Video Output, set Output 1 to DVI-D. That signal has no sound. Roland also suggests switching HDCP off.',
 src:[['Roland Support','https://support.roland.com/hc/en-us/articles/11270244543771-V-8HD-Troubleshooting-HDMI-Output']]},
{id:'macro-still',n:'Changing a still picture from a macro fails',who:'maker',now:'fixed',ver:'Before version 3.11',
 what:'Giving an input the still pictures 1 to 8 did not work when the macro also used AUX SELECT.',
 fix:'Update to 3.11 or later.',
 src:[['Roland update history','https://proav.roland.com/de/support/by_product/v-8hd/updates_drivers/14fa33c1-c7c1-49e8-a23f-a3d0bf64277d/']]}
]});
