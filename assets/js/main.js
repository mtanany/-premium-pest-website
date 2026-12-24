// Premium Pest website export 20261224-172115 — identical to the preview behavior (exclusive FAQ accordion + live counter on every page).
"use strict";
var __tunnel={setStyle:function(el,prop,val){if(prop.indexOf("--")===0)el.style.setProperty(prop,val);else el.style[prop]=val;},setAttr:function(el,name,val){el.setAttribute(name,val);}};
(function initHeader(){
  var header=document.querySelector("header.site-header");
  if(!header) return;
  document.documentElement.classList.remove("menu-lock");
  var burger=document.getElementById("burger"), nav=document.getElementById("mainNav");
  function closeMenu(){
    if(nav) nav.classList.remove("open");
    header.classList.remove("menu-open");
    document.documentElement.classList.remove("menu-lock");
    if(burger) burger.setAttribute("aria-expanded","false");
  }
  if(burger&&nav){
    burger.addEventListener("click",function(){
      var open=nav.classList.toggle("open");
      header.classList.toggle("menu-open",open);
      /* lock page scroll while the panel is open (mobile widths only,
         see the CSS) so the sticky bar cannot shrink and drag the
         panel up mid-gesture */
      document.documentElement.classList.toggle("menu-lock",open);
      burger.setAttribute("aria-expanded",open?"true":"false");
    });
    var subToggle=nav.querySelector(".sub-toggle"), navItem=nav.querySelector(".nav-item");
    if(subToggle&&navItem){
      subToggle.addEventListener("click",function(){
        var open=navItem.classList.toggle("sub-open");
        subToggle.setAttribute("aria-expanded",open?"true":"false");
      });
    }
    nav.addEventListener("click",function(e){
      if(e.target.closest&&e.target.closest("a")) closeMenu();
    });
    document.addEventListener("click",function(e){
      if(nav.classList.contains("open")&&!header.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown",function(e){
      if(e.key==="Escape"&&nav.classList.contains("open")){ closeMenu(); burger.focus(); }
    });
    window.addEventListener("resize",function(){ if(window.innerWidth>1080) closeMenu(); });
  }
  var progress=header.querySelector(".head-progress"), ticking=false;
  function onScroll(){
    var y=window.scrollY||document.documentElement.scrollTop;
    header.classList.toggle("scrolled",y>24);
    if(progress){
      var max=document.documentElement.scrollHeight-window.innerHeight;
      var p=max>0?Math.min(y/max,1):0;
      progress.style.transform="scaleX("+p.toFixed(4)+")";
    }
    ticking=false;
  }
  window.addEventListener("scroll",function(){
    if(!ticking){ ticking=true; requestAnimationFrame(onScroll); }
  },{passive:true});
  onScroll();
  if(!nav) return;
  var ind=nav.querySelector(".nav-indicator");
  if(!ind) return;
  var links=nav.querySelectorAll(":scope > a:not(.nav-cta), :scope > .nav-item > .nav-row > a");
  var active=nav.querySelector("a.active");
  function move(el){
    if(!el||window.innerWidth<=1080){ nav.classList.remove("has-indicator"); return; }
    var nr=nav.getBoundingClientRect(), r=el.getBoundingClientRect();
    ind.style.left=(r.left-nr.left)+"px";
    ind.style.width=r.width+"px";
    nav.classList.add("has-indicator");
  }
  links.forEach(function(a){
    a.addEventListener("mouseenter",function(){ move(a); });
    a.addEventListener("focus",function(){ move(a); });
  });
  nav.addEventListener("mouseleave",function(){ move(active); });
  nav.addEventListener("focusout",function(e){
    if(!nav.contains(e.relatedTarget)) move(active);
  });
  window.addEventListener("resize",function(){ move(active); });
  move(active);
  if(document.fonts&&document.fonts.ready)
    document.fonts.ready.then(function(){ move(active); });
})();
(function initHero(){
  var hero=document.querySelector(".hero-panel");
  if(!hero||!window.matchMedia) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  var raf=null,last=null;
  hero.addEventListener("pointermove",function(e){
    last=e;
    if(raf) return;
    raf=requestAnimationFrame(function(){
      raf=null;
      var r=hero.getBoundingClientRect();
      var x=(last.clientX-r.left)/r.width, y=(last.clientY-r.top)/r.height;
      hero.style.setProperty("--mx",(x*100)+"%");
      hero.style.setProperty("--my",(y*100)+"%");
      hero.style.setProperty("--px",((x-.5)*2).toFixed(3));
      hero.style.setProperty("--py",((y-.5)*2).toFixed(3));
      hero.classList.add("is-lit");
    });
  });
  hero.addEventListener("pointerleave",function(){
    hero.classList.remove("is-lit");
    hero.style.setProperty("--px","0");
    hero.style.setProperty("--py","0");
  });
})();
(function initServices(){
  var sec=document.querySelector(".services-sec");
  if(!sec) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce&&"IntersectionObserver" in window){
    var done=false;
    function show(){
      if(done) return; done=true;
      sec.classList.add("in");
      io.disconnect();
      window.removeEventListener("scroll",check);
      window.removeEventListener("resize",check);
    }
    function check(){
      var r=sec.getBoundingClientRect();
      if(r.top<window.innerHeight*1.12&&r.bottom>0) show();
    }
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting) show(); });
    },{threshold:0,rootMargin:"0px 0px 12% 0px"});
    io.observe(sec);
    window.addEventListener("scroll",check,{passive:true});
    window.addEventListener("resize",check);
    check();
  }
  if(reduce||!window.matchMedia) return;
  if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  sec.querySelectorAll(".svc-home").forEach(function(card){
    var raf=null,last=null;
    card.addEventListener("pointermove",function(e){
      last=e;
      if(raf) return;
      raf=requestAnimationFrame(function(){
        raf=null;
        var r=card.getBoundingClientRect();
        var x=(last.clientX-r.left)/r.width, y=(last.clientY-r.top)/r.height;
        card.style.setProperty("--mx",(x*100)+"%");
        card.style.setProperty("--my",(y*100)+"%");
        card.style.setProperty("--ry",((x-.5)*5.2).toFixed(2)+"deg");
        card.style.setProperty("--rx",((.5-y)*5.2).toFixed(2)+"deg");
      });
    });
    card.addEventListener("pointerleave",function(){
      card.style.setProperty("--rx","0deg");
      card.style.setProperty("--ry","0deg");
    });
  });
})();
(function initWhy(){
  var sec=document.querySelector(".why-sec");
  if(!sec) return;
  var list=sec.querySelector(".why-list");
  var items=Array.prototype.slice.call(sec.querySelectorAll(".why-list li"));
  var media=sec.querySelector(".why-media");
  if(!list||!items.length) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var current=0, lockUntil=0;
  function nodeCenter(li){
    var n=li.querySelector(".n");
    return li.offsetTop+(n?n.offsetTop+n.offsetHeight/2:0);
  }
  function paint(){
    var first=nodeCenter(items[0]), last=nodeCenter(items[items.length-1]);
    list.style.setProperty("--why-track",Math.max(last-first,0)+"px");
    list.style.setProperty("--why-fill",Math.max(nodeCenter(items[current])-first,0)+"px");
  }
  function setActive(i,manual){
    if(i===current){ if(manual) lockUntil=Date.now()+4000; return; }
    current=i;
    items.forEach(function(li,j){
      li.classList.toggle("is-active",j===i);
      li.classList.toggle("is-done",j<i);
      var btn=li.querySelector(".why-title");
      if(btn) btn.setAttribute("aria-pressed",j===i?"true":"false");
    });
    paint();
    if(manual) lockUntil=Date.now()+4000;
    if(media&&!reduce){
      media.classList.remove("scanning");
      void media.offsetWidth;
      media.classList.add("scanning");
    }
  }
  items.forEach(function(li,i){
    li.addEventListener("click",function(){ setActive(i,true); });
    li.addEventListener("focusin",function(){ setActive(i,true); });
    if(fine) li.addEventListener("mouseenter",function(){ setActive(i,true); });
  });
  paint();
  window.addEventListener("resize",paint);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(paint);
  if(reduce||!("IntersectionObserver" in window)) return;
  /* staggered rise once the section approaches */
  var shown=false;
  function show(){
    if(shown) return; shown=true;
    sec.classList.add("in");
    revealIo.disconnect();
    window.removeEventListener("scroll",check);
    window.removeEventListener("resize",check);
    paint();
  }
  function check(){
    var r=sec.getBoundingClientRect();
    if(r.top<window.innerHeight*1.12&&r.bottom>0) show();
  }
  var revealIo=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting) show(); });
  },{threshold:0,rootMargin:"0px 0px 12% 0px"});
  revealIo.observe(sec);
  window.addEventListener("scroll",check,{passive:true});
  window.addEventListener("resize",check);
  check();
  /* reading position drives the rail: whichever reason crosses the
     middle band of the viewport becomes active, unless the visitor
     just picked one themselves */
  var readIo=new IntersectionObserver(function(entries){
    if(Date.now()<lockUntil) return;
    entries.forEach(function(en){
      if(en.isIntersecting) setActive(items.indexOf(en.target),false);
    });
  },{threshold:0,rootMargin:"-42% 0px -52% 0px"});
  items.forEach(function(li){ readIo.observe(li); });
  /* gentle photo drift toward the pointer, fine pointers only */
  if(fine&&media){
    var raf=null,last=null;
    media.addEventListener("pointermove",function(e){
      last=e;
      if(raf) return;
      raf=requestAnimationFrame(function(){
        raf=null;
        var r=media.getBoundingClientRect();
        media.style.setProperty("--px",(((last.clientX-r.left)/r.width-.5)*2).toFixed(3));
        media.style.setProperty("--py",(((last.clientY-r.top)/r.height-.5)*2).toFixed(3));
      });
    });
    media.addEventListener("pointerleave",function(){
      media.style.setProperty("--px","0");
      media.style.setProperty("--py","0");
    });
  }
})();
(function initFaqAccred(){
  var faq=document.querySelector(".faq-sec");
  var accred=document.querySelector(".accred");
  var svcGroups=Array.prototype.slice.call(document.querySelectorAll(".svc-sec"));
  if(!faq&&!accred&&!svcGroups.length) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  /* staggered rise once either section approaches; visible by default */
  [faq,accred].forEach(function(sec){
    if(!sec||reduce||!("IntersectionObserver" in window)) return;
    var done=false;
    function show(){
      if(done) return; done=true;
      sec.classList.add("in");
      io.disconnect();
      window.removeEventListener("scroll",check);
      window.removeEventListener("resize",check);
    }
    function check(){
      var r=sec.getBoundingClientRect();
      if(r.top<window.innerHeight*1.12&&r.bottom>0) show();
    }
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting) show(); });
    },{threshold:0,rootMargin:"0px 0px 12% 0px"});
    io.observe(sec);
    window.addEventListener("scroll",check,{passive:true});
    window.addEventListener("resize",check);
    check();
  });
  /* exclusive accordion for one group of details items; onOpen(i)
     fires with the open index, or -1 when every item is closed */
  function initGroup(items,onOpen){
    if(!items.length) return;
    items.forEach(function(item){
      var wrap=item.querySelector(".ans-wrap");
      if(!wrap){
        var ans=item.querySelector(".ans");
        if(ans){
          wrap=document.createElement("div");
          wrap.className="ans-wrap";
          ans.parentNode.insertBefore(wrap,ans);
          wrap.appendChild(ans);
        }
      }
      item._wrap=wrap;
      item._logicalOpen=!!item.open;
    });
    /* one open at most, from the start */
    var seenOpen=false;
    items.forEach(function(item){
      if(item._logicalOpen&&seenOpen){ item._logicalOpen=false; item.open=false; }
      else if(item._logicalOpen) seenOpen=true;
    });
    function setItem(item,open){
      item._logicalOpen=open;
      var wrap=item._wrap;
      if(!wrap){ item.open=open; return; }
      var current=item.open?wrap.getBoundingClientRect().height:0;
      if(item._anim){
        item._anim.onfinish=null;
        item._anim.oncancel=null;
        item._anim.cancel();
        item._anim=null;
      }
      if(open) item.open=true;
      var target=open?wrap.scrollHeight:0;
      if(reduce||!wrap.animate||Math.abs(current-target)<1){
        item.open=open;
        wrap.style.height="";
        return;
      }
      wrap.style.height=current+"px";
      var anim=wrap.animate(
        [{height:current+"px"},{height:target+"px"}],
        {duration:380,easing:"cubic-bezier(.22,.8,.3,1)"});
      item._anim=anim;
      anim.onfinish=function(){
        item._anim=null;
        wrap.style.height="";
        item.open=item._logicalOpen;
      };
      anim.oncancel=function(){ item._anim=null; };
    }
    items.forEach(function(item,i){
      var summary=item.querySelector("summary");
      if(!summary) return;
      summary.addEventListener("click",function(e){
        e.preventDefault();
        var willOpen=!item._logicalOpen;
        items.forEach(function(other){
          if(other!==item&&other._logicalOpen) setItem(other,false);
        });
        setItem(item,willOpen);
        if(onOpen) onOpen(willOpen?i:-1);
      });
    });
    if(onOpen){
      var openIndex=-1;
      items.forEach(function(item,i){ if(item._logicalOpen) openIndex=i; });
      onOpen(openIndex);
    }
  }
  /* homepage + FAQs page: exclusive accordion + live meter */
  if(faq){
    var faqItems=Array.prototype.slice.call(faq.querySelectorAll(".faq-item"));
    var count=faq.querySelector(".faq-count b");
    var fill=faq.querySelector(".faq-track i");
    initGroup(faqItems,function(i){
      if(count){
        var label=(i<0?"00":((i+1<10?"0":"")+(i+1)));
        if(count.textContent!==label){
          count.textContent=label;
          if(!reduce){
            count.classList.remove("pop");
            void count.offsetWidth;
            count.classList.add("pop");
          }
        }
      }
      if(fill) fill.style.setProperty("--faq-progress",
        (i<0?0:((i+1)/faqItems.length)*100).toFixed(2)+"%");
    });
  }
  /* service pages: each section's questions open one at a time */
  svcGroups.forEach(function(sec){
    initGroup(Array.prototype.slice.call(sec.querySelectorAll("details")),null);
  });
  /* accreditation: spotlight, tilt, lightbox */
  if(accred){
    var panel=accred.querySelector(".accred-panel");
    var certBtn=accred.querySelector(".cert-btn");
    var lightbox=accred.querySelector(".cert-lightbox");
    if(panel&&fine&&!reduce){
      var raf=null,last=null;
      panel.addEventListener("pointermove",function(e){
        last=e;
        if(raf) return;
        raf=requestAnimationFrame(function(){
          raf=null;
          var r=panel.getBoundingClientRect();
          var x=(last.clientX-r.left)/r.width, y=(last.clientY-r.top)/r.height;
          panel.style.setProperty("--mx",(x*100)+"%");
          panel.style.setProperty("--my",(y*100)+"%");
          panel.classList.add("is-lit");
          if(certBtn){
            certBtn.style.setProperty("--ry",((x-.5)*4.4).toFixed(2)+"deg");
            certBtn.style.setProperty("--rx",((.5-y)*4.4).toFixed(2)+"deg");
          }
        });
      });
      panel.addEventListener("pointerleave",function(){
        panel.classList.remove("is-lit");
        if(certBtn){
          certBtn.style.setProperty("--rx","0deg");
          certBtn.style.setProperty("--ry","0deg");
        }
      });
    }
    if(certBtn&&lightbox){
      var closeBtn=lightbox.querySelector(".cert-close");
      var lastFocus=null;
      function openLightbox(){
        lastFocus=document.activeElement;
        lightbox.hidden=false;
        document.body.style.overflow="hidden";
        if(closeBtn) closeBtn.focus();
      }
      function closeLightbox(){
        lightbox.hidden=true;
        document.body.style.overflow="";
        if(lastFocus&&lastFocus.focus) lastFocus.focus();
      }
      certBtn.addEventListener("click",openLightbox);
      if(closeBtn) closeBtn.addEventListener("click",closeLightbox);
      lightbox.addEventListener("click",function(e){
        if(e.target===lightbox) closeLightbox();
      });
      document.addEventListener("keydown",function(e){
        if(lightbox.hidden) return;
        if(e.key==="Escape") closeLightbox();
        else if(e.key==="Tab"){ e.preventDefault(); if(closeBtn) closeBtn.focus(); }
      });
    }
  }
})();
(function initTeam(){
  var sec=document.querySelector(".team-sec");
  if(!sec) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var cards=Array.prototype.slice.call(sec.querySelectorAll(".member"));
  function setActive(card){
    cards.forEach(function(c){ c.classList.toggle("is-active",c===card); });
    if(card&&!reduce){
      card.classList.remove("is-active");
      void card.offsetWidth;
      card.classList.add("is-active");
    }
  }
  cards.forEach(function(card){
    card.addEventListener("click",function(){ setActive(card); });
    card.addEventListener("focusin",function(){ setActive(card); });
  });
  if(!reduce&&"IntersectionObserver" in window){
    var done=false;
    function show(){
      if(done) return; done=true;
      sec.classList.add("in");
      io.disconnect();
      window.removeEventListener("scroll",check);
      window.removeEventListener("resize",check);
    }
    function check(){
      var r=sec.getBoundingClientRect();
      if(r.top<window.innerHeight*1.12&&r.bottom>0) show();
    }
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting) show(); });
    },{threshold:0,rootMargin:"0px 0px 12% 0px"});
    io.observe(sec);
    window.addEventListener("scroll",check,{passive:true});
    window.addEventListener("resize",check);
    check();
  }
  if(reduce||!fine) return;
  sec.querySelectorAll(".member,.team-lead").forEach(function(card){
    var tilt=card.classList.contains("team-lead")?2.6:5;
    var raf=null,last=null;
    card.addEventListener("pointermove",function(e){
      last=e;
      if(raf) return;
      raf=requestAnimationFrame(function(){
        raf=null;
        var r=card.getBoundingClientRect();
        var x=(last.clientX-r.left)/r.width, y=(last.clientY-r.top)/r.height;
        card.style.setProperty("--mx",(x*100)+"%");
        card.style.setProperty("--my",(y*100)+"%");
        card.style.setProperty("--ry",((x-.5)*tilt).toFixed(2)+"deg");
        card.style.setProperty("--rx",((.5-y)*tilt).toFixed(2)+"deg");
      });
    });
    card.addEventListener("pointerleave",function(){
      card.style.setProperty("--rx","0deg");
      card.style.setProperty("--ry","0deg");
    });
  });
})();
(function initSigns(){
  var sec=document.querySelector(".signs-sec");
  if(!sec) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var panel=sec.querySelector(".signs-panel");
  var media=sec.querySelector(".signs-media");
  var cta=sec.querySelector(".signs-actions .btn");
  var chips=Array.prototype.slice.call(sec.querySelectorAll(".signs-chip"));
  function parts(i){
    return sec.querySelectorAll('[data-sign="'+i+'"]:not(.signs-chip)');
  }
  function sync(){
    var count=0;
    chips.forEach(function(chip,i){
      var on=chip.getAttribute("aria-pressed")==="true";
      if(on) count++;
      Array.prototype.forEach.call(parts(i),function(el){
        el.classList.toggle("is-on",on);
      });
    });
    panel.setAttribute("data-count",String(count));
    panel.style.setProperty("--trace",(count/chips.length*100)+"%");
    if(cta) cta.classList.toggle("is-lit",count>0);
    return count;
  }
  chips.forEach(function(chip,i){
    chip.addEventListener("click",function(){
      var on=chip.getAttribute("aria-pressed")==="true";
      chip.setAttribute("aria-pressed",on?"false":"true");
      var count=sync();
      if(count===chips.length&&!reduce&&media){
        media.classList.remove("scanning");
        void media.offsetWidth;
        media.classList.add("scanning");
      }
    });
    function preview(on){
      Array.prototype.forEach.call(parts(i),function(el){
        el.classList.toggle("is-preview",on);
      });
    }
    if(fine){
      chip.addEventListener("mouseenter",function(){ preview(true); });
      chip.addEventListener("mouseleave",function(){ preview(false); });
    }
    chip.addEventListener("focus",function(){ preview(true); });
    chip.addEventListener("blur",function(){ preview(false); });
  });
  sync();
  if(!reduce&&"IntersectionObserver" in window){
    var done=false;
    function show(){
      if(done) return; done=true;
      sec.classList.add("in");
      io.disconnect();
      window.removeEventListener("scroll",check);
      window.removeEventListener("resize",check);
    }
    function check(){
      var r=sec.getBoundingClientRect();
      if(r.top<window.innerHeight*1.12&&r.bottom>0) show();
    }
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting) show(); });
    },{threshold:0,rootMargin:"0px 0px 12% 0px"});
    io.observe(sec);
    window.addEventListener("scroll",check,{passive:true});
    window.addEventListener("resize",check);
    check();
  }
  if(reduce||!fine||!panel) return;
  var raf=null,last=null;
  panel.addEventListener("pointermove",function(e){
    last=e;
    if(raf) return;
    raf=requestAnimationFrame(function(){
      raf=null;
      var r=panel.getBoundingClientRect();
      panel.style.setProperty("--px",(((last.clientX-r.left)/r.width-.5)*2).toFixed(3));
      panel.style.setProperty("--py",(((last.clientY-r.top)/r.height-.5)*2).toFixed(3));
    });
  });
  panel.addEventListener("pointerleave",function(){
    panel.style.setProperty("--px","0");
    panel.style.setProperty("--py","0");
  });
})();
(function initContact(){
  var sec=document.querySelector(".contact-sec");
  if(!sec) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  if(!reduce&&"IntersectionObserver" in window){
    var done=false;
    function show(){
      if(done) return; done=true;
      sec.classList.add("in");
      io.disconnect();
      window.removeEventListener("scroll",check);
      window.removeEventListener("resize",check);
    }
    function check(){
      var r=sec.getBoundingClientRect();
      if(r.top<window.innerHeight*1.12&&r.bottom>0) show();
    }
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting) show(); });
    },{threshold:0,rootMargin:"0px 0px 12% 0px"});
    io.observe(sec);
    window.addEventListener("scroll",check,{passive:true});
    window.addEventListener("resize",check);
    check();
  }
  var form=sec.querySelector("#contactForm");
  if(form){
    var controls=Array.prototype.slice.call(form.querySelectorAll("input,select,textarea"));
    var segs=Array.prototype.slice.call(form.querySelectorAll(".form-progress span"));
    function sync(){
      var filled=0;
      controls.forEach(function(c){
        var ok=!!(c.value&&c.value.trim());
        if(ok) filled++;
        var f=c.closest?c.closest(".field"):null;
        if(f) f.classList.toggle("is-filled",ok);
      });
      segs.forEach(function(seg,i){ seg.classList.toggle("on",i<filled); });
      form.classList.toggle("is-complete",filled===controls.length&&controls.length>0);
    }
    controls.forEach(function(c){
      c.addEventListener("input",sync);
      c.addEventListener("change",sync);
    });
    sync();
  }
  var info=sec.querySelector(".info-card");
  if(info&&fine&&!reduce){
    var raf=null,last=null;
    info.addEventListener("pointermove",function(e){
      last=e;
      if(raf) return;
      raf=requestAnimationFrame(function(){
        raf=null;
        var r=info.getBoundingClientRect();
        info.style.setProperty("--mx",(((last.clientX-r.left)/r.width)*100)+"%");
        info.style.setProperty("--my",(((last.clientY-r.top)/r.height)*100)+"%");
      });
    });
  }
})();
(function initStats(){
  var panel=document.querySelector(".stats-panel");
  if(panel&&window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){
    panel.addEventListener("pointermove",function(e){
      var r=panel.getBoundingClientRect();
      panel.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
      panel.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
      panel.classList.add("is-lit");
    });
    panel.addEventListener("pointerleave",function(){ panel.classList.remove("is-lit"); });
  }
  var counters=document.querySelectorAll(".count");
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce||!counters.length||!("IntersectionObserver" in window)) return;
  /* Final figures stay in the DOM until the count-up actually starts, so
     print, screenshots and no-trigger visits never show false zeros. */
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting) return;
      io.unobserve(en.target);
      var el=en.target, target=parseInt(el.getAttribute("data-count"),10);
      var stat=el.closest?el.closest(".stat"):null;
      el.textContent="0";
      if(stat) stat.style.setProperty("--p","0");
      var idx=stat?Array.prototype.indexOf.call(stat.parentNode.children,stat):0;
      var delay=idx*130, dur=1500, start=null;
      function step(ts){
        if(!start) start=ts;
        var t=(ts-start-delay)/dur;
        if(t<0){ requestAnimationFrame(step); return; }
        var p=Math.min(t,1), e=1-Math.pow(1-p,4);
        el.textContent=Math.round(target*e).toLocaleString("en-US");
        if(stat) stat.style.setProperty("--p",e.toFixed(3));
        if(p<1) requestAnimationFrame(step);
        else if(stat){ stat.style.setProperty("--p","1"); stat.classList.add("is-done"); }
      }
      requestAnimationFrame(step);
    });
  },{threshold:.35});
  counters.forEach(function(c){ io.observe(c); });
})();
(function initFooter(){
  var footer=document.querySelector("footer.site");
  if(!footer) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){
    footer.addEventListener("pointermove",function(e){
      var r=footer.getBoundingClientRect();
      footer.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
      footer.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
      footer.classList.add("is-lit");
    });
    footer.addEventListener("pointerleave",function(){ footer.classList.remove("is-lit"); });
  }
  var top=footer.querySelector(".to-top");
  if(top) top.addEventListener("click",function(){
    window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});
  });
  if(reduce||!("IntersectionObserver" in window)) return;
  /* Content is visible by default; .in only plays the rise animation.
     Trigger slightly before the footer enters so the stagger is seen,
     with a scroll/resize fallback if IO is ever delayed. */
  var done=false;
  function show(){
    if(done) return; done=true;
    footer.classList.add("in");
    io.disconnect();
    window.removeEventListener("scroll",check);
    window.removeEventListener("resize",check);
  }
  function check(){
    var r=footer.getBoundingClientRect();
    if(r.top<window.innerHeight*1.18&&r.bottom>0) show();
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting) show(); });
  },{threshold:0,rootMargin:"0px 0px 18% 0px"});
  io.observe(footer);
  window.addEventListener("scroll",check,{passive:true});
  window.addEventListener("resize",check);
  check();
})();
(function initFloatBar(){
  var bar=document.querySelector(".float-bar");
  if(!bar) return;
  var footer=document.querySelector("footer.site");
  var formFocus=false, footerSeen=false;
  function update(){ bar.classList.toggle("is-hidden",formFocus||footerSeen); }
  if(footer&&"IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ footerSeen=en.isIntersecting; });
      update();
    },{threshold:0,rootMargin:"0px 0px -38% 0px"});
    io.observe(footer);
  }
  function isField(el){ return el&&el.matches&&el.matches("input,textarea,select"); }
  document.addEventListener("focusin",function(e){
    if(isField(e.target)){ formFocus=true; update(); }
  });
  document.addEventListener("focusout",function(e){
    if(isField(e.target)){ formFocus=false; update(); }
  });
})();
(function initArticle(){
  var toc=document.querySelector(".article__toc");
  if(!toc) return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var narrow=window.matchMedia&&window.matchMedia("(max-width: 1020px)");
  if(narrow&&narrow.matches) toc.removeAttribute("open");
  var sidebar=document.querySelector(".article__sidebar");
  function fitSidebar(){
    if(!sidebar||!document.contains(sidebar)) return;
    /* on narrow screens the wrapper is display:contents (height 0)
       and the sticky top is moot; the formula still yields 96px */
    var top=Math.min(96,window.innerHeight-sidebar.offsetHeight-24);
    sidebar.style.setProperty("--sidebar-top",top+"px");
  }
  fitSidebar();
  window.addEventListener("resize",fitSidebar);
  window.addEventListener("load",fitSidebar);
  toc.addEventListener("toggle",fitSidebar);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fitSidebar);
  var links=Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
  var byId={};
  links.forEach(function(a){ byId[a.getAttribute("href").slice(1)]=a; });
  function setActive(id){
    links.forEach(function(a){
      var on=a===byId[id];
      a.classList.toggle("is-active",on);
      if(on) a.setAttribute("aria-current","true");
      else a.removeAttribute("aria-current");
    });
  }
  links.forEach(function(a){
    a.addEventListener("click",function(e){
      var target=document.getElementById(a.getAttribute("href").slice(1));
      if(!target) return;
      e.preventDefault();
      setActive(target.id);
      /* close first on narrow screens: collapsing the contents
         shifts the article up, so scroll after the layout settles */
      if(narrow&&narrow.matches) toc.removeAttribute("open");
      requestAnimationFrame(function(){
        target.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
      });
    });
  });
  var heads=links.map(function(a){
    return document.getElementById(a.getAttribute("href").slice(1));
  }).filter(Boolean);
  var ticking=false;
  function spy(){
    ticking=false;
    var line=window.innerHeight*0.4, current=heads[0];
    heads.forEach(function(h){ if(h.getBoundingClientRect().top<=line) current=h; });
    if(current) setActive(current.id);
  }
  window.addEventListener("scroll",function(){
    if(!ticking){ ticking=true; requestAnimationFrame(spy); }
  },{passive:true});
  spy();
})();
var form=document.getElementById("contactForm");
if(form){form.addEventListener("submit",function(e){e.preventDefault();
var ar=form.getAttribute("data-lang")==="ar";
var L=ar?{intro:"طلب معاينة مجانية من موقع بريميوم",name:"الاسم",phone:"رقم الهاتف",service:"نوع الخدمة",area:"المنطقة",msg:"تفاصيل المشكلة"}
:{intro:"Free inspection request from the Premium website",name:"Name",phone:"Phone",service:"Service",area:"Area",msg:"Problem details"};
function v(id){var el=document.getElementById(id);return el?el.value.trim():"";}
var lines=[L.intro];
if(v("fName"))lines.push(L.name+": "+v("fName"));
if(v("fPhone"))lines.push(L.phone+": "+v("fPhone"));
if(v("fService"))lines.push(L.service+": "+v("fService"));
if(v("fArea"))lines.push(L.area+": "+v("fArea"));
if(v("fMsg"))lines.push(L.msg+": "+v("fMsg"));
window.open("https://wa.me/201023583880?text="+encodeURIComponent(lines.join("\n")),"_blank");});}
document.querySelectorAll("[data-scroll]").forEach(function(btn){
btn.addEventListener("click",function(){var el=document.getElementById(btn.getAttribute("data-scroll"));
if(el)el.scrollIntoView({behavior:"smooth",block:"start"});});});
