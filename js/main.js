// scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  }, {threshold:0.15});
  revealEls.forEach(el=>io.observe(el));

  // animated stat counters
  const stats = document.querySelectorAll('.stat .num');
  const statIO = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const target = +el.dataset.count;
        let cur = 0;
        const step = Math.max(1, Math.ceil(target/60));
        const tick = ()=>{
          cur += step;
          if(cur >= target){ el.textContent = target.toLocaleString()+ (target<100?'':'+'); }
          else { el.textContent = cur.toLocaleString(); requestAnimationFrame(tick); }
        };
        tick();
        statIO.unobserve(el);
      }
    });
  }, {threshold:0.4});
  stats.forEach(s=>statIO.observe(s));

  // mouse parallax on hero stage
  const stage = document.getElementById('stage');
  const cards = document.querySelectorAll('.float-card');
  stage.addEventListener('mousemove', (e)=>{
    const rect = stage.getBoundingClientRect();
    const cx = (e.clientX - rect.left - rect.width/2) / rect.width;
    const cy = (e.clientY - rect.top - rect.height/2) / rect.height;
    cards.forEach(card=>{
      const depth = +card.dataset.depth || 20;
      card.style.transform = `translate(${cx*depth}px, ${cy*depth}px)`;
    });
  });
  stage.addEventListener('mouseleave', ()=>{
    cards.forEach(card=> card.style.transform = '');
  });
