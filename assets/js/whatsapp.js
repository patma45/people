/* Floating WhatsApp quick questions */
(function(){
  const widget=document.getElementById('waWidget');
  const toggle=document.getElementById('waToggle');
  const panel=document.getElementById('waPanel');
  const close=document.getElementById('waClose');
  if(!widget||!toggle||!panel||!close)return;
  function setOpen(open,restoreFocus=false){
    panel.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open));
    widget.classList.toggle('is-open',open);
    if(restoreFocus)toggle.focus();
  }
  toggle.addEventListener('click',()=>setOpen(panel.hidden));
  close.addEventListener('click',()=>setOpen(false,true));
  panel.addEventListener('click',e=>{
    if(e.target.closest('.wa-question'))setOpen(false,true);
  });
  document.addEventListener('click',e=>{
    if(!panel.hidden&&!widget.contains(e.target))setOpen(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!panel.hidden){setOpen(false,true);}
  });
})();
