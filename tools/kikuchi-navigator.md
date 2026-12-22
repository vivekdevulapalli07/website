---
layout: page
title: Kikuchi Tilt Navigator
---

Practise navigating a crystal with a double-tilt holder using Kikuchi lines. The viewing screen shows Kikuchi line pairs and spots around the beam; the Kikuchi map beside it shows the bands and zone axes over the holder's ±30° range. Tilt with the sliders, the arrow keys or a click on the map, and use **New target** to practise finding a zone axis by following the bands. The underlying diffraction geometry is covered in the [diffraction-physics chapter](https://github.com/vivekdevulapalli07/tem-teaching/tree/main/02-diffraction-physics) of the TEM course.

<iframe id="kikuchi-frame" src="{{ '/assets/widgets/kikuchi-navigator.html' | relative_url }}" title="Kikuchi tilt navigator" style="width:100%;border:0;height:1400px;display:block" loading="lazy"></iframe>
<script>
(function(){
  var f=document.getElementById('kikuchi-frame');
  function fit(){try{f.style.height=f.contentDocument.documentElement.scrollHeight+'px'}catch(e){}}
  f.addEventListener('load',function(){fit();try{new ResizeObserver(fit).observe(f.contentDocument.body)}catch(e){}});
})();
</script>

<p style="font-size:0.85rem"><a href="{{ '/assets/widgets/kikuchi-navigator.html' | relative_url }}">Open full screen</a></p>
