
/* MBI live test Step 8/9: card direct links, readable backs, exact-first search. Test only. */
(function(){
var BASE='/mbi-live-test';
var FOLDERS=[['people','People'],['effects','Effects'],['technology','Technology'],['patents','Patents'],['case-files','Case files'],['records','Records'],['tools','Tools'],['speculation','Speculation'],['myth','Myth'],['sensitive','Sensitive']];
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function norm(s){return (s||'').toLowerCase().replace(/\s+/g,' ').trim()}
function esc(s){return s.replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* Intercept SPA links inside #root so they route in place instead of reloading
   into a blank shell or the static welcome page. Downloads/files stay native. */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
  var rootEl=document.getElementById('root'); if(!rootEl||!rootEl.contains(a)) return;
  if(a.hasAttribute('download')||a.target==='_blank') return;
  var u; try{u=new URL(a.href)}catch(_){return}
  if(u.origin!==location.origin) return;
  if(u.pathname.indexOf(BASE)!==0) return;
  if(/\.(apk|zip|txt|html|pdf|mp3|wav|ogg|png|jpg|jpeg|svg|webmanifest)$/i.test(u.pathname)) return;
  if(u.pathname.indexOf(BASE+'/downloads/')===0) return;
  if(a.dataset.mbiDirect) return;
  e.preventDefault();
  var target=u.pathname+(u.search||'')+(u.hash||'');
  if(target!==location.pathname+location.search+location.hash){history.pushState(null,'',target);}
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.dispatchEvent(new HashChangeEvent('hashchange'));
  setTimeout(function(){window.scrollTo(0,0);scan();},350);
},true);
function folderOf(el){
  var t=norm(el.textContent);
  for(var i=0;i<FOLDERS.length;i++){if(t.indexOf(norm(FOLDERS[i][1]))===0||t===norm(FOLDERS[i][1]))return FOLDERS[i];}
  return null;
}
function cardSlugFromHash(){
  var h=decodeURIComponent(location.hash||'');
  var m=h.match(/card=([a-z0-9-]+)/i)||h.match(/^#([a-z0-9-]+)$/i);
  if(!m) return null;
  var s=slug(m[1]);
  for(var i=0;i<FOLDERS.length;i++) if(FOLDERS[i][0]===s) return s;
  return null;
}
function buildReadable(){
  var rootEl=document.getElementById('root'); if(!rootEl) return;
  var tiles=[].slice.call(rootEl.querySelectorAll('a[href*="#/p/"]'));
  if(tiles.length<5) return;
  var sig=tiles.length+'|'+location.pathname;
  var existing=document.getElementById('mbi-readable-cards');
  if(existing&&existing.dataset.sig===sig) return;
  if(existing) existing.remove();
  var groups={},order=[];
  tiles.forEach(function(a){
    var node=a,group=null;
    for(var d=0;d<8&&node;d++){node=node.parentElement;if(!node)break;
      var heads=node.querySelectorAll?node.querySelectorAll('h2,h3'):[];
      for(var i=0;i<heads.length;i++){var f=folderOf(heads[i]);if(f){group=f;break;}}
      if(group)break;}
    if(!group) group=['cards','Cards'];
    if(!groups[group[0]]){groups[group[0]]={name:group[1],items:[],seen:{}};order.push(group[0]);}
    var title=(a.textContent||'').replace(/\s+/g,' ').trim();
    var desc=''; var p=a.parentElement;
    if(p){var pt=(p.textContent||'').replace(/\s+/g,' ').trim(); if(pt.length>title.length) desc=pt.replace(title,'').trim();}
    var key=a.getAttribute('href')+'|'+title;
    if(title&&!groups[group[0]].seen[key]){groups[group[0]].seen[key]=1;groups[group[0]].items.push({title:title,desc:desc,href:a.getAttribute('href')});}
  });
  if(!order.length) return;
  var sec=document.createElement('section'); sec.id='mbi-readable-cards'; sec.dataset.sig=sig;
  sec.setAttribute('aria-label','Readable flip card index');
  sec.style.cssText='max-width:900px;margin:28px auto;padding:18px;border:1px solid #39ff8855;border-radius:14px;background:rgba(4,20,12,.88);color:#eafff1;font-family:Arial,sans-serif;line-height:1.5';
  var want=cardSlugFromHash();
  var html='<h2 style="margin-top:0">Flip cards — direct links &amp; readable card backs</h2><p>Every card below has a stable direct link. Open a link to land on that card back; the text is readable here without flipping.</p>';
  FOLDERS.forEach(function(f){
    var g=groups[f[0]]; if(!g) return;
    html+='<details id="card-'+f[0]+'" '+(want===f[0]?'open':'')+' style="margin:10px 0;border-top:1px solid #39ff8833;padding-top:10px">';
    html+='<summary style="cursor:pointer;font-weight:700;font-size:1.1em">'+esc(g.name)+' card</summary>';
    html+='<p><a data-mbi-direct="1" href="'+BASE+'/cards/#'+f[0]+'">Direct link: '+esc(g.name)+' card</a> · <a data-mbi-direct="1" href="'+BASE+'/full-website/#card='+f[0]+'">Open in full website</a></p><ul>';
    g.items.forEach(function(it){html+='<li><a href="'+esc(it.href)+'">'+esc(it.title)+'</a>'+(it.desc?' — '+esc(it.desc):'')+'</li>';});
    html+='</ul></details>';
  });
  sec.innerHTML=html;
  rootEl.appendChild(sec);
  if(want){var d=document.getElementById('card-'+want); if(d){d.open=true; setTimeout(function(){d.scrollIntoView({block:'start'});},400);}}
}
function tagFlipButtons(){
  var rootEl=document.getElementById('root'); if(!rootEl) return;
  [].slice.call(rootEl.querySelectorAll('button')).forEach(function(b){
    var f=folderOf(b); if(!f||b.dataset.mbiCard) return;
    if(norm(b.textContent).indexOf('tile')<0&&norm(b.textContent)!==norm(f[1])) return;
    b.dataset.mbiCard=f[0]; if(!b.id) b.id='flip-'+f[0];
    var link=document.createElement('a'); link.textContent='Direct link: '+f[1]+' card';
    link.href=BASE+'/cards/#'+f[0]; link.dataset.mbiDirect='1';
    link.style.cssText='display:inline-block;margin:6px 0 14px;color:#39ff88;font-weight:700';
    if(b.parentElement) b.parentElement.insertBefore(link,b.nextSibling);
  });
  var want=cardSlugFromHash();
  if(want&&!window.__mbiCardOpened){
    var btn=document.querySelector('button[data-mbi-card="'+want+'"]');
    if(btn){window.__mbiCardOpened=want; btn.scrollIntoView({block:'center'});}
  }
}
/* Exact-first search ranking: exact title/word first, dedupe, cap at 20. */
var EXTRA=[
  {title:'The Legend',href:BASE+'/cards/#myth',text:'The Legend Myth petrifying Medusa legend card',keys:['petrifying','legend']},
  {title:'CITIZENSLAW01',href:BASE+'/',text:'CITIZENSLAW01 MBI Live Test Welcome',keys:['citizenslaw01']},
  {title:'Medusa — Myth card',href:BASE+'/cards/#myth',text:'Medusa Myth Legend card',keys:['medusa']}
];
function queryText(){
  var inp=document.querySelector('#root input[type="search"],#root input[placeholder*="earch" i],#root input[type="text"]');
  if(inp&&inp.value.trim()) return inp.value.trim();
  var p=new URLSearchParams(location.search);
  return (p.get('q')||p.get('query')||p.get('search')||'').trim();
}
function score(q,title,text){
  q=norm(q); title=norm(title); text=norm(text); if(!q) return 0;
  var words=q.split(' '),s=0;
  if(title===q)s+=1000;
  words.forEach(function(w){
    if(!w)return;
    var exact=new RegExp('(^|[^a-z0-9])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9]|$)');
    if(exact.test(title))s+=300; else if(title.indexOf(w)>=0)s+=80;
    if(exact.test(text))s+=120; else if(text.indexOf(w)>=0)s+=10;
  });
  if(title.indexOf(q)===0)s+=150;
  return s;
}
var ranking=false,lastSig='';
function rankSearch(){
  if(ranking) return;
  if(location.pathname.indexOf('/search')<0) return;
  var rootEl=document.getElementById('root'); if(!rootEl) return;
  var q=queryText(); if(!q) return;
  var links=[].slice.call(rootEl.querySelectorAll('a[href]')).filter(function(a){
    return !a.closest('nav,header')&&!a.dataset.mbiDirect&&norm(a.textContent).length>1;
  });
  if(links.length<2) return;
  var items=[],seen={};
  links.forEach(function(a){
    var box=a.closest('li,article')||a.parentElement; if(!box||box===rootEl) box=a;
    var title=(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,160);
    var text=(box.textContent||'').replace(/\s+/g,' ').trim();
    var key=(a.getAttribute('href')||'')+'|'+norm(title);
    if(seen[key]){box.style.display='none';return;}
    seen[key]=1;
    items.push({box:box,title:title,text:text,score:score(q,title,text)});
  });
  EXTRA.forEach(function(ex){
    if(ex.keys.indexOf(norm(q))>=0&&!items.some(function(it){return norm(it.title)===norm(ex.title)})){
      var div=document.createElement('div'); div.dataset.mbiExtra='1';
      div.innerHTML='<a href="'+ex.href+'" data-mbi-direct="1" style="color:#39ff88;font-weight:700">'+esc(ex.title)+'</a><p>'+esc(ex.text)+'</p>';
      items.push({box:div,title:ex.title,text:ex.text,score:score(q,ex.title,ex.text)+500});
    }
  });
  items.sort(function(x,y){return y.score-x.score});
  var sig=q+'|'+items.map(function(i){return i.title}).join('|');
  if(sig===lastSig) return; lastSig=sig; ranking=true;
  var parent=items[0].box.parentElement||rootEl;
  items.forEach(function(it,idx){
    it.box.style.display=idx<20?'':'none';
    parent.appendChild(it.box);
  });
  var note=document.getElementById('mbi-search-note');
  if(!note){note=document.createElement('p');note.id='mbi-search-note';note.style.cssText='color:#39ff88;font-weight:700';parent.insertBefore(note,parent.firstChild);}
  note.textContent='Exact matches first — showing '+Math.min(20,items.length)+' of '+items.length+' deduplicated results for "'+q+'".';
  setTimeout(function(){ranking=false;},50);
}
var timer=null;
function scan(){buildReadable();tagFlipButtons();rankSearch();}
function schedule(){clearTimeout(timer);timer=setTimeout(scan,250);}
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('input',schedule,true);
window.addEventListener('hashchange',function(){window.__mbiCardOpened=null;schedule();});
window.addEventListener('popstate',schedule);
schedule();
})();
