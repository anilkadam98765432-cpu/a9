(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var SV={"running": "M6 30h12M26 30h12M46 30h12M66 30h12M86 30h12", "back": "M6 30h20M26 30h20M46 30h20M66 30h20M86 30h14", "ladder": "M10 20v20M24 20v20M38 20v20M52 20v20M66 20v20M80 20v20M94 20v20M10 20h14M24 40h14M38 20h14M52 40h14M66 20h14M80 40h14", "slip": "M6 22l10 16M26 22l10 16M46 22l10 16M66 22l10 16M86 22l10 16", "blanket": "M6 40h96M12 40V18M28 40V18M44 40V18M60 40V18M76 40V18M92 40V18", "whip": "M8 40L20 18M24 40L36 18M40 40L52 18M56 40L68 18M72 40L84 18M88 40L100 18"};
var JOB={hem:{s:'slip',n:'Slip stitch',d:'Hidden in the fold of the hem, with only a tiny speck on the outside.',st:['Pin the hem back at its old fold line.','Catch one or two threads of the outer fabric, then slide the needle inside the fold for 1 cm.','Repeat all round, keeping the thread relaxed so the hem does not pucker.']},
seam:{s:'back',n:'Backstitch',d:'A strong, continuous line that replaces the broken machine seam.',st:['Turn the garment inside out and pin the seam on the old line.','Start 1 cm into the intact seam, then sew backstitch along the gap.','Overlap 1 cm of intact seam at the far end and finish with two small stitches.']},
button:{s:'running',n:'Shank stitch',d:'Straight stitches through the button holes, wrapped into a short shank.',st:['Knot a doubled thread and come up where the button belongs.','Lay a matchstick across the button and stitch through the holes six or seven times.','Remove the stick, wind thread round the stitches and knot on the back.']},
patch:{s:'running',n:'Running stitch',d:'Rows of even running stitch hold a patch and reinforce worn fabric around it.',st:['Cut a patch 2 cm larger than the hole all round and round the corners.','Pin it behind the hole and stitch parallel rows across the whole area.','Finish the edges with whipstitch or blanket stitch to stop lifting.']},
close:{s:'ladder',n:'Ladder stitch',d:'Small stitches hop between two folded edges and disappear when pulled tight.',st:['Fold both edges in along the seam line.','Take a small stitch along one fold, then straight across into the other fold.','Every few stitches pull the thread gently so the gap closes invisibly.']},
edge:{s:'blanket',n:'Blanket stitch',d:'Looped stitches that wrap and lock a raw edge.',st:['Come up 5 mm in from the edge.','Go down a little further along, then bring the needle up through the loop at the edge.','Keep the stitches evenly spaced and the same depth.']}};
var FAB={woven:['General-purpose polyester','Sharps, size 7 to 9'],knit:['Polyester, which has a little stretch','Ballpoint, so it slips between loops'],denim:['Heavy-duty or topstitching thread','Large sharps or denim needle, with a thimble'],fine:['Fine silk or 100 weight polyester','Fine sharps, size 10 to 12']};
var J='hem',F='woven';function pk(){var j=JOB[J],f=FAB[F],s=j.s;if(J==='edge'&&F==='knit'){s='whip';}var p=$('pk-path');p.setAttribute('d',SV[s]);p.style.animation='none';void p.getBoundingClientRect();p.style.animation='';
 $('pk-n').textContent=(J==='edge'&&F==='knit')?'Whipstitch':j.n;$('pk-d').textContent=(J==='edge'&&F==='knit')?'Diagonal stitches over the edge stretch with knit fabric better than blanket stitch.':j.d;$('pk-t').textContent=f[0]+(J==='patch'&&F!=='fine'?', or embroidery floss for a visible patch':'');$('pk-nd').textContent=f[1];
 $('pk-s').innerHTML=j.st.map(function(x){return '<li>'+x+'</li>';}).join('')+(F==='knit'?'<li>Stretch the fabric slightly as you sew so the stitches do not snap.</li>':F==='fine'?'<li>Use tiny stitches and test on a hidden seam allowance first.</li>':'');}
if($('pk-j')){all('#pk-j button').forEach(function(b){b.addEventListener('click',function(){J=b.dataset.j;all('#pk-j button').forEach(function(x){x.classList.toggle('on',x===b);});pk();});});all('#pk-f button').forEach(function(b){b.addEventListener('click',function(){F=b.dataset.f;all('#pk-f button').forEach(function(x){x.classList.toggle('on',x===b);});pk();});});pk();}
var L=0;function mm(){var s=+$('mm-s').value,w=+$('mm-w').value,v=+$('mm-v').value;$('mm-sv').textContent=s===0?'Under 1 cm':s+' cm';$('mm-wv').textContent=['Sound','Thinning','Worn through'][w];$('mm-vv').textContent=new Array(v+1).join('♥');
 var sc=s*4+w*22+[0,10,14,20][L]-v*8+20;sc=Math.max(0,Math.min(100,sc));var r,d;
 if(L===0&&s<=6&&w<2){r='Mend it invisibly';d='A seam repair is quick and hidden. Use backstitch in matching thread from the inside.';}
 else if(sc<35){r='Mend it invisibly';d='Small and contained: a neat darn or slip-stitched repair in a matching colour will barely show.';}
 else if(sc<65){r='Mend it visibly';d='A patch with rows of running stitch, or a colourful darn, will reinforce the area and look intentional.';}
 else if(v>=4){r='Take it to a tailor';d='The damage is large or close to tricky details, but the garment matters to you. A professional repair is worth it.';}
 else{r='Retire and reuse';d='Large damage on a piece you are not attached to. Cut it into patches and cleaning cloths for future mends.';}
 $('mm-r').textContent=r;$('mm-d').textContent=d;$('mm-n').style.transform='rotate('+(-90+sc*1.8)+'deg)';}
if($('mm-s')){['mm-s','mm-w','mm-v'].forEach(function(i){$(i).addEventListener('input',mm);});all('#mm-l button').forEach(function(b){b.addEventListener('click',function(){L=+b.dataset.l;all('#mm-l button').forEach(function(x){x.classList.toggle('on',x===b);});mm();});});mm();}
})();
