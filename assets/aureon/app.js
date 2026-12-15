// The dashboard preview on the homepage, and the payment outage demo below it.
// The figures come from figures.js, which Aureon's python/website.py works out from its database.
(()=>{
const pages=window.figures,root=document.querySelector('#aureon'),live=document.querySelector('#pulse')
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
const short=(v,unit)=>(v<0?'−':'')+Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(Math.abs(v))+unit
let page=0,metric=0,table=false,person=pages[7].chosen
const tip=document.createElement('div')
tip.className='atip';tip.hidden=true;document.body.append(tip)

const legend=c=>'<p class="alegend">'+c.series.map(([k,color])=>'<span><i style="background:'+color+'"></i>'+k+'</span>').join('')+'</p>'
function scale(lo,hi){
 const rough=(hi-lo)/4||1,size=10**Math.floor(Math.log10(rough)),step=[1,2,2.5,5,10].map(n=>n*size).find(n=>n>=rough)
 const ticks=[];for(let v=Math.floor(lo/step)*step;v<hi+step*.999;v+=step)ticks.push(+v.toFixed(6))
 return ticks
}
function bars(c){
 const all=c.rows.flatMap(r=>[r[1],r[2]||0]),lo=Math.min(0,...all),at=v=>100*(v-lo)/(Math.max(0,...all)-lo)
 return '<div class="arows">'+c.rows.map(([label,v,before,text,color],i)=>{
  const inside='<span>'+label+'</span><span class="atrack"><i class="'+(v<0?'minus':'')+'" style="left:'+at(Math.min(0,v))+'%;width:'+(at(Math.max(0,v))-at(Math.min(0,v)))+'%;background:'+color+'"></i>'+(lo<0?'<s style="left:'+at(0)+'%"></s>':'')+(before===null?'':'<u style="left:'+at(before)+'%"></u>')+'</span><b>'+text+'</b>'
  return c.pick?'<button class="arow" data-person="'+c.pick[i]+'" aria-pressed="'+(c.pick[i]===person)+'">'+inside+'</button>':'<div class="arow">'+inside+'</div>'
 }).join('')+'</div>'
}
function chart(c,width){
 const height=250,left=48,right=8,top=10,bottom=24,n=c.x.length,stack=c.kind==='stack'
 const sums=s=>c.x.map((_,i)=>c.series.reduce((t,r)=>t+(s*r[2][i]>0?r[2][i]:0),0)),values=stack?[...sums(1),...sums(-1)]:c.series.flatMap(s=>s[2])
 const ticks=scale(Math.min(0,...values),Math.max(0,...values)),lo=ticks[0],hi=ticks.at(-1)
 const band=(width-left-right)/n,x=i=>left+band*(i+.5),y=v=>top+(height-top-bottom)*(hi-v)/(hi-lo),every=Math.ceil(n/Math.max(2,Math.floor(width/85)))
 let out=ticks.map(v=>'<path d="M'+left+' '+y(v)+'H'+(width-right)+'" stroke="'+(v?'#e3e9f4':'#94a3b8')+'"/><text x="'+(left-8)+'" y="'+(y(v)+4)+'" text-anchor="end">'+short(v,c.unit)+'</text>').join('')
 out+=c.x.map((k,i)=>(n-1-i)%every?'':'<text x="'+(i===n-1?width-right:x(i))+'" y="'+(height-5)+'" text-anchor="'+(i===n-1?'end':'middle')+'">'+k+'</text>').join('')
 if(stack){
  const up=Array(n).fill(0),down=Array(n).fill(0),w=Math.min(26,band*.7)
  c.series.forEach(([,color,v])=>v.forEach((d,i)=>{
   if(!d)return
   const pile=d>0?up:down,from=pile[i];pile[i]+=d
   const a=y(Math.max(from,pile[i])),h=y(Math.min(from,pile[i]))-a
   out+='<rect x="'+(x(i)-w/2)+'" y="'+a+'" width="'+w+'" height="'+Math.max(.5,h-(h>3?1:0))+'" fill="'+color+'"/>'
  }))
 }else c.series.slice().reverse().forEach(([,color,v])=>{out+='<polyline points="'+v.map((d,i)=>x(i)+','+y(d)).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="2.5" stroke-linejoin="round"/><circle cx="'+x(n-1)+'" cy="'+y(v[n-1])+'" r="4" fill="'+color+'"/>'})
 return legend(c)+'<svg width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" role="img" aria-label="'+c.title+', '+c.x[0]+' to '+c.x[n-1]+'. Choose Table for the values.">'+out+c.x.map((k,i)=>'<rect class="ahit" data-at="'+i+'" x="'+(left+band*i)+'" y="0" width="'+band+'" height="'+(height-bottom)+'"/>').join('')+'</svg>'
}
const value=(v,unit)=>(v<0?'−':'')+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:unit?1:0})+unit
const list=c=>'<div class="scroll" tabindex="0"><table><thead><tr><th scope="col">'+(page===7?'Month':'Week to')+'</th>'+c.series.map(s=>'<th scope="col" class="num">'+s[0]+'</th>').join('')+'</tr></thead><tbody>'+c.x.map((k,i)=>'<tr><th scope="row">'+k+'</th>'+c.series.map(s=>'<td class="num">'+value(s[2][i],c.unit)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const main=()=>{const p=pages[page];return page===7?p.people.find(x=>x.id===person).main:p.trends?p.trends[metric]:p.main}
function drawMain(){
 const c=main(),box=root.querySelector('#achart')
 box.innerHTML=c.kind==='bars'?bars(c):table?list(c):chart(c,Math.max(240,box.clientWidth))
}
function show(){
 const p=pages[page],who=page===7?p.people.find(x=>x.id===person):p,c=main()
 const card=([label,now,change,good],i)=>{
  const inside=label+'<b>'+now+'</b><em class="'+(good===null?'':good?'good':'poor')+'">'+change+'</em>'
  return page===0&&i<3?'<button class="akpi" data-metric="'+i+'" aria-pressed="'+(metric===i)+'">'+inside+'</button>':'<div class="akpi">'+inside+'</div>'
 }
 root.innerHTML='<nav class="aside" aria-label="Dashboard pages"><strong><img src="assets/aureon/mark.svg" width="18" height="18" alt="">AUREON</strong>'+pages.map((x,i)=>'<button data-page="'+i+'" aria-pressed="'+(i===page)+'">'+x.name+'</button>').join('')+'</nav>'
 +'<div class="amain"><div class="atop"><h3>'+p.name+'</h3><small>'+(page===7?'All history to 30 Nov 2026':'1 Sep to 30 Nov 2026, against 2 Jun to 31 Aug')+' · USD</small></div><p class="aquestion">'+p.question+'</p>'
 +'<p class="anote" aria-live="polite">'+who.story+'</p><div class="akpis">'+who.cards.map(card).join('')+'</div>'
 +'<div class="acharts"><section class="acard"><div class="ahead"><h4>'+c.title+'</h4>'+(c.kind==='bars'?'':'<button id="swap">'+(table?'Chart':'Table')+'</button>')+'</div><p>'+c.note+'</p><div id="achart"></div></section><section class="acard"><h4>'+p.side.title+'</h4><p>'+p.side.note+'</p>'+bars(p.side)+'</section></div></div>'
 drawMain()
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 let back
 if(b.dataset.page){page=+b.dataset.page;table=false;back='[data-page="'+page+'"]'}
 if(b.dataset.metric){metric=+b.dataset.metric;back='[data-metric="'+metric+'"]'}
 if(b.dataset.person){person=+b.dataset.person;back='[data-person="'+person+'"]'}
 if(b.id==='swap'){table=!table;back='#swap'}
 tip.hidden=true;show();root.querySelector(back).focus({preventScroll:true})
})
root.addEventListener('pointermove',e=>{
 const hit=e.target.closest?.('.ahit');tip.hidden=!hit;if(!hit)return
 const c=main(),i=+hit.dataset.at
 tip.innerHTML='<b>'+(page===7?'':'Week to ')+c.x[i]+'</b>'+c.series.map(s=>'<span><i style="background:'+s[1]+'"></i>'+s[0]+'</span><span>'+value(s[2][i],c.unit)+'</span>').join('')
 tip.style.left=Math.max(8,Math.min(e.clientX+14,innerWidth-tip.offsetWidth-8))+'px';tip.style.top=Math.max(8,e.clientY-tip.offsetHeight-12)+'px'
})
root.addEventListener('pointerleave',()=>{tip.hidden=true})
addEventListener('scroll',()=>{tip.hidden=true},{passive:true})
show()
let seen=root.clientWidth
new ResizeObserver(()=>{if(root.clientWidth!==seen){seen=root.clientWidth;drawMain()}}).observe(root)

let affected=0,outage=false,ack=false,paused=false,count=0,rows=[],history=[],filtered=false,incident=0
function tick(){
 const provider=['Nova','Atlas','Pacific'][count%3],failed=outage&&provider==='Nova'
 if(failed)affected++
 rows.unshift([++count,new Date().toLocaleTimeString(),provider,Math.floor(Math.random()*180+30),failed,incident])
 rows.length=Math.min(150,rows.length)
}
function draw(){
 let fil=document.documentElement.lang==='fil',t=(a,b)=>fil?b:a
 let fails=rows.filter(r=>r[4]&&r[5]===incident), active=affected>=3&&outage
 const button=(id,a,b)=>'<button id="'+id+'">'+t(a,b)+'</button>'
 const banner=active?(ack?t('Acknowledged','Kinilala'):t('Critical','Kritikal'))+' · Nova · '+affected+t(' failed payments',' nabigong bayad'):t('All providers online','Gumagana ang lahat ng provider')
 const top='<div class="atop"><strong>'+t('Payment monitor','Monitor ng bayad')+'</strong><small>'+t('SIMULATION · LOCAL TIME','SIMULASYON · LOKAL NA ORAS')+'</small>'+button('pause',paused?'Resume':'Pause',paused?'Ituloy':'I-pause')+'</div>'
 const status='<div class="signal '+(active?'bad':'')+'" role="status">'+banner+'</div>'
 const controls='<div class="abtn">'+(outage?(ack?'':button('ack','Acknowledge','Kilalanin'))+button('filter',filtered?'All payments':'Inspect failures',filtered?'Lahat ng bayad':'Suriin')+button('resolve','Resolve','Ayusin'):button('start','Simulate outage','Gayahin ang aberya'))+'</div>'
 const feed='<div class="afeed">'+(filtered?fails:rows).slice(0,5).map(r=>'<div><span>#'+r[0]+' · '+r[1]+'</span><span>'+r[2]+'</span><b>'+money(r[3])+'</b><span class="'+(r[4]?'red':'')+'">'+(r[4]?t('Failed','Bigo'):t('Paid','Bayad'))+'</span></div>').join('')+'</div>'
 if(live.dataset.state!==[fil,paused,ack,outage,filtered].join()){
 live.innerHTML=top+status+controls+feed+'<small>'+history.slice(0,3).join(' / ')+'</small>';live.dataset.state=[fil,paused,ack,outage,filtered].join()
 }else{live.querySelector('.afeed').outerHTML=feed;if(live.querySelector('.signal').textContent!==banner)live.querySelector('.signal').textContent=banner}
}
live.onclick=e=>{switch(e.target.id){
 case 'start':affected=0;outage=true;incident++;for(let i=0;i<9;i++)tick();break
 case 'ack':ack=true;break
 case 'pause':paused=!paused;break
 case 'filter':filtered=!filtered;break
 case 'resolve':history.unshift('✓ Nova #'+incident+' ('+affected+') · '+new Date().toLocaleTimeString());outage=ack=filtered=false;break
}draw()}
for(let i=0;i<5;i++)tick()
draw();setInterval(()=>{if(!paused&&!document.hidden){tick();draw()}},2400)
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
})()
