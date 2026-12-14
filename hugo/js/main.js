(function(){
  const config=window.PARTY_CONFIG;
  document.body.classList.add("invite-locked");
  document.querySelectorAll("[data-config]").forEach(node=>node.textContent=config[node.dataset.config]||"A definir");
  const map=document.getElementById("map-link");if(map&&config.mapsUrl){map.href=config.mapsUrl;map.classList.remove("is-disabled");map.removeAttribute("aria-disabled");map.target="_blank";map.rel="noopener";}
  const music=document.getElementById("music"),musicButton=document.getElementById("music-button");
  if(config.musicPath&&config.features.music){music.src=config.musicPath;musicButton.hidden=false;}
  function syncMusic(){const playing=!music.paused;musicButton.setAttribute("aria-pressed",String(playing));musicButton.setAttribute("aria-label",playing?"Pausar música":"Tocar música");}
  musicButton.addEventListener("click",()=>{music.paused?music.play().catch(()=>{}):music.pause();syncMusic();});
  const splash = document.getElementById("splash");
  const logo = document.getElementById("logo-hugo");
  document.getElementById("open-invite").addEventListener("click", event => {
    document.body.classList.remove("invite-locked");
    splash.classList.add("is-closing");
    logo.scrollIntoView({ block: "start" });
    if (music.src) music.play().then(syncMusic).catch(() => {});
    partyConfetti(event.clientX, event.clientY);
    setTimeout(() => splash.remove(), 750);
  }, { once: true });
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting&&entry.target.classList.add("is-visible")),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
  const beacon=document.getElementById("beacon");beacon.addEventListener("click",()=>{const active=beacon.getAttribute("aria-pressed")!=="true";beacon.setAttribute("aria-pressed",String(active));beacon.setAttribute("aria-label",active?"Desligar giroflex":"Ligar giroflex");});
  const truck=document.querySelector(".toy-truck");function honk(){truck.classList.remove("is-honking");void truck.offsetWidth;truck.classList.add("is-honking");try{const ctx=new(window.AudioContext||window.webkitAudioContext)(),osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.setValueAtTime(280,ctx.currentTime);osc.frequency.linearRampToValueAtTime(210,ctx.currentTime+.18);gain.gain.setValueAtTime(.055,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.23);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.24);}catch{}}
  truck.addEventListener("click",honk);truck.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();honk();}});
  document.getElementById("gift").addEventListener("click",event=>{event.currentTarget.classList.remove("is-open");void event.currentTarget.offsetWidth;event.currentTarget.classList.add("is-open");const r=event.currentTarget.getBoundingClientRect();partyConfetti(r.left+r.width/2,r.top);});
  window.startCountdown(config);window.startRsvp(config);

  function initConfetti(){const canvas=document.getElementById("confetti"),ctx=canvas.getContext("2d"),reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;let pieces=[],raf;
    function size(){const d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}size();addEventListener("resize",size,{passive:true});
    function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);pieces=pieces.filter(p=>p.life>0);pieces.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.rotation+=p.spin;p.life-=.014;ctx.save();ctx.globalAlpha=Math.max(p.life,0);ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.fillStyle=p.color;ctx.fillRect(-4,-7,8,14);ctx.restore()});if(pieces.length)raf=requestAnimationFrame(draw);else cancelAnimationFrame(raf)}
    window.partyConfetti=(x,y)=>{if(reduced||!config.features.confetti)return;const colors=["#F4C343","#B5D9EB","#A5ACB4","#496B85"];for(let i=0;i<42;i++){const a=Math.random()*Math.PI*2,s=2+Math.random()*6;pieces.push({x:x||innerWidth/2,y:y||innerHeight/2,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3,rotation:Math.random()*6,spin:(Math.random()-.5)*.25,life:1,color:colors[i%colors.length]})}if(pieces.length===42)draw();};
  }initConfetti();
})();
