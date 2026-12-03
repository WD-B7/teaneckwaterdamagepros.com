(function(){
  var hd=document.querySelector('.hd');
  var mb=document.querySelector('[data-menu]');
  if(mb&&hd){mb.addEventListener('click',function(){var o=hd.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');});}
  var dd=document.querySelector('[data-drop]');
  if(dd){
    var li=dd.parentNode;
    dd.addEventListener('click',function(e){e.stopPropagation();var o=li.classList.toggle('open');dd.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('click',function(e){if(!li.contains(e.target)){li.classList.remove('open');dd.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){li.classList.remove('open');dd.setAttribute('aria-expanded','false');}});
  }
})();
