(function(){
  const card=document.querySelector('.uki-pf');
  if(!card||document.documentElement.classList.contains('uki-pf-expired'))return;
  const button=card.querySelector('.uki-pf__pause');
  if(!button)return;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let manual=false;
  function setPlaying(playing){
    card.dataset.motion=playing?'on':'off';
    button.setAttribute('aria-pressed',String(!playing));
    const label=playing?'Pozastavit animaci':'Spustit animaci';
    button.title=label;
    button.setAttribute('aria-label',label);
    button.textContent=playing?'Ⅱ Pozastavit':'▶ Spustit pohyb';
  }
  setPlaying(!media.matches);
  button.hidden=false;
  button.addEventListener('click',function(){
    manual=true;
    setPlaying(card.dataset.motion!=='on');
  });
  const changed=()=>{if(!manual)setPlaying(!media.matches)};
  if(media.addEventListener)media.addEventListener('change',changed);
  else if(media.addListener)media.addListener(changed);
})();
