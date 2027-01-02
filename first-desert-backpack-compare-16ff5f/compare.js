/* Opens the price comparison: on hover with a mouse, on a tap or click, and with the keyboard. A click keeps it open. */
(function(){
  var box=document.getElementById("cmp"),btn=document.getElementById("cmp-btn"),panel=document.getElementById("cmp-panel");
  if(!box||!btn||!panel)return;
  var pinned=false,timer=0,wide=window.matchMedia("(min-width:800px)"),mouse=window.matchMedia("(hover:hover) and (pointer:fine)");
  function set(open){clearTimeout(timer);panel.hidden=!open;btn.setAttribute("aria-expanded",open?"true":"false");if(!open){pinned=false;return}
    /* on a wide screen the overlay opens upwards when there is no room below the button */
    panel.classList.remove("up");var r=btn.getBoundingClientRect(),need=panel.offsetHeight+12;if(wide.matches&&r.bottom+need>innerHeight&&r.top-80>need)panel.classList.add("up")}
  btn.addEventListener("click",function(){if(pinned||(panel.hidden===false&&!mouse.matches)){set(false)}else{set(true);pinned=true}});
  box.addEventListener("pointerenter",function(e){if(e.pointerType!=="mouse"||!wide.matches)return;clearTimeout(timer);timer=setTimeout(function(){if(panel.hidden)set(true)},120)});
  box.addEventListener("pointerleave",function(e){if(e.pointerType!=="mouse"||!wide.matches||pinned)return;clearTimeout(timer);timer=setTimeout(function(){set(false)},250)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden){var inside=box.contains(document.activeElement);set(false);if(inside)btn.focus()}});
  document.addEventListener("pointerdown",function(e){if(wide.matches&&!panel.hidden&&!box.contains(e.target))set(false)});
})();
