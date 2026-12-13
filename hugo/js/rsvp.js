(function(){
  const form=document.getElementById("rsvp-form"),name=document.getElementById("guest-name"),guests=document.getElementById("guest-count"),message=document.getElementById("message"),status=document.getElementById("form-status"),badge=document.getElementById("dev-badge");
  let answer="yes";
  form.querySelectorAll("[data-step]").forEach(button=>button.addEventListener("click",()=>{guests.value=Math.max(0,Math.min(10,(Number(guests.value)||0)+Number(button.dataset.step)));}));
  form.querySelectorAll("[data-answer]").forEach(button=>button.addEventListener("click",()=>answer=button.dataset.answer));
  function setStatus(text,error=false){status.textContent=text;status.classList.toggle("is-error",error)}
  async function submit(config,event){
    event.preventDefault();
    if(!name.value.trim()){setStatus("Informe seu nome para continuar.",true);name.focus();return;}
    if(!config.rsvpEndpoint){setStatus("Modo de desenvolvimento: nada foi enviado. Configure rsvpEndpoint em js/config.js.",true);return;}
    const buttons=[...form.querySelectorAll("button")];buttons.forEach(b=>b.disabled=true);setStatus("Enviando confirmação…");
    try{
      await fetch(config.rsvpEndpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({name:name.value.trim(),guests:answer==="yes"?Math.max(0,Math.min(10,Number(guests.value)||0)):0,attending:answer==="yes",message:message.value.trim(),source:"convite-hugo"})});
      form.reset();guests.value=0;setStatus(answer==="yes"?"Presença enviada! Mal podemos esperar para construir essa festa com você.":"Resposta enviada. Obrigado por avisar!");window.partyConfetti?.(innerWidth/2,innerHeight/2);
    }catch(error){setStatus("Não foi possível enviar. Verifique sua internet e tente novamente.",true);buttons.forEach(b=>b.disabled=false);}
  }
  window.startRsvp=config=>{if(config.rsvpEndpoint){badge.hidden=true}form.addEventListener("submit",event=>submit(config,event));};
})();
