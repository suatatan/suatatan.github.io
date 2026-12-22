'use strict';
const KEY='suatatan.youtube-universitesi.watched.v1';
const $=id=>document.getElementById(id);
let videos=[],status='all',watched=new Set(),installPrompt=null;
function warn(message){$('notice').textContent=message;$('notice').hidden=false;}
function loadWatched(){try{const data=JSON.parse(localStorage.getItem(KEY)||'[]');return new Set(Array.isArray(data)?data.filter(x=>typeof x==='string'):[]);}catch{warn('İzleme geçmişi okunamadı; tarayıcı depolama ayarlarını kontrol et.');return new Set();}}
function saveWatched(){try{localStorage.setItem(KEY,JSON.stringify([...watched]));}catch{warn('Tarayıcı izleme durumunu kalıcı olarak kaydedemedi.');}}
watched=loadWatched();
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function link(url,cls,text){const a=element('a',cls,text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function normalize(s){return s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');}
function render(){
 const n=videos.filter(v=>watched.has(v.id)).length,total=videos.length;
 $('watchedCount').textContent=n;$('totalCount').textContent=total;$('percentage').textContent=(total?Math.round(n/total*100):0)+'%';$('progress').max=total||1;$('progress').value=n;
 $('remaining').textContent=total?n===total?'Tebrikler, tüm videoları tamamladın!':(total-n)+' video izlemeyi bekliyor.':'Henüz video yok.';
 const terms=normalize($('search').value.trim()).split(/\s+/).filter(Boolean),cat=$('category').value;
 const visible=videos.filter(v=>(status==='all'||(status==='watched')===watched.has(v.id))&&(!cat||v.category===cat)&&terms.every(t=>normalize([v.title,v.creator,v.category,v.description].join(' ')).includes(t)));
 $('results').textContent=visible.length+' video';
 const grid=$('videos');grid.replaceChildren();grid.setAttribute('aria-busy','false');
 if(!visible.length){grid.append(element('p','empty','Bu filtreyle eşleşen video yok.'));return;}
 for(const v of visible){
  const done=watched.has(v.id),url='https://www.youtube.com/watch?v='+encodeURIComponent(v.id),card=element('article','video'+(done?' watched':''));
  const thumb=link(url,'thumb');thumb.setAttribute('aria-label',v.title+' — YouTube’da aç');
  const img=element('img');img.src='https://i.ytimg.com/vi/'+encodeURIComponent(v.id)+'/mqdefault.jpg';img.alt='';img.loading='lazy';img.decoding='async';img.addEventListener('error',()=>img.remove(),{once:true});thumb.append(img);
  const play=element('span','play','▶');play.setAttribute('aria-hidden','true');thumb.append(play);
  const body=element('div','card-body'),meta=element('div','meta');meta.append(element('span','category',v.category));if(done)meta.append(element('span','badge','✓ İzlendi'));body.append(meta);
  const heading=element('h3');heading.append(link(url,'',v.title));body.append(heading,element('p','creator',v.creator),element('p','description',v.description));
  const actions=element('div','actions'),open=link(url,'watch','▶ İzle'),toggle=element('button','toggle',done?'✓ İzlendi':'İzledim ✓');toggle.type='button';toggle.dataset.videoId=v.id;toggle.setAttribute('aria-pressed',String(done));toggle.title=done?'İzlenmedi olarak işaretle':'İzlendi olarak işaretle';toggle.setAttribute('aria-label',v.title+': '+toggle.title);
  toggle.addEventListener('click',()=>{if(watched.has(v.id))watched.delete(v.id);else watched.add(v.id);saveWatched();render();const replacement=[...document.querySelectorAll('.toggle')].find(b=>b.dataset.videoId===v.id);if(replacement)replacement.focus();else document.querySelector('[data-status][aria-pressed=true]').focus();});
  actions.append(open,toggle);body.append(actions);card.append(thumb,body);grid.append(card);
 }
}
document.querySelectorAll('[data-status]').forEach(b=>b.addEventListener('click',()=>{status=b.dataset.status;document.querySelectorAll('[data-status]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();}));$('category').addEventListener('change',render);$('search').addEventListener('input',render);
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){watched=loadWatched();render();}});
async function start(){try{const response=await fetch('./videos.json',{cache:'no-cache'});if(!response.ok)throw Error('Liste yüklenemedi');const data=await response.json();if(!Array.isArray(data))throw Error('Geçersiz liste');videos=data.filter(v=>/^[A-Za-z0-9_-]{11}$/.test(v.id)&&typeof v.title==='string'&&typeof v.creator==='string'&&typeof v.category==='string'&&typeof v.description==='string');const cats=[...new Set(videos.map(v=>v.category))].sort((a,b)=>a.localeCompare(b,'tr'));for(const c of cats){const option=element('option','',c);option.value=c;$('category').append(option);}render();}catch{const grid=$('videos');grid.setAttribute('aria-busy','false');grid.replaceChildren(element('p','empty','Video listesi yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.'));}}
start();
const installed=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
if(installed())$('install').hidden=true;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
$('install').addEventListener('click',async()=>{if(installPrompt){const p=installPrompt;installPrompt=null;try{await p.prompt();const choice=await p.userChoice;if(choice.outcome==='accepted')$('install').hidden=true;}catch{$('installHelp').showModal();}}else $('installHelp').showModal();});
$('closeHelp').addEventListener('click',()=>$('installHelp').close());window.addEventListener('appinstalled',()=>{$('install').hidden=true;installPrompt=null;});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
