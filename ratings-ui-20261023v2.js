(function(){
  "use strict";
  var data=window.RADIO_RATINGS,modal,content,closeButton,previousFocus;
  if(!data||!Array.isArray(data.stations))return;
  function esc(value){return String(value==null?"":value).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function label(s){return s.stars===null?(s.kind==="nonmusic"?"非纯音乐":s.kind==="conflict"?"源待核":"待核"):"★ "+Number(s.stars).toFixed(1)+"/5";}
  function badge(index){var s=data.stations[index];if(!s)return "";return '<button type="button" class="rating-open" data-rating="'+index+'" aria-label="'+esc(s.name)+'，'+esc(label(s))+(s.stars===null?'':'，编辑推荐')+'，查看介绍"><span aria-hidden="true">'+esc(label(s))+'</span>'+(s.stars===null?'':'<span class="rating-edition">编辑推荐</span>')+'<span aria-hidden="true">›</span></button>';}
  function open(index){
    var s=data.stations[index];if(!s||!modal)return;
    content.innerHTML='<p class="rating-kicker">电台介绍</p><h2 id="rating-title">'+esc(s.name)+'</h2><div class="rating-score">'+esc(label(s))+(s.stars===null?'':'<span>编辑推荐</span>')+'</div><p class="rating-intro">'+esc(s.intro)+'</p>'+
      (s.tags.length?'<div class="rating-tags">'+s.tags.map(function(t){return '<span>'+esc(t)+'</span>';}).join('')+'</div>':'')+
      (s.hint?'<p class="rating-hint" role="note">'+esc(s.hint)+'</p>':'');
    previousFocus=document.activeElement;
    if(!modal.open){if(modal.showModal)modal.showModal();else modal.setAttribute('open','');}
    content.scrollTop=0;closeButton.focus();
  }
  function close(){if(!modal)return;if(modal.close)modal.close();else modal.removeAttribute('open');}
  function init(){
    modal=document.getElementById('rating-dialog');content=document.getElementById('rating-content');closeButton=document.getElementById('rating-close');if(!modal)return;
    document.getElementById('list').addEventListener('click',function(e){var b=e.target.closest('[data-rating]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();open(Number(b.dataset.rating));},true);
    closeButton.addEventListener('click',close);
    modal.addEventListener('click',function(e){if(e.target!==modal)return;var r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();});
    modal.addEventListener('close',function(){if(previousFocus&&previousFocus.isConnected)previousFocus.focus();});
    modal.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();close();return;}if(e.key!=='Tab')return;var items=modal.querySelectorAll('button,a[href],summary,[tabindex="0"]');if(!items.length)return;var first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
  }
  window.RadioRatings={badge:badge};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
