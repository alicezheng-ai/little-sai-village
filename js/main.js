/* Shared age counter and timeline. Existing selectors and script behavior retained. */
(function () {
  'use strict';
  var BORN = { y: 2026, m: 6, d: 12 };
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }
  function pacificToday() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
      var p = {}; parts.forEach(function(x){p[x.type]=Number(x.value);});
      if (p.year && p.month && p.day) return {y:p.year,m:p.month,d:p.day};
    } catch(e) { /* local fallback */ }
    var n = new Date(); return {y:n.getFullYear(),m:n.getMonth()+1,d:n.getDate()};
  }
  function ageText() {
    var t=pacificToday(), months=(t.y-BORN.y)*12+t.m-BORN.m, days=t.d-BORN.d;
    if(days<0){months--;days+=new Date(t.y,t.m-1,0).getDate();}
    if(months<0)return 'on his way';
    var parts=[];
    if(months>=12){parts.push(plural(Math.floor(months/12),'year'));if(months%12)parts.push(plural(months%12,'month'));}
    else{if(months)parts.push(plural(months,'month'));if(days)parts.push(plural(days,'day'));}
    return parts.length?parts.join(', ')+' old':'just arrived';
  }
  function renderAge(){document.querySelectorAll('[data-age-counter]').forEach(function(el){(el.querySelector('.age-counter__num')||el).textContent=ageText();});}
  // Oldest first. Existing entries retained; monthly video links now target exact films.
  var TREE = [
    {when:'Mid-June 2026',title:'Sai arrives',text:'The seed. Everything on this tree grows from here.'},
    {when:'Month 1',title:'The very beginning',href:'videos.html#month-1',text:'His first monthly video.'},
    {when:'Month 2',title:'Happy birthday daddy!',href:'videos.html#month-2',text:'The second monthly video.'},
    {when:'Month 3',title:'More of his cute smiles',href:'videos.html#month-3',text:'More of his cute smiles every day.'},
    {when:'September 19, 2026',title:'The first branch: Sai’s 100 Days',href:'event-100-days.html',text:'At Maharaja in Downtown Issaquah: a red egg rolled over his feet, a cinnabar dot, and longevity noodles, with the village around him.'},
    {when:'Month 4',title:'Getting more curious',href:'videos.html#month-4',text:'Getting more curious about the world.'},
    {when:'Month 5',title:'Happy birthday Mama and Happy Diwali!',href:'videos.html#month-5',text:'Celebrating Mama’s birthday and Diwali, surrounded by love.'}
  ];
  function renderTree(){document.querySelectorAll('[data-tree]').forEach(function(ul){ul.replaceChildren();TREE.forEach(function(n){var li=document.createElement('li');li.className='tree__node';var date=document.createElement('span');date.className='tree__when';date.style.cssText='display:block;font-size:.8rem;opacity:.8;margin-bottom:4px';date.textContent=n.when;var h=document.createElement('h3');if(n.href){var a=document.createElement('a');a.href=n.href;a.textContent=n.title;h.append(a);}else h.textContent=n.title;var body=document.createElement('p');body.textContent=n.text;li.append(date,h,body);ul.append(li);});});}
  function safe(fn){try{fn();}catch(e){console.error('[village]',e);}}
  function start(){safe(renderAge);safe(renderTree);setInterval(function(){safe(renderAge);},60*60*1000);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')safe(renderAge);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
