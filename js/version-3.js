// Las letras empiezan contraídas y se sueltan al pasarles la mano (ratón o dedo).
// Si nadie las toca, se sueltan solas al avanzar por la página.
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){
    document.querySelector('h1').textContent='Fisioterapia para cuando algo aprieta.';
    return;
  }
  var ancho=function(){return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ancho'))};
  var max=ancho(),letras=[],palabras=[].slice.call(document.querySelectorAll('.palabra')),activo=false,previo=0;
  palabras.forEach(function(p,n){
    var suyas=[].map.call(p.textContent,function(c,i){
      var el=document.createElement('i');el.textContent=c;
      // desorden fijo: siempre la misma contractura
      var a=Math.sin((n+1)*12.9+i*78.2)*43758.5,b=a-Math.floor(a);
      return {el:el,meta:0,r:0,v:0,giro:(b-.5)*16,alto:((b*7)%1-.5)*.16};
    });
    p.textContent='';suyas.forEach(function(l){p.appendChild(l.el);pinta(l)});
    p.letras=suyas;letras=letras.concat(suyas);
    p.addEventListener('pointermove',function(e){toca(p,e)});
    p.addEventListener('pointerdown',function(e){toca(p,e)});
    p.addEventListener('click',function(){suelta(p)});
  });
  function pinta(l){
    var t=1-l.r;
    l.el.style.fontVariationSettings='"wdth" '+(50+(max-50)*l.r).toFixed(1)+',"wght" '+(600+300*t).toFixed(0);
    l.el.style.transform='translateY('+(l.alto*t).toFixed(3)+'em) rotate('+(l.giro*t).toFixed(2)+'deg)';
  }
  function toca(p,e){
    p.letras.forEach(function(l){
      var c=l.el.getBoundingClientRect(),d=Math.abs(e.clientX-(c.left+c.right)/2)/c.height;
      if(d<.75)l.meta=Math.min(1,l.meta+.16*(1-d/.75));
    });
    arranca();
  }
  function suelta(p){p.letras.forEach(function(l,i){setTimeout(function(){l.meta=1;arranca()},i*45)})}
  function arranca(){if(!activo){activo=true;previo=performance.now();requestAnimationFrame(paso)}}
  function paso(ahora){
    var dt=Math.min(.032,(ahora-previo)/1000),vivo=false;previo=ahora;
    letras.forEach(function(l){
      var f=(l.meta-l.r)*90-l.v*13;l.v+=f*dt;l.r+=l.v*dt;
      if(Math.abs(l.meta-l.r)>.002||Math.abs(l.v)>.01)vivo=true;else{l.r=l.meta;l.v=0}
      l.r=Math.max(0,Math.min(1,l.r));pinta(l);
    });
    if(vivo)requestAnimationFrame(paso);else activo=false;
  }
  function mira(){palabras.forEach(function(p){
    if(!p.hecha&&p.getBoundingClientRect().bottom<innerHeight*.3&&scrollY>40){p.hecha=true;suelta(p)}
  })}
  addEventListener('scroll',mira,{passive:true});
  addEventListener('resize',function(){max=ancho();letras.forEach(pinta)});
})();
