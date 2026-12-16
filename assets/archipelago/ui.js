
const titles=['Executive overview','Market landscape','Competitive benchmarking','Brand funnel','Customer profile','Geographic performance','Primary and multi-banking','Loyalty and switching','Product penetration','Usage and engagement','Cross-selling opportunities','Digital and channels','NPS and satisfaction','Drivers and priorities','Complaints and resolution','Voice of customer']
const {banks,waves,data}=window.study, entries=Object.entries, keys=Object.keys, view=document.querySelector('#view')
const params=new URLSearchParams(location.search)
let wave=keys(data).includes(params.get('wave'))?params.get('wave'):keys(data).at(-1),bank=keys(banks).includes(params.get('bank'))?params.get('bank'):'1',dim='age'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')
const fmt=(v,u='')=>v==null?'—':Number(v.toFixed(1)).toLocaleString('en-PH')+u
const stat=(title,value)=>`<div class="stat"><p>${title}</p><b>${value}</b></div>`
const panel=(title,content)=>`<article><h2>${title}</h2>${content}</article>`
const pick=(id,pairs,current)=>`<select aria-label="${id}" id="${id}">${pairs.map(([k,v])=>`<option value="${k}" ${current==k?'selected':''}>${esc(v)}</option>`).join('')}</select>`
function bars(title,rows,u='%',max=100){
 const low=Math.min(0,...rows.map(r=>r[1])),span=max-low
 return panel(title,rows.map(([k,v,hit])=>`<div class="row ${hit?'hit':''}"><span>${esc(k)}</span><div class="track"><i style="left:${100*(Math.min(0,v)-low)/span}%;width:${100*Math.abs(v)/span}%;${v<0?'background:#ca613b':''}"></i></div><b>${fmt(v,u)}</b></div>`).join(''))
}
function trend(title,key,u='%'){
 const series=entries(data).filter(([w,row])=>+w<=+wave&&row[bank]?.[key]!=null).slice(-12).map(([w,row])=>[waves[w],row[bank][key]])
 if(!series.length)return panel(title,'No observations')
 const vals=series.map(r=>r[1]),min=Math.min(...vals)-1,max=Math.max(...vals)+1
 const pts=series.map(([label,v],i)=>[30+i*470/Math.max(1,series.length-1),160-120*(v-min)/(max-min),label,v])
 return panel(title,`<svg class="chart" viewBox="0 0 530 200" role="img" aria-label="${series.join('; ')}"><path d="M30 40H500M30 100H500M30 160H500" stroke="#dce4ef"/><polyline points="${pts.map(([x,y])=>x+','+y).join(' ')}" stroke="#2459dc" fill="none" stroke-width="3"/>${pts.map(([x,y,l,v],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="#007e76"><title>${l} · ${fmt(v,u)}</title></circle>${(i%2===0&&i!==pts.length-2)||i===pts.length-1?`<text x="${x}" y="${y-12}" text-anchor="middle" font-size="14">${fmt(v,u)}</text>`:''}`).join('')}<text x="5" y="190">${series[0][0]}</text><text x="525" y="190" text-anchor="end">${series.at(-1)[0]}</text></svg><p>Up to 12 quarters ending ${waves[wave]} · axis scaled to observed range</p>`)
}
function insight(d,page){
 const top=i=>entries(d.products).filter(([,v])=>v[i]!=null&&(i===1?v[5]>=30:i===3?v[6]>=30:true)).sort((a,b)=>b[1][i]-a[1][i])[0]
 const product=i=>{const item=top(i);return item?esc(item[0])+' leads at '+fmt(item[1][i],'%')+'. ':'No eligible comparison. '}
 const weakest=['trust','fees','service','app','branch','atm','ces'].filter(k=>d[k]!=null).sort((a,b)=>d[a]-d[b])[0]
 return [
  'Of every 100 users, about '+Math.round(100*d.primary/d.reach)+' call this their main bank. Compare the other banks they use before targeting new accounts.',
  'Reach exceeds primary share by '+fmt(d.reach-d.primary)+' percentage points. Ask secondary users where their salary lands.',
  'NPS is '+fmt(d.score)+' points. Compare complaint resolution before setting a service target.',
  'Awareness exceeds use by '+fmt(d.funnel[0]-d.funnel[2])+' points. Review where prospective customers drop out.',
  'Inspect the age and income mix together with satisfaction before choosing a target segment.',
  'Open Crosstabs and select region to check sample sizes before interpreting local NPS.',
  fmt(d.multi,'%')+' also use another bank. Check whether fees or access explain why they split their money.',
  fmt(d.switching,'%')+' say they might switch. Compare this with actual churn before forecasting losses.',
  product(0)+'Check usage among owners before expanding distribution.',
  product(1)+'Compare products with at least 30 owners. Investigate activation barriers for less active products.',
  product(3)+'Prioritize a pilot among interested non-owners. Intent does not guarantee purchase.',
  'Check channel volumes alongside satisfaction. People choose their own channels, so the groups may differ.',
  fmt(d.dist[2],'%')+' are detractors. Review comments and service recovery together.',
  'The lowest average rating is '+weakest.toUpperCase()+' at '+fmt(d[weakest])+'/5. Check the eligible base and driver analysis before investing.',
  d.tickets+' people reported complaints. Check unresolved cases first and compare with switching intent.',
  'These are distinct examples from '+d.voc+' comments. Use coded frequencies to assess how common each theme is.'
 ][page-1]||''
}
function render(){
 view.oninput=null
 const hash=location.hash.slice(1)||'1',page=+hash||1
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(+hash?'1':hash)))
 if(hash==='roi')return calculator()
 if(hash==='gallery'){
 view.innerHTML='<h1>Report gallery</h1><p>Choose a chapter. Your bank and quarter carry across the report.</p><div class="gallery">'+titles.map((t,i)=>`<a class="tile" href="#${i+1}"><span class="tag">${String(i+1).padStart(2,'0')} ↗</span>${t}</a>`).join('')+'</div>'
 return
 }
 const all=data[wave]
 if(!all[bank])bank=keys(all)[0]
 const d=all[bank],cross=hash==='cross'
 const controls=`<div class="tools">${cross?'<b>Compare segments</b>':`<div class="paging"><a href="#${page===1?16:page-1}" aria-label="Previous">←</a>${pick('Chapter',titles.map((t,i)=>[i+1,`${i+1} / 16 · ${t}`]),page)}<a href="#${page===16?1:page+1}" aria-label="Next">→</a></div>`}${pick('Bank',keys(all).map(k=>[k,banks[k]]),bank)}${pick('Quarter',entries(waves).reverse(),wave)}</div>`
 const rank=(title,key,u='%')=>bars(title,entries(all).map(([k,x])=>[banks[k],x[key],k===bank]).sort((a,b)=>b[1]-a[1]),u)
 const cut=(title,k,i=1)=>bars(title,entries(d.cuts[k]).map(([label,v])=>[label,v[i]]),i===2?'':'%')
 const products=(title,i)=>bars(title,entries(d.products).map(([k,v])=>[k,v[i]]).sort((a,b)=>b[1]-a[1]),i===2?'':'%',i===2?Math.max(1,...Object.values(d.products).map(v=>v[i])):100)
 const table=()=>panel(`Bank users by ${dim}`,`<div class="scroll"><table><thead><tr>${['Group','Base','Mix %','NPS','CSAT %','Switch %','Main bank %'].map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${entries(d.cuts[dim]).map(([k,v])=>`<tr><td>${esc(k)}${v[0]<30?" · Low base":""}</td>${v.map((x,i)=>`<td style="background:rgba(36,89,220,${i?Math.max(0,x)/600:0})">${fmt(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>Main bank % is the share of this group’s bank users naming it as primary. Interpret small bases cautiously.</p>`)
 const panels=[
 ()=>[trend('Main bank share','primary'),trend('Net Promoter Score','score','')],
 ()=>[rank('Reach · all interviews','reach'),rank('Main bank share · all interviews','primary')],
 ()=>[rank('Net Promoter Score','score',''),rank('Satisfied customers · ratings 4–5','happy')],
 ()=>[bars('Share of all interviews',['Aware','Consider','Use'].map((k,i)=>[k,d.funnel[i]])),trend('Bank reach','reach')],
 ()=>[cut('Age mix','age'),cut('Income mix','income')],
 ()=>[cut('Where customers live','region'),cut('NPS by region','region',2)],
 ()=>[bars('Bank relationships',[['Uses multiple banks',d.multi],['Mean wallet share',d.wallet],['Names bank as main',100*d.primary/d.reach]]),trend('Uses multiple banks','multi')],
 ()=>[trend('Switching intent','switching'),cut('Switching intent by age','age',4)],
 ()=>[products('Ownership · eligible users',0),products('Product awareness',4)],
 ()=>[products('Active in past month · owners',1),products('Monthly uses per owner',2)],
 ()=>[products('Intent among non-owners',3),products('Current ownership',0)],
 ()=>[cut('Channel mix','channel'),cut('Satisfaction by channel','channel',3)],
 ()=>[bars('Recommendation mix',['Promoters','Passives','Detractors'].map((k,i)=>[k,d.dist[i]])),trend('Satisfied customers · ratings 4–5','happy')],
 ()=>[bars('Experience ratings · out of 5',['trust','fees','service','app','branch','atm','ces'].map(k=>[k.toUpperCase(),d[k]]).sort((a,b)=>a[1]-b[1]),'',5),cut('NPS by channel · descriptive only','channel',2)],
 ()=>[trend('Complaint rate','complaint'),trend(`Resolved · ${d.tickets} complaints this quarter`,'resolved')],
 ()=>[panel(`Selected comments · ${d.voc} responses with text`,d.comments.map(c=>`<blockquote>${esc(c)}</blockquote>`).join('')||'No comments available.'),trend('Comment count · unweighted','voc','')]
 ]
 view.innerHTML=controls+`<h1><img width="34" height="34" style="vertical-align:middle;margin-right:10px" src="bank-${bank}.svg" alt="">${cross?'Crosstabs':titles[page-1]}</h1><p>${esc(banks[bank])} · ${waves[wave]}${wave==='28'?' (provisional through 16 Dec)':''} · ${fmt(d.n)} users across ${fmt(d.base)} interviews</p><div class="kpis">${stat('Main bank share',fmt(d.primary,'%'))+stat('Reach',fmt(d.reach,'%'))+stat('NPS',fmt(d.score))+stat('Switching intent',fmt(d.switching,'%'))}</div>`+(cross?'':`<aside class="insight">${insight(d,page)}</aside>`)+(cross?'<div id="rx"></div>' :`<div class="split">${(panels[page-1]||panels[0])().join('')}</div>`)+`<p>Simulated Philippine banking study · weighted estimates, unweighted counts. Main bank share and reach use all interviews. NPS and switching use bank users. A dash indicates no observations.</p>`
 if(cross){window.renderCross(document.querySelector('#rx'),bank,wave);return}
 const key=wave+'-'+bank
 if(page===14&&window.details.drivers[key]){
  const factors=window.details.drivers[key]
  view.insertAdjacentHTML('beforeend',panel('Which attributes deserve investigation?',`<div class="scroll"><table><thead><tr><th>Factor</th><th>Performance / 5</th><th>NPS points per SD</th></tr></thead><tbody>${factors.map(([k,v])=>`<tr><td>${k.toUpperCase()}</td><td>${fmt(d[k])}</td><td>${fmt(v)}</td></tr>`).join('')}</tbody></table></div><p>Ordered by absolute association. Each slope shows the estimated NPS difference for a one standard deviation increase in that attribute, holding the other three constant. These associations do not establish cause.</p>`))
 }
 if(page===16&&window.details.themes[key]){
  const list=entries(window.details.themes[key]).sort((a,b)=>b[1]-a[1])
  view.insertAdjacentHTML('beforeend',bars('Coded themes · unweighted comment count',list,'',Math.max(...list.map(x=>x[1])))+'<p>One primary theme per comment. The offline codebook matches 21 simulated phrases across three languages. No AI inference was needed for this sample.</p>')
 }
 if(page===7){
  const overlap=window.details.overlap[key]||[]
  view.insertAdjacentHTML('beforeend',bars('Other banks used by these customers',overlap.map(([b,n,p])=>[banks[b]+' · n='+n,p]))+'<p>Weighted percentages of users of the selected bank. One user may appear in several rows. Select another bank above to reverse the comparison.</p>')
 }
 if([1,3,8,13].includes(page)&&window.details.tests[key]){
  const tests=window.details.tests[key]
  view.insertAdjacentHTML('beforeend',panel('Quarterly changes · '+waves[wave],'<div class="scroll"><table><thead><tr><th>Metric</th><th>Change</th><th>95% interval</th><th>Adjusted p</th></tr></thead><tbody>'+tests.map(([name,v,lo,hi,p])=>`<tr><td>${name}</td><td>${fmt(v)}</td><td>${fmt(lo)} to ${fmt(hi)}</td><td>${p==null?'—':p<.001?'&lt;0.001':p.toFixed(3)}</td></tr>`).join('')+'</tbody></table></div><p>NPS points or percentage points vs. the previous quarter. Pointwise intervals account for returning respondents. Holm adjustment applies to p-values across the current release. Simulated study only.</p>'))
 }
 const mark=new URL(location.href)
 mark.searchParams.set('bank',bank);mark.searchParams.set('wave',wave)
 view.insertAdjacentHTML('beforeend',`<p style="margin-top:16px"><a href="${esc(mark.href)}" target="_blank" rel="noopener">Open a bookmarkable copy of this view ↗</a></p>`)

}
document.querySelector('#reset').onclick=()=>{wave=keys(data).at(-1);bank='1';dim='age';window.resetCross();location.hash='1';render()}
view.onchange=e=>{
 const {id,value}=e.target
 if(id==='Chapter'){location.hash=value;return}
 if(id==='Quarter')wave=value
 else if(id==='Bank')bank=value
 else if(id==='Segment')dim=value
 else return
 render()
}
window.onhashchange=render


const assumptions=[12,1500,2,0.5,8,16,2,500,60,75000,5000]
function calculator(){
 const labels=['Surveys per year','Respondents per survey','Open ends per respondent','Minutes per open end','Cleaning hours per analyst per survey','Reporting hours per analyst per survey','Analysts','Labor rate (₱ per hour)','Time saved (%)','One-time setup (₱)','Monthly cost (₱)']
 view.innerHTML=`<h1>Survey automation ROI</h1><p>Illustrative assumptions · adjust the workload, time saved and costs to model your team.</p><div class="split">${panel('Your workflow','<div class="fields">'+labels.map((l,i)=>`<label>${l}<input type="number" min="0" ${i===8?'max="100"':''} step="any" value="${assumptions[i]}"></label>`).join('')+'</div>')}<article id="result" aria-live="polite"></article></div>`
 const update=()=>{
 const result=document.querySelector('#result')
 const inputs=[...view.querySelectorAll('input')]
 if(inputs.some(i=>!i.validity.valid||i.value==='')){result.textContent='Enter nonnegative values and a time saving from 0 to 100%.';return}
 inputs.forEach((el,i)=>assumptions[i]=el.valueAsNumber)
 const [surveys,n,ends,minutes,clean,report,staff,rate,saving,setup,monthly]=assumptions
 const coding=surveys*n*ends*minutes/60,manual=surveys*staff*(clean+report)+coding,hours=manual*saving/100,gross=hours*rate,cost=setup+12*monthly,net=gross-cost
 const php=v=>'₱'+fmt(Math.round(v))
 result.innerHTML=`<h2>First-year estimate</h2><div class="kpis">${stat('Net benefit',php(net))+stat('ROI',cost?fmt(net/cost*100,'%'):'—')+stat('Hours freed',fmt(hours))+stat('Setup payback',gross>monthly*12?fmt(setup/(gross/12-monthly),' mo'):'—')}</div>${bars('Annual hours',[['Today',manual],['After automation',manual-hours]],'',Math.max(1,manual))}<h2>${php(gross)} labor value − ${php(cost)} costs</h2><p>Open-end coding adds ${fmt(coding)} hours across the team. Cleaning and reporting hours are per analyst and exclude coding. The same time saving applies to all three tasks.</p><br><p>ROI divides net benefit by setup plus 12 monthly payments. Payback assumes evenly distributed work. Freed time represents capacity and may not translate into cash savings.</p>`
 }
 view.oninput=update
 update()
}
render()

