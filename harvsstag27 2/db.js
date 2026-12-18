(function(){
 var U=(window.SB_URL||'').replace(/\/$/,''),K=window.SB_KEY||'',ticks=[];
 function H(x){var h={apikey:K,'Content-Type':'application/json'};if(K.indexOf('eyJ')===0)h.Authorization='Bearer '+K;for(var k in x)h[k]=x[k];return h}
 function load(c){return fetch(U+'/rest/v1/kv?coll=eq.'+encodeURIComponent(c)+'&select=id,data',{headers:H(),cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('load');return r.json()})}
 var db={
  collection:function(c){return {onSnapshot:function(cb,err){
   var last=null;
   function tick(){return load(c).then(function(rows){var j=JSON.stringify(rows);if(j!==last){last=j;cb({docs:rows.map(function(r){return {id:r.id,data:function(){return r.data}}})})}}).catch(function(){if(err)err()})}
   ticks.push(tick);tick();
   var t=setInterval(function(){if(!document.hidden)tick()},6000);
   return function(){clearInterval(t)};
  }}},
  doc:function(path){var a=path.split('/');return {set:function(v){
   return fetch(U+'/rest/v1/kv?on_conflict=coll,id',{method:'POST',headers:H({Prefer:'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({coll:a[0],id:a[1],data:v})}).then(function(r){if(!r.ok)throw new Error('save');ticks.forEach(function(t){t()})});
  }}}
 };
 window.claude={use:function(){return Promise.resolve(U&&K&&U.indexOf('PASTE')<0?db:null)}};
})();
