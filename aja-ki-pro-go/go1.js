// What is different on the first Ki Pro GO. The rest of the working panel is ../aja-ki-pro-go2/gosim.js.
// The manual has no codec setting (H.264 only) and no Record Type (always .mp4), p. 38 to 40 and 57.
var GO_NAME='GO';
GoSim=class extends GoSim{val(id){return id=='29.1'?'mp4':super.val(id)}};
GO_TASKS.forEach(t=>t.p=(''+t.p).replace(/\d+/g,n=>+n+1)); // the pages of this manual are one further
