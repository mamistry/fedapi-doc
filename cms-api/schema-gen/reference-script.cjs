
(function(){
  var root=document.documentElement;
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  var links=[].slice.call(document.querySelectorAll('.side a[data-id]'));
  var order=links.map(function(a){return a.getAttribute('data-id')});
  var ids={};panels.forEach(function(p){ids[p.id]=p});
  var pager=document.getElementById('pager');
  var side=document.querySelector('.side');
  // pure helpers (also exercised by the build-time test)
  function resolveId(hash,known){var id=decodeURIComponent((hash||'').replace(/^#/,''));return known[id]?id:'home'}
  function neighbours(order,id){var i=order.indexOf(id);return{prev:i>0?order[i-1]:null,next:i>=0&&i<order.length-1?order[i+1]:null}}
  function matches(text,q){q=q.trim().toLowerCase();return !q||text.indexOf(q)!==-1}
  function show(){
    var id=resolveId(location.hash,ids);
    panels.forEach(function(p){p.classList.toggle('active',p.id===id)});
    links.forEach(function(a){var on=a.getAttribute('data-id')===id;a.classList.toggle('current',on);if(on){a.setAttribute('aria-current','page');var d=a.parentNode;while(d&&d!==side){if(d.tagName==='DETAILS')d.open=true;d=d.parentNode}try{a.scrollIntoView({block:'nearest'})}catch(e){}}else a.removeAttribute('aria-current')});
    var n=neighbours(order,id);
    function label(x){var a=document.querySelector('.side a[data-id="'+x+'"]');return a?a.textContent.replace(/deprecated|mock only/,'').trim():x}
    pager.innerHTML=(n.prev?'<a href="#'+n.prev+'">← '+label(n.prev)+'</a>':'<span></span>')+(n.next?'<a href="#'+n.next+'">'+label(n.next)+' →</a>':'<span></span>');
    document.title=ids[id].getAttribute('data-title')+' · cms-api reference';
    document.body.classList.remove('nav-open');
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',show);
  // citations: highlight the source entry instead of jumping
  document.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('a[data-src]');
    if(c){e.preventDefault();var p=c.closest('.panel');var li=p.querySelector('.sources li:nth-child('+c.getAttribute('data-src')+')');if(li){li.scrollIntoView({block:'center'});li.classList.add('hl');setTimeout(function(){li.classList.remove('hl')},1600)}}
  });
  // search
  var box=document.getElementById('nav-search');
  box.addEventListener('input',function(){
    var q=box.value;var items=[].slice.call(document.querySelectorAll('.nav-item'));
    items.forEach(function(li){li.style.display=matches(li.getAttribute('data-text'),q)?'':'none'});
    [].slice.call(document.querySelectorAll('details.group,details.section')).forEach(function(d){
      if(!q.trim()){d.style.display='';return}
      var any=[].some.call(d.querySelectorAll('.nav-item'),function(li){return li.style.display!=='none'});
      d.style.display=any?'':'none';if(any)d.open=true;
    });
  });
  document.getElementById('expand').addEventListener('click',function(){[].forEach.call(document.querySelectorAll('.side details'),function(d){d.open=true})});
  document.getElementById('collapse').addEventListener('click',function(){[].forEach.call(document.querySelectorAll('.side details'),function(d){d.open=false});show()});
  document.getElementById('menu-btn').addEventListener('click',function(){document.body.classList.toggle('nav-open')});
  if(typeof module!=='undefined')module.exports={resolveId:resolveId,neighbours:neighbours,matches:matches};
  show();
})();
