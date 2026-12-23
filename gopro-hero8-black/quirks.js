/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var N=['Newschoolers forum, January 2021','https://www.newschoolers.com/forum/amp/922278'],
B=['Best Buy, buyer reviews of the HERO8 Black','https://www.bestbuy.com/site/reviews/gopro-hero8-black-4k-waterproof-action-camera/6485762'],
P=['Personal View forum, HERO8 topic','https://personal-view.com/talks/discussion/comment/268511'];
Quirks({checked:'23 Dec 2026',items:[
{id:'cold-battery',n:'Battery dies fast in the cold',who:'several',now:'open',ver:'Winter sports, January 2021',
 what:'Two users say the camera went off early while they were out in the cold. One says that it happened after one ski run almost every time.',src:[N]},
{id:'cold-250',n:'Worse in the cold with firmware 2.50',who:'single',now:'open',ver:'Firmware 2.50',
 what:'One user tested the camera in a freezer. It went off within 4 seconds on 2.50, but worked as expected on 1.60 and 2.00. GoPro\'s later version 2.51 only lists general bug fixes.',src:[N]},
{id:'battery-short',n:'Short battery life',who:'several',now:'open',ver:'Firmware not given',
 what:'Several buyers say the battery does not last long. The times they give differ a lot, from 3 to 5 minutes up to 35 to 40 minutes.',src:[B]},
{id:'labs-reelsteady',n:'ReelSteady GO and the GoPro Labs firmware',who:'single',now:'open',ver:'GoPro Labs firmware, version not given',
 what:'One user says that ReelSteady GO no longer recognised the data in the clips after they installed the Labs firmware.',src:[P]}
]});
})();
