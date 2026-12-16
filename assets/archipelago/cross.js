
(()=>{
const dims={age:'Age',income:'Income',gender:'Gender',region:'Region',area:'Area',employment:'Employment',education:'Education',channel:'Channel',digital:'Digital score',ofw:'OFW status',civil:'Civil status',occupation:'Occupation',bank_count:'Number of banks'}
const metrics=['Base (n)','NPS','CSAT %','Switching %','Main bank %','Complaint %','Wallet share %']
let dim='age',measure=1,weighted=1,detail=''
window.resetCross=()=>{dim='age';measure=1;weighted=1;detail=''}
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')
const select=(label,id,options,current)=>`<label>${label}<select data-key="${id}">${Object.entries(options).map(([k,v])=>`<option value="${k}" ${k==current?'selected':''}>${v}</option>`).join('')}</select></label>`
window.renderCross=function renderCross(rx,bank,wave){
 const rows=window.crossData[wave],names=window.study.banks
 const ids=[bank,...Object.keys(rows).filter(k=>k!==bank)]
 const labels=[...new Set(ids.flatMap(k=>Object.keys(rows[k][dim])))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))
 if(dim==='income')labels.sort((a,b)=>parseInt(a.replace(/\D/g,'').slice(0,2))-parseInt(b.replace(/\D/g,'').slice(0,2))||Number(!a.startsWith('<'))-Number(!b.startsWith('<')))
 const get=(r,m)=>r[m?m+weighted*6:0]
 const format=(r,m)=>r?get(r,m).toFixed(m?1:0)+(r[0]<30?' *':''):'—'
 const cell=(r,m)=>{
 if(!r)return '<td>—</td>'
 const v=get(r,m),color=v<0?'192,77,36':'36,89,220'
 return `<td title="n = ${r[0]}" style="background:rgba(${color},${Math.min(.25,Math.abs(v)/400)})">${format(r,m)}</td>`
 }
 const line=(label,i)=>`<tr><th scope="row" style="position:sticky;left:0;background:#fff">${i<0?'All users':`<button type="button" data-row="${i}" aria-expanded="${detail===label}" style="border:0;background:none;font:inherit;cursor:pointer;padding:4px;color:#2459dc">${detail===label?'−':'+'} ${escape(label)}</button>`}</th>${ids.map(k=>cell(i<0?rows[k].All['All users']:rows[k][dim][label],measure)).join('')}</tr>`+(i>=0&&detail===label?metrics.map((m,j)=>`<tr><td style="padding-left:22px">${m}</td>${ids.map(k=>cell(rows[k][dim][label],j)).join('')}</tr>`).join(''):'')
 rx.innerHTML=`<article><div class="tools">${select('Rows','dim',dims,dim)}${select('Measure','metric',metrics,measure)}${select('Estimates','weight',['Unweighted','Weighted'],weighted)}</div>
 <p>Selected bank first. Scroll across for peers. Select a row to expand all measures. * Fewer than 30 users, interpret cautiously. — No observations.</p>
 <div class="scroll" tabindex="0" style="overflow:auto;margin:12px 0"><table style="width:max-content;min-width:100%;border-collapse:separate;border-spacing:0"><thead><tr><th style="position:sticky;left:0;background:white">${dims[dim]}</th>${ids.map(k=>`<th scope="col" style="min-width:124px;max-width:148px;white-space:normal;color:${k===bank?'#007e76':'#102642'}">${escape(names[k])}</th>`).join('')}</tr></thead><tbody>${line('',-1)}${labels.map(line).join('')}</tbody></table></div>
 <p>Base counts are always unweighted. Each column describes users of that bank within the row. Main bank % counts those naming it as primary. CSAT uses ratings 4–5. Users can appear in several columns. Blue shading indicates magnitude, orange indicates negative NPS.</p></article>`
 rx.onchange=e=>{
 e.stopPropagation()
 const {dataset,value}=e.target
 if(dataset.key==='dim'){dim=value;detail=''}
 if(dataset.key==='metric')measure=+value
 if(dataset.key==='weight')weighted=+value
 renderCross(rx,bank,wave)
 rx.querySelector(`[data-key="${dataset.key}"]`).focus({preventScroll:true})
 }
 rx.onclick=e=>{
 if(e.target.dataset.row===undefined)return
 e.stopPropagation()
 const index=+e.target.dataset.row
 detail=detail===labels[index]?'':labels[index]
 const left=rx.querySelector('.scroll').scrollLeft
 renderCross(rx,bank,wave)
 rx.querySelector('.scroll').scrollLeft=left
 rx.querySelector(`[data-row="${index}"]`).focus({preventScroll:true})
 }
}
})()

