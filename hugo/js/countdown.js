(function(){
  const ids={days:"days",hours:"hours",minutes:"minutes",seconds:"seconds"};
  const nodes=Object.fromEntries(Object.entries(ids).map(([k,id])=>[k,document.getElementById(id)]));
  const message=document.getElementById("countdown-message");
  function paint(values){Object.entries(values).forEach(([key,value])=>nodes[key].textContent=String(value).padStart(2,"0"));}
  function startCountdown(config){
    if(!config.eventDate){paint({days:"--",hours:"--",minutes:"--",seconds:"--"});return;}
    const eventTime=new Date(config.eventDate).getTime();
    if(Number.isNaN(eventTime)){message.textContent="A data configurada é inválida.";return;}
    const tick=()=>{
      const diff=eventTime-Date.now();
      if(diff<=0){paint({days:0,hours:0,minutes:0,seconds:0});message.textContent="A grande aventura começou!";return false;}
      const total=Math.floor(diff/1000);
      paint({days:Math.floor(total/86400),hours:Math.floor(total%86400/3600),minutes:Math.floor(total%3600/60),seconds:total%60});
      message.textContent="Prepare o capacete: a diversão está chegando!";return true;
    };
    if(tick())setInterval(tick,1000);
  }
  window.startCountdown=startCountdown;
})();
