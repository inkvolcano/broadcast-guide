/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'srt-security',n:'Two critical security holes in SRT',who:'maker',now:'fixed',ver:'Before firmware 4.23.4 or 4.24.0_rc9',
 what:'Two critical security holes were found in the SRT software library, in all its versions before 1.5.6. Intinor built the repaired library into its firmware and recommends upgrading all units.',
 fix:'Upgrade to 4.23.4 or 4.24.0_rc9.',
 src:[['Intinor, Direkt release history','https://intinor.com/direkt-release-history/'],['Intinor, firmware 4.23.4','https://intinor.com/new-stable-4-23-0/']]},
{id:'tls-expired',n:'Built-in security certificate ran out on 5 April 2026',who:'maker',now:'fixed',ver:'Before firmware 4.23.2',
 what:'Intinor announced that the certificate used by Direkt units would expire on this date. It says this mainly affects other software that controls the unit through its local API. Access through ISS or remote IDM is not affected.',
 fix:'Upgrade to 4.23.2 or later. The unit then makes a new certificate of its own when it starts.',
 src:[['Intinor, Direkt release history','https://intinor.com/direkt-release-history/']]},
{id:'browser-warning',n:'Browser warning or refused FTP after the update',who:'maker',now:'design',ver:'Firmware 4.23.2 and later',
 what:'Because of the new certificate, the browser will likely show a security warning once when you open the local web page. FTP programs that are set to check certificates will fail to connect.',
 src:[['Intinor, Direkt release history','https://intinor.com/direkt-release-history/']]}
]});
