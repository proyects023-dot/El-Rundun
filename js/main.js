(function(){
  var wave=document.getElementById('wave');
  var cols=['var(--teal)','var(--gold)','var(--pink)','var(--green)'];
  var n=60,html='';
  for(var i=0;i<n;i++){
    var h=(0.25+0.75*Math.abs(Math.sin(i*0.37)*Math.cos(i*0.11+1))).toFixed(2);
    html+='<i data-g="'+(i%4)+'" style="--c:'+cols[i%4]+';--h:'+h+';--d:-'+((i*0.13)%1.4).toFixed(2)+'s"></i>';
  }
  wave.innerHTML=html;
  document.querySelectorAll('.vwave').forEach(function(w){var s='';for(var i=0;i<48;i++){var h=(0.25+0.75*Math.abs(Math.sin(i*0.41)*Math.cos(i*0.13+1))).toFixed(2);s+='<i style="--h:'+h+';--d:-'+((i*0.11)%1.4).toFixed(2)+'s"></i>'}w.innerHTML=s});
  var views=['entrevistas','musica','humor','notas'];
  var home=document.getElementById('inicio');
  function route(){
    var h=decodeURIComponent(location.hash.slice(1));
    var cur=views.indexOf(h)>-1?h:null;
    document.querySelectorAll('.view').forEach(function(v){v.hidden=v.id!=='v-'+cur});
    home.hidden=!!cur;
    document.title=cur?document.getElementById('v-'+cur).dataset.title+' | El Rundun en vivo':'El Rundun en vivo';
    if(cur||!h){window.scrollTo(0,0)}
    else{var el=document.getElementById(h);if(el){el.scrollIntoView()}}
  }
  window.addEventListener('hashchange',route);
  route();
  var c=document.getElementById('copy');
  c.addEventListener('click',function(){
    var done=function(){c.textContent='Mail copiado';setTimeout(function(){c.textContent='Copiar el mail'},2000)};
    if(navigator.clipboard){navigator.clipboard.writeText('elrundun@gmail.com').then(done,function(){})}
  });
})();
