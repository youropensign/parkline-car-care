const byId=id=>document.getElementById(id);
const scrollToId=id=>byId(id)?.scrollIntoView();
const building=document.documentElement.dataset.door==='bldg';
const header=byId('hdr');
if(header){
  const hero=byId('top');
  const update=()=>header.classList.toggle('solid',hero.getBoundingClientRect().bottom<=header.offsetHeight);
  addEventListener('resize',update);
  addEventListener('scroll',update,{passive:true}); update();
  byId('stBtn').onclick=()=>scrollToId(building?'pilot':'order');
}
document.querySelectorAll('.faq-q').forEach(q=>q.onclick=()=>{
  const open=q.parentElement.classList.toggle('open');
  q.setAttribute('aria-expanded',String(open));
  q.nextElementSibling.style.maxHeight=open?q.nextElementSibling.scrollHeight+'px':'0px';
});
if(byId('swipe')){
  byId('tabBldg').onclick=()=>location.assign('/buildings/');
  byId('tabHome').onclick=()=>scrollToId('swipe');
  byId('baRange').oninput=e=>byId('ba').style.setProperty('--split',e.target.value+'%');
  const cards=[...document.querySelectorAll('[data-pick]')];
  const sms=byId('assessmentSms');
  // Messages on iOS uses &body after the number.
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  if(ios) sms.href=sms.href.replace('?body=', '&body=');
  const smsPrefix=sms.href.split('body=')[0]+'body=';
  cards.forEach(card=>card.onclick=()=>{
    cards.forEach(c=>c.classList.toggle('sel',c===card));
    const service=card.querySelector('h3').textContent;
    const price=card.querySelector('.amt').textContent.replace('By request','').replace('from','from ');
    const label=service+' · '+price;
    sms.href=smsPrefix+encodeURIComponent("Hi Parkline, I'm interested in "+service+", "+price+". I'd like to request an assessment for my vehicle.");
    byId('interest').textContent=byId('stName').textContent=label;
    scrollToId('order');
  });
  byId('swipe').onscroll=()=>{
    const distance=c=>Math.abs(c.getBoundingClientRect().left+c.offsetWidth/2-innerWidth/2);
    const current=cards.reduce((a,b)=>distance(a)<distance(b)?a:b);
    [...byId('dots').children].forEach((d,i)=>d.classList.toggle('on',cards[i]===current));
  };
  const steps=[[byId('rBig').innerHTML,byId('rBody').textContent],['Review your quote.','We’ll discuss the scope and price with you before scheduling.'],['See the finish.','After service, compare before and after photos of your car.']];
  document.querySelectorAll('.rstep').forEach(btn=>btn.onclick=()=>{
    document.querySelectorAll('.rstep').forEach(el=>el.classList.toggle('on',btn===el));
    const [title,copy]=steps[Number(btn.dataset.r)];
    byId('rBig').innerHTML=title;byId('rBody').textContent=copy;
  });
}
