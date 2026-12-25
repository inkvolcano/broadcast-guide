# How the guides are built

## First rule: facts only
- A guide holds only what an official source states or shows. No guessed positions, values, options, steps, wording on labels, or screens.
- **Screens, menus and panel layouts** are drawn only when an official source shows that same screen or panel. Otherwise list the documented items in plain text and say that the layout is not documented.
- **Parts** whose place on the device is not shown by an official source are listed in text, not placed on the 3D model.
- **Values**: a start value or range that the source does not give stays blank. No examples that look real, also not on the screens of the 3D model.
- Before you publish, open the source page for every screen, value and position you draw. If you cannot point to it, take it out.

`ursa-broadcast-g2/` is the example to copy.
A guide keeps its own files in its own `<device>/` folder. Shared code goes in `kit/`.

## Files
    broadcast-guide/
      kit/kit.js, kit/kit.css      shared viewer, panel, search, menu reference (do not fork)
      <device>/index.html          tiny page: loads three.js, kit, device.js
      <device>/device.js           all content + the 3D model, one call: Guide({...})
      <device>/menu.html           optional working menu simulator, shown in an iframe
Plain scripts, no bundler. When published, `kit/` sits next to `index.html`.

## Put your device in the one site (do this for every device)

Every folder with a `site.json` goes in at each build. Add `site.json` last, when the guide is finished.
All guides are shown together in one site, with browsing by manufacturer and type and one search over every control. A guide joins by having a `site.json` in its own folder. Nothing else has to be edited.

    broadcast-guide/<device>/site.json
    { "name": "Sony HDC-3100", "maker": "Sony", "type": "camera" }

- `name`: the name on the card, with the maker's name in front. `maker`: spelled the same on all devices of that maker.
- `type`: one of `camera`, `lens` (lenses, zoom and focus demands, lens control), `support` (tripods, fluid heads, pedestals, gimbals, sliders, robotics), `prompter`, `switcher`, `panel` (control panels), `recorder`, `router`, `converter`, `audio` (mixers, stage boxes, audio monitors), `wireless` (wireless microphones, in-ear monitoring and their receivers), `intercom`, `monitor`, `measure` (waveform monitors, rasterizers, test gear), `streaming` (encoders, decoders, streaming), `link` (bonded links, wireless video), `graphics`, `accessory` (only when nothing else fits). The list is in `site/build.cjs`. Older guides with the wrong type are put right in `site/types.json`, so you do not have to change them.
- `class` (optional): `"class": "consumer"` for consumer devices such as DJI Osmo, GoPro and Insta360. They get their own section, apart from the broadcast gear. Leave it out for broadcast gear. `type` stays the normal type, such as `camera`.
- `view` (optional): id of the view in `views` that makes the best picture for the card. Default: the first view.
- One guide with variants inside (`models:[...]` in Guide()) is one `site.json`. All its models are found by search.
- A folder with several pages uses a list, one card per family: `[{ "id":"atem-mini", "name":"...", "maker":"...", "type":"switcher", "pages":[["mini","ATEM Mini"],["mini-pro","ATEM Mini Pro"]] }]`. Each page is a subfolder with its own index.html. See `atem/site.json`.
- Folder names: small letters, digits and hyphens. New folders start with the maker, such as `canon-xf605`. The folder name is the address inside the site, so do not rename it later.
- Load the kit as `../kit/` (or `../../kit/`) and keep everything the guide needs in its own folder or in another guide's folder. No absolute paths and no links to other pages in the site.
- Do not add your own navigation bar: the site puts one above every guide.

## Search by task ("I want to lower gain")
Every guide in the site can be searched by what someone wants to do, in English or Dutch. This works by itself from your controls and menu settings: `kit/ask.js` knows the everyday words and finds the control or setting. It never adds advice of its own. If the guide has nothing, the search says so. Do not load `kit/ask.js` yourself, the site does that.

What you can do to make it better, only from the manual:
- Give a control `pos` rows that say which way does what, such as `['Push down','1/3 stop less']`. When someone wants less gain, the search shows that row. Use words like raises, lowers, opens, closes, more, less.
- Put other names for a control in `k`, such as `k:'sensitivity brightness'`. This is only for finding it and is not shown.
- Add `tasks` to the Guide call for jobs that take steps the manual describes:

      tasks:[{ n:'Set the white balance automatically',       // starts with a verb
               say:'white card, awb, witbalans',               // optional: other ways to ask, with commas
               steps:['Point the camera at a white card.','Press the WHITE BAL switch down.'],
               c:['wb'],                                       // optional: controls to show on the model
               go:'m|1|0|2',                                   // optional: `go` of the menu setting to open
               p:[64], m:['g2'] }]                             // manual page, required. m = only these models

  Every step must be in the manual, with its page in `p`. No page means no task. Tasks come first in the results and the first few are offered as buttons in the guide. Five to ten common jobs per device is plenty.
- A new everyday word or complaint that finds nothing? Add it to `kit/ask.js`.

## Names with arrows
The kit draws them by itself on the 3D view: every control in sight gets its `n` at the side, with an arrow to its part. The line leaves the part at 45 degrees and then runs level to the name. The "Names" button turns them on and off, and the choice is remembered. You add nothing for this. What helps: keep `n` short (about 25 letters), give parts that look alike different names, set `n:[x,y,z]` on `k.part` to the side the part faces, and use `at` for the point when the middle of the part is empty. Controls that no longer fit are left out, with a line that says how many. In a script, `__guide.names(false)` turns the names off and brings the model back to its full size.

## Rules for content
- Every fact comes from the maker's official manual. Every control and menu setting has `p`, the page number(s) in that manual. PDF page must equal the page used in `#page=N`; set `manual.offset` if printed numbers differ.
- The manual link is always visible: header, every control, every setting.
- A control explained by another official document than `manual` gets `ref:{t:'Technical specifications',n:'side view',s:'specifications',u:'https://...'}` (`s` is a short name for the list of controls). The link is shown under the page links, and `p` may then be left out.
- Menus that are screens of tiles (URSA Mini, URSA Cine) use `kit/tiles.js` with `menus.live.tiles`. Its options are at the top of that file; `ursa-cine/screens.js` is an example. Only draw screens the manual pictures. Settings without a picture go to the plain list by themselves.
- Manual not on the maker's own site? Search the internet for it. The maker's own manual found on another site counts. A reseller's or fan's own text does not. The guide then says where the copy comes from and which edition it is: put the edition in `manual.date` and the site in `manual.note` or in the source's name. Try the maker's site first under other names too, such as "Guide" instead of "Manual".
- Explanations in our own words, short. No copied paragraphs, no maker logos or manual figures. Model names in plain text are fine.
- If the manual does not say it, leave it out or list it in `gaps`. Never guess. See the first rule at the top.
- Interface text in English. Printed labels exactly as on the device.

## 3D
- three.js r128 UMD from cdnjs (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`). Orbit, picking and flying are in the kit.
- Models must be very detailed and correct. See the detail standard below. Every control is its own clickable part.
- Axes: x to the right, y up and z towards you when you face the device's main control side. 1 unit is about 3 cm on a camera; pick any scale so the device is roughly 8 to 12 units wide.

### Detail standard
1. **Real size.** Build to the maker's published dimensions. Write the scale (units per mm) in a comment at the top of `build`; overall width, height and depth must match within 2%.
2. **True shape.** Match the outline from front, side, rear and top: steps, slopes, recesses, rounded corners, handles, vents, feet, screws, seams. A plain box is only right for a device that is a plain box.
3. **Every control, connector, light and label in its true place.** Same count, order, spacing and size as the real panel. Measure it from a square-on drawing or photo (pixel position / panel width x real width). Labels use the printed wording. Connectors get the right type, gender and pin count.
4. **Right finish.** Body colour, button colour, lit state, screen content layout.
5. **Sources.** Explanations: only from the manual. Shape only: the maker's dimension drawings, spec page and product photos may fill in what the manual does not show. List them in `sources`. Do not copy the pictures or logos into the page.
6. **Check it.** Render each square-on view next to the maker's picture of the same side, compare, and correct before publishing.
7. **Say what is not verified.** Anything you could not confirm (a hidden side, a depth that no drawing shows) goes in `gaps` in plain words.

Blackmagic pictures: `https://www.blackmagicdesign.com/images/products/...` serves the same files as `images.blackmagicdesign.com`. Tech spec pages list a front photo, a connections photo and a "physical-specifications" drawing with measurements; add `@2x` for the large version.

### The Guide() call
    Guide({
      title, maker, intro, example:'search hint',
      manual:{ url, name, date, size:'130 MB', offset:0 },  sources:[{n,url}],   // sources = extra manuals
      // manual.page: optional p => url, when #page=N does not work. manual.note: replaces the sentence about where page links go.
      // manual.label: optional p => text, only for an official manual that exists as web pages without page numbers. `p` is then a short name such as 'buttons', manual.page gives its address and manual.label its title.
      dist:24, center:[0,0,0], floor:-2.9,                                       // default camera distance, target, ground height
      views:{ left:{ n:'Left', az:0, el:8, d:22, t:[0,0,0] }, ... },             // degrees. az 0 = main side, 90 = seen from +x. First view is the start view
      groups:[{ id, n, zoom:9 }],                                                // zoom = camera distance when a control in it is picked
      controls:[...], menus:{...}, gaps:['...'],
      build(k, modelId){ ... },
      models:[{ id, n, over:{ title, intro, manual, ... } }]                     // optional variants; over replaces any top-level field
    })
- `extras:[{id,n,on:true,slot:'rear',floor:-4.1}]` adds "Attach" buttons for accessories (handle, camera back). In `build`, `k.extra('id', group)` marks what appears, `k.extra('id', group, true)` what disappears while it is on. Extras with the same `slot` replace each other. `x:'id'` on a control or group puts the accessory on when it is picked; `off:'id'` takes it off. `modelNote` replaces the standard line about how exact the model is.
- `m:['id',...]` on a control, group, menu tab, menu item or gap ({t:'text',m:[...]}) limits it to those models. No `m` means all.
- In `build`, make a face with `const f=k.face(null,'left',x,y,z)` (left, right, front, rear, top, bottom). On a face, x is right, y is up, z points out. Add things with `k.put(f, object, x, y, z)`.
- Make a control clickable with `k.part('controlId', object, {press:1})`. The same id may be used on many objects (a row of source buttons is one record). Options: `press` (1 moves in by .06; a number below 1 is the depth for a flat button, in the units of its own group, such as `press:.03`), `turn` (knob), `zoom`, `az`, `el`, `n:[x,y,z]` if the front is not +z.
- Blocks: k.box rbox plate frame cyl ring loft text screen btn knob wheel slide lever screw bnc xlr jack usbc port round. Anything three.js goes too: `k.T` is THREE.
- `k.screen(w,h,px,draw)`: `draw(ctx,w,h,state)` runs again when the simulator posts `{sim:{state}}`.
- More blocks: `k.cable(points,r)`, `k.tube(r0,r1,ri,h,m)` (hollow round tube), dsub, rj45. `k.loft(rings,m,open)`: a third argument leaves the first cap off.
- The same control id may be registered with several parts, such as one lens mount per accessory; the part that is showing is used.
- More `k.part` options: `at:[x,y,z]` puts the label on that point of the part (for cables), `xray:1` shows a picked part through whatever covers it.
- `off:'id'` or `off:['a','b']` works on controls and groups. `over.controls` in a model replaces its controls.
- `try` can start with a device prefix, `device!action`, when a page has several simulators. The simulator opens on its base screen with `menu.html#base` in menu.html.
- On a page without a simulator, a control with `go` shows "Show the setting", which jumps to the menu item with the same `go`.
- Simulator bridge: the page posts `{guide:{act:'...'}}` or `{guide:{go:'...'}}` to the iframe; the iframe posts `{sim:{h:height,state:{...}}}` back.
- Pages two folders deep are fine: load `../../kit/`. index.html is only: fonts, kit.css, `<div id="app">`, three.js, kit.js, device.js. Copy `ursa-broadcast-g2/index.html` when it is there.

## Control record
    { id:'pgm', n:'Program button', label:'PGM', g:'door',        // g = group id
      what:'What it does, one or two sentences.',
      use:'When you use it / how.',                                // optional
      pos:[['Press and hold','Shows the program feed'],...],       // positions or gestures, optional
      spec:[['Connector','BNC, 12G-SDI']],                         // optional
      warn:'Common mistake the manual warns about.',               // optional
      p:[67,70],                                                   // manual pages, required
      k:'extra search words',                                      // optional
      try:[['Press','hw:rec']],                                    // optional: buttons that operate the simulator
      go:'m|3|2|0|ref' }                                           // optional jump into the menu simulator

## Menu record
    menus:{ frame:'menu.html', tabs:[ { n:'Record', p:96, items:[
      { n:'Codec', at:'page 1', what:'...', opts:'A, B, C', p:97, go:'m|0|0|0|codec' } ] } ] }

## Working menu
Where the maker documents a device's menus, the guide has a working copy, with each setting explained and linked to its page. Where it does not, say so in `gaps`. A guide with its own `menu.html` or own simulator follows the same rules.

1. Say what the source shows. This decides what the kit draws:
   - `live:{ skin:'touch', layout:[29,31] }`: `layout` = the page(s) with an official picture of the menu **that you have looked at and that the skin matches** (same tabs, rows, order, controls). Draws the screen.
   - `live:{ order:[99] }`: the source gives the tabs, settings and options, but the screen looks different from the kit's rows. Draws a plain form that says it is not a picture of the screen.
   - Neither: the kit draws nothing and says the layout is not drawn. The setting list stays.
   - `skin`: `touch`, `lcd` or `osd`. `side:[svg,...]` puts touch tabs as icons on the left. Is no skin right? Draw the real one with your own code, or use `order`.
   - `keys`, `title`, `hint`, `rows`, `idle`, `keyNote`: only as the source shows them. `idle` text must be on an official picture too. `pic:false` leaves out the camera picture (which is ours, not the maker's).
2. Each item gets `v`, what it can be set to:
   - `v:['A','B','C']` a choice, with only options the source names. `v:'on'` or `v:'off'` a switch. `v:'text:'` a text field. `v:'act:'` with `do:'Format'` a button (a press repeats your `what`). `v:'info:12.4 V'` read only. No `v`: the line only explains.
   - `v:{r:[min,max,step],u:'K'}` a value. **Needs `vp:page`**, the page that gives the range and step. Without `vp` it cannot be changed.
   - `d` start value, **needs `dp:page`**, the page that gives the default or shows this value on the screen. Without `dp` the start is a dash.
   - One setting per line. Pages: `at:'page 2'` or `pg:'Name'`. `home:1`, `bar` and `fx` work as before (`fx`: `iso gain iris shutter nd wb tint zebra zebraLevel peak peakColor false guideOn guide guideOpacity safe safeSize gridOn grid mono bars bright clean`).
- Controls link to it: `go:'iso'` shows "Show in the menu", `try:[['Press','menu']]` runs an action.
- Guides with `menus.live` show "layout is not drawn" until `layout` or `order` is set. Look at the source page first, then set it. Then add `vp` and `dp` where the source has them.
- Examples: `ursa-cine/menus.js` (`order`), `blackmagic-ursa/menus.js` (`layout`, with the values from the pictures in the manual).
- `manual.word:'Datasheet'` changes the word "Manual" in the page links.

## Light and dark, and "Not confirmed" (in the kit since 23 Dec 2026)
- Light and dark work by themselves when you use the kit's CSS variables. The page follows the system, or `data-theme="light"` or `"dark"` on `<html>`. The kit adds a Light/Dark button (`#theme`). Class `in-site` on `<html>` hides it when the site shows the guide. Check both modes before you publish.
- `unsure:['...']` in `Guide()` lists what you had to estimate (depths, shapes no drawing shows). It appears as "Not confirmed" on the 3D stage. `est:'...'` on a control says it at that part. `gaps` stays for what the manual does not say.
- Parts can point the camera: `k.part(id,obj,{zoom,az,el,n,at,xray})`. `n` is the direction the part faces, `at` where the tag goes (both in the coordinates of the parent), `xray` shows it through the body.

## Known quirks (user reports)
Every device gets a section with its quirks, from forums and similar places. This is the one exception to "manuals only", so it has its own section, just above Sources, and says that it does not come from the manual. Do not mix these reports into controls, menus or `gaps`.

- Data: `<device>/quirks.js`. Display: `kit/quirks.js` (it draws the section by itself; device.js does not change).
- Switch it on in index.html, right after kit.js: `<script src="../kit/quirks.js"></script><script src="quirks.js"></script>`. On ATEM pages: `../../kit/quirks.js` and `../quirks.js`.
- `Quirks({ checked:'23 Dec 2026', items:[...] })`. New guide, before the research: `Quirks({ none:'Not researched yet for this device.', items:[] })`. Set `searched:true` after a search that found nothing; only then does an empty list say so. `pages:true` for a folder with one page per model.
- An item: `{ id, n:'Title', m:['model id'], who, now, ver:'Firmware 8.4', what, fix, c:'control id', src:[['Name, date','https://...']] }`. `m` (model ids, or page folders) and `ver`, `fix`, `c` are optional.
  - `who`: `maker` (the maker says so itself), `several`, `single`.
  - `now`: `fixed`, `soon` (fix announced), `part` (workaround reported), `design`, `open`.
- Facts only: every item has a source that was opened and read, with a link to it. The wording does not go further than the source. Nothing from memory, no advice of our own, no user names, no guesses about the cause. Nothing found: leave the list empty and set `searched:true`.
- New device: add the two script tags and the `quirks.js` above.

## Problem solver (the maker's own fixes)
Search by symptom, get the maker's fix. Kept apart from Known quirks, which holds user reports.

- Data: `<device>/fixes.js`. Display and search: `kit/fixes.js`.
- Nothing to add to index.html: the site build adds the script tags when the folder has a fixes.js.
- Only from the troubleshooting, error message, alarm and FAQ parts of the maker's manual, in our own words, each with its PDF page. A manual without such a part gets an empty list, and the guide says so.

## Look
- Colours: colour-bar cyan stage, white panels, near-black ink, tally red only for the selected part and recording. Dark theme is the same at night. All in `kit.css` variables.
- Type: Barlow Semi Condensed 600 for headings, Barlow for text.
- Layout: header with device name and manual link; 3D stage with view buttons; explanation panel on the right (below on phones); then the menus with the simulator beside the setting list; then the full control list; then what the manual does not cover, and sources.
