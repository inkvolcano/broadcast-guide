/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:"two-keys",
 n:"Only two of the four channel keys work with a role from the base",
 who:"maker",
 now:"part",
 what:"The HMS-4X base supports only two channels per role. A beltpack that gets its role from that base has two working keys.",
 fix:"Set up the beltpack itself instead of using a role from the base. Clear-Com tested this with firmware 5.3.x and later, and warns that it may not work in every case.",
 src:[["Clear-Com support, HXII-BP-4K product mismatch warning","https://clear-com.atlassian.net/wiki/spaces/SF/pages/4294017025"]]},
{id:"mismatch",
 n:"Beltpack shows a product mismatch warning",
 who:"maker",
 now:"fixed",
 ver:"Before firmware 5.3.x, seen with 5.1.20.0",
 what:"The warning appears in the beltpack window.",
 fix:"Update to 5.3.x or later.",
 c:"lcd",
 src:[["Clear-Com support, HXII-BP-4K product mismatch warning","https://clear-com.atlassian.net/wiki/spaces/SF/pages/4294017025"]]}
]});
