(function(){
  document.documentElement.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // mobile menu
  var toggle=document.querySelector('.nav-toggle'), nav=document.getElementById('nav');
  toggle.addEventListener('click',function(){
    var open=nav.classList.toggle('open'); toggle.setAttribute('aria-expanded',open);
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  });

  // project filter
  var chips=document.querySelectorAll('.chip'), items=document.querySelectorAll('.grid li');
  chips.forEach(function(chip){
    chip.addEventListener('click',function(){
      chips.forEach(function(c){c.classList.remove('is-active');c.setAttribute('aria-pressed','false');});
      chip.classList.add('is-active');chip.setAttribute('aria-pressed','true');
      var f=chip.dataset.filter;
      items.forEach(function(li){li.hidden=!(f==='all'||li.dataset.cat===f);});
    });
  });

  // lightbox
  var box=document.getElementById('lightbox'), boxImg=box.querySelector('img');
  document.querySelectorAll('.shot').forEach(function(btn){
    btn.addEventListener('click',function(){
      boxImg.src=btn.dataset.full; boxImg.alt=btn.dataset.alt||''; box.showModal();
    });
  });
  box.addEventListener('click',function(e){ if(e.target===box) box.close(); });

  // year
  document.getElementById('year').textContent=new Date().getFullYear();

  // typed role
  var typed=document.getElementById('typed');
  if(typed && !reduce){
    var words=['Web developer.','Android developer.','Project manager.','Teacher.'],w=0,i=0,del=false;
    (function tick(){
      var word=words[w];
      typed.textContent=word.slice(0,i);
      var delay=del?38:78;
      if(!del && i===word.length){del=true;delay=1500;}
      else if(del && i===0){del=false;w=(w+1)%words.length;delay=350;}
      i+=del?-1:1;
      setTimeout(tick,delay);
    })();
  } else if(typed){ typed.textContent='Web & Android developer, project manager.'; }

  // scroll progress
  var bar=document.querySelector('.progress');
  function prog(){var h=document.documentElement;var m=h.scrollHeight-h.clientHeight;bar.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')';}
  window.addEventListener('scroll',prog,{passive:true});prog();

  // scroll reveal
  var sel='.about-copy,.code-card,.section-head,.service-list li,.featured,.filters,.grid li,.skill-groups>div,.certs,.contact-copy,.contact-art';
  var els=document.querySelectorAll(sel);
  els.forEach(function(el){
    el.classList.add('reveal');
    var sibs=el.parentElement.children, idx=Array.prototype.indexOf.call(sibs,el);
    el.style.setProperty('--d',Math.min(idx,6)*0.08+'s');
  });
  document.querySelectorAll('.code-card .line').forEach(function(l,n){l.style.setProperty('--i',n);});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);} });
    },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }
})();
