// Phone layout checker for docs/. Hash: ref=<sha or branch>&m=measure|show&w=390,320&p=watch.html,index.html[&click=css][&css=1]
(async function(){
var H={};var Q=location.href;Q=Q.indexOf('h.html?')>0?Q.split('h.html?')[1].split('#')[0]:location.hash.slice(1);Q.split('&').forEach(function(x){var i=x.indexOf('=');H[x.slice(0,i)]=decodeURIComponent(x.slice(i+1))});
var RAW='https://raw.githubusercontent.com/coreyalley704/sojo-website/'+(H.ref||'main')+'/docs/';
var out=document.getElementById('out');
function esc(s){return s.replace(/<\/script/gi,'<\\/script')}
async function load(p){
  var u=new URL(p.replace(/\/$/,'/index.html')||'index.html',RAW).href; if(p==='')u=RAW+'index.html';
  var t=await (await fetch(u)).text();
  t=t.replace(/<script[^>]*googletagmanager[^>]*>\s*<\/script>/gi,'');
  // root-absolute paths -> docs root
  t=t.replace(/((?:src|href|poster)=["'])\/(?!\/)/g,'$1'+RAW).replace(/url\((["']?)\/(?!\/)/g,'url($1'+RAW);
  var tags=t.match(/<link[^>]+rel=["']?stylesheet[^>]*>/gi)||[];
  for(const g of tags){var h=(g.match(/href=["']([^"']+)/)||[])[1];if(!h||/^https?:/.test(h)&&h.indexOf(RAW)!==0)continue;var cu=new URL(h,u).href;var c=await (await fetch(cu)).text();
    c=c.replace(/url\((["']?)(?!data:|https?:|#)([^"')]+)/g,function(_,q,x){return 'url('+q+new URL(x,cu).href});t=t.split(g).join('<style>'+c+'</style>')}
  var sc=t.match(/<script[^>]+src=["'][^"']+["'][^>]*>\s*<\/script>/gi)||[];
  for(const g of sc){var h2=(g.match(/src=["']([^"']+)/)||[])[1];if(/^https?:/.test(h2)&&h2.indexOf(RAW)!==0)continue;var su=new URL(h2,u).href;var j=await (await fetch(su)).text();
    var def=/defer/.test(g);var body='(function(){var __s='+JSON.stringify(su)+';Object.defineProperty(document,"currentScript",{configurable:true,get:function(){return {src:__s,getAttribute:function(){return __s},dataset:{}}}})})();'+j;
    if(def)t=t.split(g).join('').replace(/<\/body>(?![\s\S]*<\/body>)/i,function(){return '<script>'+esc(body)+'<\/script></body>'});else t=t.split(g).join('<script>'+esc(body)+'<\/script>')}
  var stub='<base href="'+u+'"><script>(function(){var f=window.fetch;window.fetch=function(a){var x=String(a&&a.url||a);if(x.indexOf("http")===0&&x.indexOf("raw.githubusercontent.com")<0)return Promise.reject(new Error("blocked in check"));return f.apply(this,arguments)};navigator.sendBeacon=function(){return true};window.gtag=function(){}})()<\/script>';
  return t.replace(/<head[^>]*>/i,function(m){return m+stub});
}
if(H.m==='show'){var t=await load(H.p||'');
  if(H.js)t=t.replace(/<\/body>(?![\s\S]*<\/body>)/i,function(){return '<script>setTimeout(function(){'+H.js+'},700)<\/script></body>'});
  document.open();document.write(t);document.close();return}
if(H.m==='sheet'){ // pages side by side at full height, vh frozen at an 844px phone
  document.body.style.cssText='margin:0;background:#f0f';out.remove();var ps=(H.p||'').split(','),w0=+(H.w||390),x=0;var K=[];
  var JL=(H.js||'').split('||');for(const p of ps){var J1=JL[K.length]||'';var t=await load(p);t=t.replace(/<meta (property|name="(twitter|desc|theme))[^>]*>/g,'').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'').replace(/<link rel="canonical"[^>]*>/g,'');
    t=t.replace(/(\d*\.?\d+)(svh|dvh|lvh|vh)\b/g,function(_,n){return (n*8.44).toFixed(1)+'px'});
    if(J1)t=t.replace(/<\/body>(?![\s\S]*<\/body>)/i,function(){return '<script>setTimeout(function(){'+J1+'},900)<\/script></body>'});
    var f=document.createElement('iframe');f.scrolling='no';f.style.cssText='border:0;position:absolute;top:0;left:'+x+'px;width:'+w0+'px;height:844px;background:#fff';x+=w0+10;f.srcdoc=t;document.body.appendChild(f);K.push(f)}
  function fit(){var m=0;K.forEach(function(f){try{var d=f.contentDocument;if(d&&d.body){var h=Math.min(d.body.scrollHeight,+(H.max||24000));if(h>200){f.style.height=h+'px';m=Math.max(m,h)}}}catch(e){}});document.body.style.height=m+'px';document.body.style.width=x+'px'}
  for(var i=0;i<12;i++){await new Promise(function(r){setTimeout(r,700)});fit()}
  document.title='SHEET READY';return}
function sel(e){var s=e.tagName.toLowerCase();if(e.id)s+='#'+e.id;if(e.className&&e.className.baseVal===undefined)s+='.'+String(e.className).trim().split(/\s+/).slice(0,3).join('.');return s}
function path(e){var a=[];for(var i=0;e&&e.tagName!=='BODY'&&i<4;i++){a.unshift(sel(e));e=e.parentElement}return a.join('>')}
var ALL=["2027/", "2027/lock-screens/", "404.html", "90-day.html", "about.html", "baptism.html", "beliefs.html", "christmas-at-sojo/", "christmas/", "contact.html", "discover-sojo.html", "discover-you.html", "give.html", "giving.html", "gods-plan.html", "groups.html", "grow-in-a-group.html", "hello/", "how-to-grow.html", "", "know-grow-go.html", "lead-a-group.html", "leaders.html", "live/archive/2026-10-04.html", "live/archive/2026-10-11.html", "live/", "make-room.html", "makeroom/", "mission.html", "missions.html", "next-gen.html", "next-steps.html", "one-thing/", "our-story.html", "partner.html", "plan-a-visit.html", "priest-learn.html", "priest.html", "privacy/", "recap/", "seminars.html", "serve.html", "sojo-kids.html", "sojo-ya.html", "sojo-yth.html", "sunday-admin/", "sunday/archive/2026-10-04.html", "sunday/archive/2026-10-11.html", "sunday/", "swag.html", "teams.html", "thread-and-vine.html", "try-5.html", "watch.html", "yada.html"];
var rep='';out.textContent='';var list=H.p==='ALL'?ALL:(H.p||'').split(',');var R=[];var idx=0;var WS=(H.w||'390').split(',').map(Number);
async function worker(){while(idx<list.length){var my=idx++;var p=list[my];var seen={};var acc='';
for(const w of WS){
  try{
  var html=await load(p);var f=document.createElement('iframe');f.style.cssText='border:0;width:'+w+'px;height:844px;position:absolute;left:0;top:0;visibility:hidden';document.body.appendChild(f);
  f.srcdoc=html;await new Promise(function(r){f.onload=r;setTimeout(r,9000)});await new Promise(function(r){setTimeout(r,900)});
  var d=f.contentDocument,W=f.contentWindow;
  if(H.js){W.eval(H.js);await new Promise(function(r){setTimeout(r,900)})}
  var L=[];var sw=d.documentElement.scrollWidth,vw=d.documentElement.clientWidth;
  L.push('== '+(p||'home')+' @'+w+' scrollW='+sw+' bodyW='+d.body.scrollWidth+' H='+d.documentElement.scrollHeight+(sw>vw?'  **SIDEWAYS**':''));
  function clipped(e){for(var q=e.parentElement;q&&q!==d.body&&q!==d.documentElement;q=q.parentElement){var o=W.getComputedStyle(q);if(o.overflowX!=='visible')return o.overflowX}return ''}
  function vis(e){var r=e.getBoundingClientRect();if(!r.width||!r.height)return false;var c=W.getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none')return false;for(var q=e;q&&q.nodeType===1;q=q.parentElement){if(+W.getComputedStyle(q).opacity<.05)return false}return true}
  function rgb(x){var m=x.match(/[\d.]+/g);return m?m.map(Number):null}
  function lum(a){a=a.slice(0,3).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
  function contrast(e,c){var f=rgb(c.color);if(!f||(f.length>3&&f[3]<.3))return 0;if(c.webkitTextFillColor&&/, 0\)$/.test(c.webkitTextFillColor))return 0;for(var q=e;q&&q.nodeType===1;q=q.parentElement){var s=W.getComputedStyle(q);if(s.backgroundImage!=='none')return 0;if(q.previousElementSibling&&/^(IMG|VIDEO)$/.test(q.previousElementSibling.tagName)&&s.position==='absolute')return 0;var b=rgb(s.backgroundColor);if(b&&(b.length<4||b[3]>.85)){var x=lum(f),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}}return 0}
  var K=0,O=0,T={},S={},I=[],C=0,D=0;
  d.querySelectorAll('body *').forEach(function(e){
    if(/^(SCRIPT|STYLE|OPTION|BR)$/.test(e.tagName)||e.ownerSVGElement)return;
    if(!vis(e))return;var r=e.getBoundingClientRect(),c=W.getComputedStyle(e);
    if(r.right>vw+1.5){var k=clipped(e);var pr=e.parentElement&&e.parentElement.getBoundingClientRect();
      if(!k){if((!pr||pr.right<=vw+1.5||r.right>pr.right+1.5)&&O++<9)L.push(' WIDE '+path(e)+' left='+Math.round(r.left)+' w='+Math.round(r.width)+' right='+Math.round(r.right))}
      else if(k==='hidden'||k==='clip'){var tx=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()});if(tx&&C++<6)L.push(' CUT(text past edge, '+k+') '+path(e)+' right='+Math.round(r.right)+' "'+e.textContent.trim().slice(0,40)+'"')}}
    if(r.left<-1.5&&!clipped(e)&&r.right>4&&D++<5)L.push(' OFFLEFT '+path(e)+' left='+Math.round(r.left));
    var own=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim().length>1});
    if(e.hidden&&c.display!=='none')L.push(' HIDDEN-BUT-SHOWN '+path(e));
    if(own){var cr=contrast(e,c);if(cr&&cr<2.4&&K++<12)L.push(' FAINT '+cr.toFixed(1)+' '+path(e)+' "'+e.textContent.trim().slice(0,36)+'"');
    var fs=parseFloat(c.fontSize);if(fs<11.2){var kk=sel(e)+' '+fs.toFixed(1);S[kk]=(S[kk]||0)+1}
      if(e.scrollWidth>e.clientWidth+2&&c.overflowX!=='visible'&&c.display!=='inline'&&c.overflowX!=='auto'&&C++<8)L.push(' CUT '+path(e)+' '+e.scrollWidth+'>'+e.clientWidth+' "'+e.textContent.trim().slice(0,40)+'"')
      if(e.scrollWidth>e.clientWidth+3&&c.overflowX==='visible'&&c.display!=='inline'&&!/^inline/.test(c.display)&&C++<8)L.push(' SPILL '+path(e)+' '+e.scrollWidth+'>'+e.clientWidth+' "'+e.textContent.trim().slice(0,40)+'"')}
    if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)&&!/checkbox|radio|range|hidden|submit|button/.test(e.type)&&parseFloat(c.fontSize)<16)I.push(sel(e)+' '+c.fontSize);
    if(/^(A|BUTTON|SUMMARY)$/.test(e.tagName)&&c.display!=='inline'){if(r.height<34||r.width<30){var k2=sel(e)+' '+Math.round(r.width)+'x'+Math.round(r.height);T[k2]=(T[k2]||0)+1}}
    if(e.tagName==='IMG'&&e.naturalWidth&&c.objectFit==='fill'){var a=r.width/r.height,b=e.naturalWidth/e.naturalHeight;if(Math.abs(a/b-1)>.06&&c.transform==='none')L.push(' STRETCH '+path(e)+' '+a.toFixed(2)+' vs '+b.toFixed(2))}
    if(/^(IFRAME|VIDEO)$/.test(e.tagName))L.push(' MEDIA '+path(e)+' '+Math.round(r.width)+'x'+Math.round(r.height)+' left='+Math.round(r.left));
  });
  function lst(n,o,m){var k=Object.keys(o);if(k.length)L.push(' '+n+' '+k.slice(0,m).map(function(x){return x+(o[x]>1?' x'+o[x]:'')}).join(' | ')+(k.length>m?' +'+(k.length-m):''))}
  lst('SMALLTEXT',S,14);lst('SMALLTAP',T,14);if(I.length)L.push(' ZOOMINPUT '+I.join(' | '));
  var hd=L.shift();L=L.filter(function(x){var k=x.replace(/\d+/g,'');if(seen[k])return false;seen[k]=1;return true});acc+=[hd].concat(L).join('\n')+'\n';f.remove();
  }catch(x){acc+='== '+p+' @'+w+' ERROR '+x+'\n'}
}
R[my]=acc}}
var ws=[];for(var i=0;i<6;i++)ws.push(worker());await Promise.all(ws);
out.textContent=R.join('')+'DONE';
})();
