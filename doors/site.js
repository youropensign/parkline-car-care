const byId=id=>document.getElementById(id);
const scrollToId=id=>byId(id)?.scrollIntoView();
const building=document.documentElement.dataset.door==='bldg';
const header=byId('hdr');
if(header){
  const update=()=>header.classList.toggle('solid',scrollY>innerHeight*.72);
  addEventListener('scroll',update,{passive:true}); update();
  byId('stBtn').onclick=()=>scrollToId(building?'pilot':'order');
}
document.querySelectorAll('.faq-q').forEach(q=>q.onclick=()=>{
  const open=q.parentElement.classList.toggle('open');
  q.setAttribute('aria-expanded',String(open));
  q.nextElementSibling.style.maxHeight=open?q.nextElementSibling.scrollHeight+'px':'0px';
});
if(byId('swipe')){
  byId('tabBldg').onclick=()=>location.assign('/buildings');
  byId('tabHome').onclick=()=>scrollToId('swipe');
  byId('baRange').oninput=e=>byId('ba').style.setProperty('--split',e.target.value+'%');
  const cards=[...document.querySelectorAll('[data-pick]')];
  cards.forEach(card=>card.onclick=()=>{
    cards.forEach(c=>c.classList.toggle('sel',c===card));
    const label=card.querySelector('h3').textContent+' · '+card.querySelector('.amt').textContent.replace('By request','').replace('from','from ');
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
