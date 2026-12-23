/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'mixed-codecs',n:'Visible disturbance between H.264 and H.265 clips',who:'maker',now:'design',ver:'Firmware 5.0',c:'play',
 what:'Clips of the same type play back to back without a gap. When an H.264 clip follows an H.265 clip, or the other way round, AJA says there is a visible disturbance at the cut, because the decoder has to adjust.',
 fix:'AJA advises against playing a mix of both types back to back on air.',
 src:[['AJA release notes, version 5.0','https://www.aja.com/pdf/2024/AJA_Ki_Pro_GO_Family_ReleaseNotes_v5.0.pdf']]},
{id:'b-frames',n:'Fewer B-frames than you set in 10-bit 4:2:2',who:'maker',now:'design',ver:'Firmware 5.0',c:'rec',
 what:'In 10-bit 4:2:2 the recorder uses at most 1 B-frame with H.265 and none with H.264. If you set more, it shows a warning and still records, with the lower number.',
 src:[['AJA release notes, version 5.0','https://www.aja.com/pdf/2024/AJA_Ki_Pro_GO_Family_ReleaseNotes_v5.0.pdf']]},
{id:'web-page-drops',n:'The web page can lose its connection after an update',who:'maker',now:'part',ver:'Firmware 5.0',c:'lan',
 what:'After a firmware update the web browser may lose its connection to the recorder.',
 fix:'Refresh the page in the browser.',
 src:[['AJA release notes, version 5.0','https://www.aja.com/pdf/2024/AJA_Ki_Pro_GO_Family_ReleaseNotes_v5.0.pdf']]}
]});
