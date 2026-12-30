const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),money=v=>'$'+(+v).toFixed(2),esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const icons=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M5 4h14v17l-7-5-7 5z','M3 4h18v13H9l-6 4z M7 9h10 M7 13h6','M3 5h7l2 3h9v12H3z','M3 18V6m6 12v-6m6 6V9m6 9V3']
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>',link=(u,t)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>',names=['Catalog','Compare','Suppliers','Documents','API & costs']
let storage;try{storage=window.localStorage}catch{};const state=JSON.parse(storage?.getItem('fsPublicDesk1')||'{"saved":[],"records":{}}'),save=()=>storage?.setItem('fsPublicDesk1',JSON.stringify(state))
const order=['PREPPER 1','DR-550UV','APX4000','PO26601','GMRS-PRO','IP-MX5','KG-V55','LTE-DR880UV','UNIWA F400','S380 US','BQ-H18 BM','TD-H9','K52S','AP200C','AP260C','AP588C','HP998','WT2','M9','UV-32 Pro','BQ-889','HX T280','T88PLUS']
const get=id=>rows.find(r=>r[11]===id)
function rank(id){
 const index=order.indexOf(get(id)[1])
 return index===-1?order.length:index+(id==='1601408319925'?6:0)
}
const ids=[...new Set(rows.map(r=>r[11]))].sort((a,b)=>rank(a)-rank(b))
const photo=(id,n=0)=>'img/'+id+'-'+n+'.jpg',bySku=s=>rows.find(r=>r[12]==s),rec=r=>state.records[r[12]]??={stage:'Screening',notes:'',checks:[]},short=r=>r[0].replace(/ (Electronic|Technology|Communications|Tel-Equipment).*$/,'').replace('Quanzhou ','').replace('Fujian ','')
function nav(){ $('nav').innerHTML=names.map((n,i)=>'<button class="'+(tab==i?'active':'')+'" onclick="go('+i+')">'+icon(i)+n+(i==1?' ('+state.saved.length+')':'')+'</button>').join('')}
let tab=0
function units(r){return r[1]=='BQ-889'?2:1}
function toggle(s){state.saved=state.saved.includes(s)?state.saved.filter(v=>v!=s):state.saved.concat(s);save();nav();if(tab===0)grid();if(tab===1)go(1);if(dlg.open)detail(s)}
function priceLabel(r){return additions[r[1]]?.basis || (r[7]!=null?'1 + freight':'Retail')}
function priceAt(r,i){
 const q=quoteFor(r)
 return q ? (expired(q,tierKeys[i])?null:q[tierKeys[i]]) : i===0?r[7]??r[5]:r[7+i]
}
const inboxLink=()=>link('https://i.alibaba.com/message/messenger.htm','Open Alibaba Messenger')
// A conversation can identify the model while the marketplace SKU is still ambiguous.
// Keep these dated observations separate from prices for exact offers.
const zhouxunReview = '<small class="manual-review">Zhouxun · M9, R7, HP938 and APX4000 · Alibaba Messenger · Manual page read <time datetime="2026-12-26T04:08-06:00">Dec 26, 2026 at 4:08 AM CST</time></small>'
const gpsReply = {
  date:'2026-12-26',
  capability:'The R7, HP938 and APX4000 require manual repeater selection as supplied. The stock HP938 needs a network for location.',
  test:'Zhouxun says the radio can store repeater pairs and tones. An earlier offer of GPS access for an app test did not identify a model or confirm offline operation.',
  grant:'Zhouxun reports Part 90 only for the R7 and HP938. Neither has a confirmed Part 95E GMRS grant.',
  quote:'Zhouxun plans to quote one GPS sample and batches of 100 and 500, delivered duty paid (DDP), with engineering costs shown separately. Prices and timing remain open. The supplier reports support for customer SIMs without specifying a model or U.S. carrier.'
}
function gpsUpdate(showEvidenceLink){
 const note=gpsReply
 return '<section class="gps-update" aria-label="Zhouxun GPS update">'+
  '<div class="gps-head"><strong>Offline repeater selection</strong><span>Supplier reply · '+note.date+'</span></div>'+
  '<p><b>Manual selection reported</b> · Zhouxun says you can select saved GMRS repeaters and tones manually on the R7, HP938 and APX4000. The stock radios cannot switch automatically by GPS.</p>'+
  '<p><b>GPS demo</b> · Zhouxun says the receiving radio can display the other radio’s bearing, latitude and longitude. The demo model is unconfirmed.</p>'+
  '<p><b>Engineering follow-up</b> · The supplier is checking whether our software could use GPS to pick a preloaded channel. Feasibility and cost are still open.</p>'+
  '<p><b>Goal</b> · Our software should use GPS and a stored list to select a nearby GMRS repeater and its tones automatically, without a phone, SIM or internet.</p>'+
  '<p><b>HONGXUN APX4000</b> · Zhouxun proposed a GPS version. One-button frequency pairing does not establish automatic repeater selection. <a href="?q=APX4000">See radio</a></p>'+
  '<p>The stock HP938 needs a network for location. Only Xinpoc can see it. '+esc(note.test)+'</p>'+
  '<p><b>U.S. M9</b> · Zhouxun reports 5 W. The listing advertises 10 W. This model lacks onboard GPS.</p>'+
  '<details><summary>R7 and HP938 pricing and certification</summary><p>'+esc(note.grant)+' '+esc(note.quote)+'</p></details>'+
  '<div class="gps-source">'+zhouxunReview+(showEvidenceLink?'<a href="?view=Evidence&amp;hx=gps#hongxun">Compare GPS models</a>':'')+'</div></section>'
}
const channel=q=>q.date?(q.source==='Alibaba'?'Alibaba Messenger':'Email'):''
const via=q=>q.date?channel(q)+' · '+q.date:''
const hasSeller=r=>/^https:\/\/(www\.)?alibaba\.com\/product-detail\//.test(r[13])
function factoryStatus(q){
 const status=q.closed?'Closed evaluation':q.date?'Supplier reply':'Awaiting reply'
 return `<div class="quoteHead"><b>${status}</b><span>${via(q)}</span></div>
 <div class="software"><span>Our GPS repeater app</span><strong>${q.software||(q.closed?'Unverified':'Pending')}</strong></div>`
}
function stockNote(q){
 return q.stockUnits ? q.stockUnits.toLocaleString('en-US')+' units reported in stock on '+q.stockDate : q.stock
}
function validityNotes(q,i){
 const k=tierKeys[i],hardware=q[k+'HardwareValidity'],freight=q[k+'FreightValidity']
 if(!i||(!hardware&&!freight))return []
 const notes=[]
 if(hardware)notes.push('Radio and cradle prices valid for '+hardware.toLowerCase())
 if(freight)notes.push('Shipping rate valid for '+freight)
 // The supplier gave a duration only. Flag older totals for review without assigning a hard expiry.
 if(freight==='2 weeks' && q[k+'Date'] && Date.parse(today())-Date.parse(q[k+'Date'])>=14*86400000)
  notes.push('Recheck shipping before using this total')
 return notes
}
function batchNotes(q,detail){
 const notes=[]
 if(q.batchTerms) notes.push([q.batchCarrier,q.batchTerms].filter(Boolean).join(' · '))
 if(detail && q.batchTerms==='DDP') notes.push('Freight, duties and taxes included')
 return notes
}
function gloheRank(r){
 return r[12]==='ap200c'?'Lowest cost of the three GLOHE models':''
}
function oemMinimum(q){return q?.moqBasis==='OEM'&&q.moq?'OEM minimum '+q.moq+' units':''}
function missingPrice(r,q,fallback=q.closed?'N/A':'Pending',tier){
 if(oemMinimum(q)&&tier>0&&[0,100,500][tier]<q.moq)return 'Below OEM min.'
 return r[0]==='GLOHE' && q?.software==='Not supported' ? 'Not quoted' : fallback
}
function extrasFor(q){
 const items=[q.sample&&q.batchSize&&q.batchTotal?money(q.batchTotal)+' total for '+q.batchSize+(expired(q,'batch')?' · expired':''):'',q.starting?'From '+money(q.starting)+(expired(q,'starting')?' · expired':''):'',q.setup!=null?q.setup?'Setup '+money(q.setup):'No setup fee':'',q.annual!=null?q.annual?'Annual fee '+money(q.annual)+' per radio':'No annual fee':'',q.leadDays?q.leadDays+' days to ship':'',q.delivery?(q.deliveryBasis==='Sample'?'Sample arrival ':'Arrival ')+q.delivery:'',oemMinimum(q)||(q.moq?'MOQ '+q.moq:''),stockNote(q),q.condition,q.access,q.ptt]
 return items.filter(Boolean).join(' · ')
}
function tierNotes(q,i,full){
 const notes=[], key=tierKeys[i], days=q[key+'Days'], volume=volumeQuote(q,i)
 if(!i && full && q.delivery && q.deliveryBasis==='Sample')notes.push('Sample arrival '+q.delivery)
 if(!i && full && q.sampleFOB!=null && q.sampleFreightTax!=null)
  notes.push(money(q.sampleFOB)+' FOB + '+money(q.sampleFreightTax)+' freight and tax')
 if(volume){
  if(full)notes.push(money(volume.fees)+' freight and tax for '+volume.qty)
  notes.push(money(volume.each)+' est. delivered each')
 }
 const bundle=deliveredBundle(q,i)
 if(bundle){
  if(full)notes.push(money(bundle.radio)+' radio + '+money(bundle.cradle)+' cradle each',money(bundle.shipping)+' DDP shipping for '+bundle.qty)
  notes.push(money(bundle.total)+' total for '+bundle.qty,...validityNotes(q,i))
 }
 if(days)notes.push(i?(days+' days production'+(full?' after deposit clearance, plus transit':'')):days+' business days after payment')
 return notes
}
const noteLines=lines=>lines.map(t=>'<small>'+esc(t)+'</small>').join('')
function factoryPrices(r,q,detail=false){
 const cells=['Sample','100 each','500 each'].map((label,i)=>{
  if(!i && !q.sample && q.batchTotal){
   const shown=expired(q,'batch')?'<span class="muted">Expired</span>':'<b>'+money(q.batchTotal)+'</b>'
   const lines=batchNotes(q,detail)
   if(detail && q.batchDate) lines.push('Quoted '+q.batchDate)
   if(q.batchExpires) lines.push('Through '+q.batchExpires)
   return '<div><small>'+q.batchSize+' radios total</small>'+shown+noteLines(lines)+'</div>'
  }
  const p=priceAt(r,i),k=tierKeys[i],until=q[k+'Expires']||q.expires
  const note=detail&&p!=null?[q[k+'Date']?'Quoted '+q[k+'Date']:'',until?'Through '+until:''].filter(Boolean).join(' · '):''
  return `<div><small>${label}</small>${p==null?'<span class="muted">'+(q[k]!=null?'Expired':missingPrice(r,q,undefined,i))+'</span>':'<b>'+money(p)+'</b>'+noteLines([tierBasis(q,i),...tierNotes(q,i,detail)])}${note?'<small>'+note+'</small>':''}</div>`
 })
 const extras=[gloheRank(r),extrasFor(q),r[12]==='dr-550uv'?'Kydera reports GPS selection from a stored list. Analog GMRS tones remain unverified.':''].filter(Boolean).join(' · ')
 return `<section class="quote${q.closed?' closed':''}">${factoryStatus(q)}${detail && ['108106108186','hx-apx4000'].includes(r[12]) && q.source==='Alibaba'?zhouxunReview:''}<div class="price">${cells.join('')}</div>
 ${extras?'<small>'+esc(extras)+'</small>':''}
 ${!detail&&supplierFeatures(q).length?'<small>'+esc(supplierFeatures(q).join(' · '))+'</small>':''}</section>`
}
function reference(r){
 const amount=r[7]??r[5]
 if(amount==null)return ''
 return `<small class="ref">Listing reference · ${money(amount)} ${r[7]!=null?'incl. est. freight':'before freight'}${units(r)>1?' per set':''}${r[9]!=null?' · '+money(r[9])+' at 500 before freight':''}</small>`
}
function perRadio(r,i){const p=priceAt(r,i);return p==null?null:p/(quoteFor(r)?1:units(r))}
function prices(r,detail=false){
 if(additions[r[1]]?.reference)return '<small class="ref">Hardware reference · no quote requested</small>'
 if(quoteFor(r))return factoryPrices(r,quoteFor(r),detail)+reference(r)
 const cells=[priceLabel(r),'100 each','500 each'].map((label,i)=>{
   const p=priceAt(r,i)
   return `<div><small>${label}</small>${p==null?'<span class=muted>Pending</span>':'<b>'+money(p)+'</b>'}</div>`
 })
 return '<div class=price>'+cells.join('')+'</div>'
}
function visuals(r,gallery=false){
 const item=additions[r[1]], id=r[11]
 if(item&&!item.photo){
   if(item.profile)return `<span class="plate device"><span>${esc(item.maker)}</span><strong>${esc(r[1])}</strong><span>${esc(item.variant)}</span></span>`
   return r[1]==='PO26601'
     ? '<span class="plate clearance"><span>FCC GRANT</span><strong>2AN96PO26601</strong><span>GMRS &nbsp; / &nbsp; LTE</span></span>'
     : '<span class="plate nearby"><span>GPS DIRECTORY</span><strong>64</strong><span>NEARBY HAM REPEATERS</span></span>'
 }
 const images=item?['img/'+item.photo]:gallery?[0,1,2].map(i=>photo(id,i)):[photo(id,r[1]==='BQ-889'?1:0)]
 return images.map((src,i)=>{
   const img=`<img src="${src}" alt="${esc(r[1])} photo ${i+1}">`
   return gallery?`<a target="_blank" rel="noopener noreferrer" href="${src}">${img}</a>`:img
 }).join('')
}
function lastEvidence(){return Object.values(factoryQuotes).map(q=>q.date).concat(gpsReply.date).filter(Boolean).sort().at(-1)||'Awaiting replies'}
function go(i){
 tab=i;nav()
 const loc=new URL(location.href)
 if(i===2)loc.searchParams.set('view','Suppliers')
 else if(i===3)loc.searchParams.set('view','Evidence')
 else loc.searchParams.delete('view')
 if(i!==3)loc.searchParams.delete('hx')
 if(/^https?:$/.test(loc.protocol)&&loc.href!==location.href)history.replaceState(null,'',loc)
 main.innerHTML=`<div class=line><span class=cap>Handheld sourcing</span><small>Supplier data · ${lastEvidence()} &nbsp; / &nbsp; USD</small></div>
  <div class="line heading"><h1>${['Radio catalog','Compare shortlist','Suppliers','Evidence library','API & costs'][i]}</h1>
  ${i===0?'<a class="btn" href="catalog.csv?v=fd405934cdd874" download>Download CSV</a>':''}</div>`
 ;[catalog,compare,inbox,docs,api][i]()
 if(i===2 && previouslyViewed) checkSupplierRevision()
 window.scrollTo(0,0)
}
function catalog(){
 main.innerHTML+=filters()+'<div id="focusNote" hidden></div><div class="summary"><small id="count" aria-live="polite"></small><small id="statusCount"></small></div><div class="grid"></div>'
 for(const [k,v] of Object.entries(filterValues))$('#'+k).value=v
 if(choices.slice(6).some(([k])=>filterValues[k]&&(k!=='factory'||filterValues[k]!=='Tracked')))more($('.extra'),true)
 grid()
}
function card(r){
 const s=r[12], saved=state.saved.includes(s), item=additions[r[1]]
 return `<div class="card${item?.profile&&!item.photo?' supplierCard':''}">
  <button class="photo" aria-label="Review ${r[1]}" onclick="detail('${s}')">${visuals(r)}</button>
  <span class="tag">${cat(r)}</span>
  <button aria-label="Shortlist ${r[1]}" aria-pressed="${saved}" class="flag ${saved?'saved':''}" onclick="toggle('${s}')">${icon(1)}</button>
  <div class="info"><span class="cap">${r[1]==='LTE-DR880UV'?'Kydera · New Century':item?esc(item.maker):esc(short(r))}</span>
  <h3>${r[1]}</h3><small>${esc(r[2])} · ${item?.reference?'Reference':quoteFor(r)?'Per radio':units(r)===2?'Per 2-pack':'Listing only'}</small>
  ${quoteFor(r)?prices(r)+coverage(r):coverage(r)+prices(r)}
  <footer>${link(r[13],item?.linkLabel||(item?'Product page':'Alibaba listing'))}<button class="dark" onclick="detail('${s}')">Details</button></footer></div></div>`
}
function showFocus(f){
 const note=$('#focusNote')
 let heading='',summary=''
 if(f.lora||f.meshtastic){
  heading='LoRa and Meshtastic'
  summary='LoRa is the radio technology. Meshtastic uses it for off-grid messages and locations. Look for the same software, frequency and settings on both ends.'
 }else if(f.factory==='Alibaba Messenger'){
  heading='Zhouxun GPS options'
  summary=esc(gpsReply.capability)+' <a href="?view=Suppliers">See the engineering review and pricing status</a>. The R7 and HP938 still need matching U.S. listings.'
 }else if(f.repeaters==='GPS examples'){
  heading='GPS repeater setup'
  summary='PREPPER 1 loads nearby amateur repeaters on the handheld. The GMRS-PRO relies on a phone for nearby programming. For standalone GMRS, check that the radio can select a nearby repeater and its tones from a stored list without a phone or SIM.'
 }
 note.hidden=!heading
 note.innerHTML=heading?`<strong>${heading}</strong><span>${summary}</span>`:''
}
function grid(){
 syncFilters()
 showFocus(filterValues)
 const all=rows.filter(matches), n=$('#sort').selectedIndex
 const byPrice=(a,b)=>(perRadio(a,n-1)??Infinity)-(perRadio(b,n-1)??Infinity)
 if(n)all.sort(byPrice)
 else all.sort((a,b)=>Number(b[2].includes('With GPS'))-Number(a[2].includes('With GPS')))
 if(!n&&filterValues.factory&&filterValues.factory!=='Original three')all.sort((a,b)=>Number(!!quoteFor(a)?.closed)-Number(!!quoteFor(b)?.closed)||(quoteFor(b)?.date||'').localeCompare(quoteFor(a)?.date||''))
 const cards=ids.map(id=>all.find(r=>r[11]===id)).filter(Boolean)
 if(n)cards.sort(byPrice)
 else if(filterValues.factory)cards.sort((a,b)=>all.indexOf(a)-all.indexOf(b))
 $('#count').textContent=`${cards.length} of ${ids.length} listings · ${all.length} matching option${all.length===1?'':'s'}`
 $('#statusCount').textContent=cards.filter(r=>quoteFor(r)).length+' tracked · '+cards.filter(r=>tracking(r,'Priced')).length+' with current prices'
 const mesh=filterValues.lora==='Listed'||filterValues.meshtastic==='Supported'
 const auto=filterValues.repeaters==='Auto GMRS'&&!rows.some(r=>bands(r).repeaters==='Auto GMRS')
 $('.grid').innerHTML=cards.map(card).join('')||`<article class="empty"><h3>${auto?'No verified automatic GMRS programming':mesh?'No verified match for this combination':'No matching radios'}</h3>
  <p>${auto?'The PREPPER 1 loads amateur repeaters. The GMRS-PRO uses a phone to program nearby repeaters.':'Try a broader range or include optional features. Unknown capabilities are excluded from positive matches.'}</p>
  ${mesh?'<button onclick="preset(-1);preset(shortcuts.findIndex(([label])=>label===&quot;LoRa&quot;))">See LoRa references</button> ':''}<button onclick="preset(-1)">Clear filters</button></article>`
}
const checks=['Exact U.S. label and Part 95E grant match','Onboard GPS demonstrated','Live channel switching and readback demonstrated','PTT, two-way audio and disconnect release tested','Factory, firmware and customization rights verified','Delivered pricing, MOQ and lead time confirmed','Marine VHF transmit and service authorization verified','Local repeater pairs and tones loaded by GPS and read back','Broadcast AM and FM received over the air','LTE push-to-talk tested with intended SIMs and regions']

function detail(s){
 const r=bySku(s),id=r[11],d=rec(r),item=additions[r[1]]
 const options=rows.filter(x=>x[11]===id)
 const choice=options.length>1?`<select aria-label="Variant" onchange="detail(this.value)">${options.map(x=>`<option value="${x[12]}" ${s===x[12]?'selected':''}>${esc(x[2])}</option>`).join('')}</select>`:esc(r[2])
 dlg.innerHTML=`<div class="line"><span class="cap">${cat(r)}${item?'':' / SKU '+s}</span><button onclick="dlg.close()">Close</button></div>
 <h2>${esc(r[1])}</h2>${esc(r[0])}
 <div class="gallery">${item?.profile&&!item.photo?'':visuals(r,true)}</div>
 ${coverage(r,true)}<p>${esc(r[14])}</p>
 ${s==='109813923905'?'<p><b>Check the model code.</b> The supplier described a network-dependent HP938. This listing has an HX938 title. <a href="?view=Suppliers">Read the GPS update</a>.</p>':''}
 ${choice}${item?'':' · MOQ '+r[4]+' '+r[3]}${prices(r,true)}
 <small>${quoteFor(r)?.source==='Alibaba'&&!hasPrice(quoteFor(r))?(s==='hx-apx4000'?'The catalog and supplier sheet describe different power levels. Compare the GPS version separately.':'The supplier has not quoted this version. Published prices are listing estimates.'):quoteFor(r)?.condition==='GPS included in sample'?'The supplier confirms GPS is included in the sample. Automatic repeater loading remains unverified.':deliveredBundle(quoteFor(r),1)||deliveredBundle(quoteFor(r),2)?'DDP totals include radios, charging cradles and shipping. Unit prices are rounded.':quoteFor(r)?.volumeBasis==='Hardware only'?'Volume prices exclude freight, duties and taxes. Delivered totals are pending.':quoteFor(r)?'Supplier prices apply to the version shown. Check freight and GPS inclusion separately. Missing tiers are unquoted.':item?(r[5]==null?'No verified price.':'Reference price excludes delivery. Confirm the exact version and current price.') :
  money(r[5])+' goods + '+money(r[6])+' estimated freight. '+(units(r)===2?'All prices per pair. '+money(perRadio(r,0))+' per radio at sample quantity.':'')}</small>
 <p>${esc(r[10])}</p>
 ${['108106108186','109813923905','109629620569','109629620570'].includes(s)?'<div class="sources"><a href="?view=Evidence" target="_blank" rel="noopener noreferrer">Compare 14 HONGXUN models and GPS options</a></div>':''}
 <div class="tools">${link(r[13],item?.linkLabel||(item?'Product page':'Product & seller chat'))}${hasSeller(r)||s==='hx-apx4000'?inboxLink():''}${r[15]?link(r[15],'Seller video'):''}
 <button class="dark" onclick="toggle('${s}')">${state.saved.includes(s)?'Remove from compare':'Add to compare'}</button></div>
 <h3>Buying record</h3>
 <label>Stage <select id="stage">${['Screening','RFQ open','Quote received','Bench review','Hold','Closed'].map(t=>'<option '+(t===d.stage?'selected':'')+'>'+t+'</option>').join('')}</select></label>
 ${checks.map((t,i)=>'<label><input type="checkbox" '+(d.checks.includes(i)?'checked':'')+'>'+t+'</label>').join('')}
 <textarea rows="4" aria-label="Buyer notes" placeholder="Quote reference, test results, next step">${esc(d.notes)}</textarea>
 <small>Saved on this browser. Export from Compare for backup. No order or message is sent.</small>`
 dlg.oninput=()=>{
   d.stage=$('#stage').value
   d.notes=$('textarea').value
   d.checks=[...dlg.querySelectorAll('input')].flatMap((v,i)=>v.checked?[i]:[])
   save()
 }
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
dlg.onclose=()=>{if(tab===1)go(1)}
function compare(){
 main.innerHTML+=`<p>Bookmark a variant to compare it. Prices here are per radio, including the BQ-889 pair. Tracked models use supplier quotes only. Check the terms below each amount.</p>
 <div class="tools"><button class="dark" onclick="go(0)">Browse catalog</button><button onclick="backup()">Export buying records</button><button onclick="print()">Print</button></div>
 <article class="scroll"><table><tr><th>Product</th><th>Features</th><th>Stage</th><th>Sample</th><th>100</th><th>500</th><th>Checks</th></tr>
 ${state.saved.map(bySku).filter(Boolean).map(r=>`<tr><td><button onclick="detail('${r[12]}')">${r[1]} · ${esc(r[2])}</button></td><td>${cat(r)}${coverage(r)}${quoteFor(r)?factoryStatus(quoteFor(r))+noteLines([gloheRank(r),quoteFor(r).condition,stockNote(quoteFor(r)),...supplierFeatures(quoteFor(r))].filter(Boolean)):''}</td><td>${esc(rec(r).stage)}</td>
 ${[0,1,2].map(i=>{const p=perRadio(r,i);return '<td>'+(p==null?missingPrice(r,quoteFor(r),'Pending',i):money(p)+(quoteFor(r)?'<br>'+noteLines([tierBasis(quoteFor(r),i),...tierNotes(quoteFor(r),i,true)]):i===0?'<br><small>'+priceLabel(r)+'</small>':''))+'</td>'}).join('')}
 <td>${rec(r).checks.length} / ${checks.length}</td></tr>`).join('')}</table>
 ${state.saved.length?'':'<p>Your shortlist is empty.</p>'}</article>
 <small>Records stay in this browser. Export includes all reviewed variants and notes.</small>`
 calculator()
}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({state,checks,rows,factoryQuotes,features:rows.map(bands)},null,2)],{type:'application/json'}));a.download='Freeman-buying-records.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function calculator(){
 main.innerHTML+=`<article><h3>Landed cost calculator</h3>
 <div class="tools"><select id="sku" aria-label="SKU">${rows.map(r=>`<option value="${r[12]}">${r[1]} · ${esc(r[2])} · ${r[12]}</option>`).join('')}</select>
 <select id="qty" aria-label="Quantity"><option>100</option><option>500</option></select></div>
 <div class="tools"><label>Price per radio <input type="number" id="goods" min=".01" step=".0001" placeholder="Quote"></label>
 <label>Extra costs per radio <input type="number" id="fees" min="0" step=".01" placeholder="USD"></label>
 <label>Retail <input type="number" min=".01" step=".01" id="retail" placeholder="USD"></label></div>
 <p id="basis"></p><div id="calc" aria-live="polite"></div><small>Volume prices prefill where available. Enter freight, duties, customization and other inbound costs combined per radio. Margin excludes outbound shipping, service and overhead.</small></article>`
 $('#sku').value=state.saved[0]||get(ids[0])[12]
 function prefill(){
   const selected=bySku($('#sku').value),tier=1+$('#qty').selectedIndex
   const q=quoteFor(selected), value=perRadio(selected,tier)
   $('#basis').textContent=q?(value==null?'No current supplier price for this tier.':'Basis · '+tierBasis(q,tier)+'. Enter only costs excluded from this price.'):'Listing price before freight and duty.'
   const volume=value==null?null:volumeQuote(q,tier)
   const bundle=value==null?null:deliveredBundle(q,tier)
   if(bundle)$('#basis').textContent='DDP includes the radio, cradle and shipping. '+money(bundle.total)+' total for '+bundle.qty+' radios. The calculator uses the unrounded average.'+validityNotes(q,tier).map(t=>' '+t+'.').join('')
   $('#fees').value=bundle?'0.00':volume?volume.perUnit.toFixed(2):''
   if(volume)$('#basis').textContent='FOB. Extra costs include '+money(volume.fees)+' freight and tax across '+volume.qty+' radios. Add any other costs per radio only once.'
   $('#goods').value=bundle?String(bundle.each):value==null?'':money(value).slice(1)
   compute()
 }
 for(let id of ['sku','qty'])$('#'+id).oninput=prefill
 for(let id of ['goods','fees','retail'])$('#'+id).oninput=compute
 prefill()
}
function compute(){
 const b=$('#goods').value,v=$('#fees').value,c=Number(b)+Number(v),p=Number($('#retail').value)
 $('#calc').textContent=!b?'Enter a volume quote to calculate cost.':b<=0||v<0||p<0?'Check your inputs.':
  v===''?money(b)+' per radio · Landed cost pending':
  money(c)+' estimated landed per radio'+(p>0?' · '+money(p-c)+' gross profit · '+((p-c)/p*100).toFixed(1)+'% margin':'')
}
function supplierCell(r,q,index){
 const tier=tierKeys[index]
 const batch=index===0 && !q.sample && q.batchTotal
 const key=batch?'batch':tier
 const price=batch?q.batchTotal:priceAt(r,index)
 if(!price || expired(q,key)){
  const label=(batch||q[tier]!=null)?'Expired':missingPrice(r,q,undefined,index)
  return '<td>'+label+'</td>'
 }
 const basis=batch?'For '+q.batchSize+' units':tierBasis(q,index)
 const quoted=q[key+'Date'], until=q[key+'Expires']||q.expires
 const details=[basis,...(batch?batchNotes(q,true):tierNotes(q,index,true)),quoted&&'Quoted '+quoted,until&&'Through '+until].filter(Boolean)
 return '<td>'+money(price)+noteLines(details)+'</td>'
}

// Recheck the public version on return without disturbing a model or editing session.
let previouslyViewed=false,checkingSupplierRevision=false
let shownDay=today()
async function checkSupplierRevision(){
 if(tab!==2 || dlg.open || document.hidden || checkingSupplierRevision || !/^https?:$/.test(location.protocol))return
 checkingSupplierRevision=true
 try{
  const response=await fetch(location.pathname,{cache:'no-store',credentials:'omit',redirect:'error'})
  if(!response.ok)return
  const html=await response.text()
  const next=html.match(/src=["'](quotes[.]js[?]v=[a-zA-Z0-9._-]+)["']/)
  const current=document.querySelector('script[src^="quotes.js?"]')?.getAttribute('src')
  if(tab!==2 || dlg.open || document.hidden || !next || !current)return
  const desk=html.match(/src=["'](desk[.]js[?]v=[a-zA-Z0-9._-]+)["']/)
  const script=document.querySelector('script[src^="desk.js?"]')?.getAttribute('src')
  if(desk && script && desk[1]!==script && next[1]===current){
   const updated=await fetch(desk[1],{cache:'no-store',credentials:'omit',redirect:'error'})
   if(!updated.ok)return
   const content=await updated.text()
   if(content.includes('function summaryRows()') && !content.includes(zhouxunReview) && tab===2 && !dlg.open && !document.hidden)location.reload()
   return
  }
  if(next[1]!==current){
   const available=await fetch(next[1],{cache:'no-store',credentials:'omit',redirect:'error'})
   if(!available.ok)return
   const text=await available.text()
   if(!text.startsWith('const factoryQuotes = ') || text===('const factoryQuotes = '+JSON.stringify(factoryQuotes,null,2)+';\n'))return
   if(tab===2 && !dlg.open && !document.hidden)location.reload()
  }else if(shownDay!==today()){
   shownDay=today()
   const table=document.querySelector('.updates')
   if(table)table.outerHTML=summaryRows()
  }
 }catch{/* Keep the last successful snapshot when offline. */}
 finally{checkingSupplierRevision=false}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkSupplierRevision()})
window.addEventListener('pageshow',e=>{previouslyViewed=true;if(e.persisted)checkSupplierRevision()})

function summaryRows(){
 const list=rows.filter(r=>quoteFor(r)).sort((a,b)=>Number(!!quoteFor(a).closed)-Number(!!quoteFor(b).closed)||(quoteFor(b).date||'').localeCompare(quoteFor(a).date||''))
 return `<article class="scroll updates"><div class="supplierHead"><h3>Supplier updates</h3><div class="tools">${inboxLink()}</div></div>
 <p>Select a model for its quote terms and sources.</p>
 ${gpsUpdate(true)}
 <div class="tools"><a href="?factory=Alibaba+Messenger">Alibaba replies</a><a href="?factory=Email+replies">Email replies</a><a href="?q=Covalue">Compare Covalue keypads</a><a href="?q=GLOHE">Compare three GLOHE radios</a></div>
 <small>USD per radio unless a batch size is shown. Each price has its own quote date.</small>
 <table><thead><tr><th>Model and supplier</th><th>Latest evidence</th><th>Sample</th><th>100 each</th><th>500 each</th><th>GPS software</th></tr></thead><tbody>
 ${list.map(r=>{const q=quoteFor(r);return `<tr><td><button onclick="detail('${r[12]}')">${r[1]}</button><small>${esc(r[1]==='LTE-DR880UV'?'Kydera':short(r))}${hasSeller(r)||r[0]==='Covalue'?' · '+esc(r[2]):''}</small></td><td>${q.date||'Pending'}${q.date?'<small>'+channel(q)+'</small>':''}${r[12]==='108106108186'?'<small>U.S. model update · 5 W · Dec 25</small>':''}${noteLines(q.closed?['Closed']:[gloheRank(r),stockNote(q),oemMinimum(q),q.condition||(!q.stock&&q.ptt),q.volumeBasis==='Hardware only'&&'Volume quotes cover hardware only'].filter(Boolean))}</td>
 ${tierKeys.map((_,i)=>supplierCell(r,q,i)).join('')}<td>${q.software||'Unverified'}${noteLines([r[0]==='Covalue'&&q.gps==='Optional'?'GPS optional':'',r[12]==='dr-550uv'?'GPS selection reported. Analog tones unverified.':'',q.access,...supplierFeatures(q),q.gmrsGrant==='Supplier reports none'&&'Supplier reports no GMRS certification'].filter(Boolean))}</td></tr>`}).join('')}</tbody></table></article>`
}
function inbox(){
 main.innerHTML+=summaryRows()
 main.innerHTML+='<p>Open a supplier listing to start a conversation. Messenger opens your own Alibaba inbox after sign-in.</p>'+
 [...new Set(rows.map(r=>r[0]))].map(v=>`<article><h3>${esc(v)}</h3><div class="tools">
 ${ids.map(get).filter(r=>r[0]===v).map(r=>link(r[13],r[1]+' · '+(additions[r[1]]?.linkLabel||(additions[r[1]]?'Product page':r[11])))).join('')}</div></article>`).join('')
}
// Curated public catalog references. Keep quoted tiers and tracked marketplace SKUs separate.
const hxSources = {
  HP788:['Dealer specifications','https://www.poc-radio.be/product/24177430/hx-hp788-4g-lte-poc-voor-radio-walkie-talkie'],
  R7:['Dealer specifications','https://www.poc-radio.be/product/23865062/hongxun-r7'],
  HX938:['Dealer specifications','https://www.poc-radio.be/product/24177368/hx-938-dual-mode-netwerk-uhf-400-480mhz']
}
const hxModels = [
 // Code, single-unit catalog display, published ranges, GPS evidence, purchasing note, filter tags.
 ['S9','$44','400-520 MHz','Catalog claim','Lowest price here with a GPS claim. The 5G label leaves U.S. LTE bands and private PTT support open.','gps uhf budget'],
 ['GM8100','$49','136-174 and 400-520 MHz','Unknown','The table lists both bands. The title says UHF. Obtain a channel table for the actual build.','uhf both budget'],
 ['M9','$53','400-470 MHz','Unavailable','Zhouxun confirms 5 W for the U.S. M9. The listing advertises 10 W. No onboard GPS. Custom firmware is offered except for Zello.','uhf budget'],
 ['R7','$53','136-174 and 400-520 MHz in brochure','Supplier claim','The brochure adds VHF to the catalog UHF range. Saved repeaters and tones are selected manually. No automatic GPS switching as supplied. Offline software access and the U.S. build remain unverified.','gps uhf both budget'],
 ['GM10','$53','400-520 MHz','Unknown','Listed separately from GM-10. The VHF claim in the title lacks supporting frequencies.','uhf budget 4g'],
 ['HP938','$56','400-480 MHz','Network required','Stock location is limited to Xinpoc. Saved repeaters and tones are selected manually. No automatic GPS switching as supplied. Keep HX938 separate.','gps uhf budget'],
 ['HX938','$63-66','400-480 MHz','Unknown','This is the code in the Alibaba title. Check the label before relying on the HP938 GPS claim.','uhf 4g'],
 ['GM-10','$65','400-470 MHz','Unknown','The title mentions marine VHF and AM/FM reception. The table lists UHF only. Confirm the actual receiver bands.','uhf broadcast 4g'],
 ['HP998','$73','VHF and UHF claimed','Variant','Alibaba offers separate versions. Only the option marked With GPS lists it. Confirm the actual frequency limits.','gps 4g'],
 ['HX968','$86-102','VHF in title','Catalog claim','The table also mentions UHF. Verify both transmit and receive limits on the LTE build.','gps 4g'],
 ['HP788','$90-102','136-174 and 400-520 MHz','Optional','Strongest evidence here for both ranges and 4G. The dealer lists GPS as an option. Confirm the GPS price and U.S. LTE bands.','gps uhf both 4g'],
 ['HX788','$90-102','Unspecified','Catalog claim','A separate listing from HP788. The catalog lists 4G and GPS but gives no local frequency range.','gps 4g'],
 ['HX5800','$95-100','VHF','Catalog claim','Lists 4G, VHF and GPS. Check marine receive coverage and whether a UHF version exists.','gps 4g'],
 ['HP888','$97','400-470 MHz','Catalog claim','The title mentions dual band and GPS. The frequency table supports UHF only.','gps uhf']
]
const hxPicks = [['all','All models'],['budget','Under $60'],['gps','GPS mentioned'],['4g','4G in catalog'],['uhf','GMRS range'],['both','GMRS + marine ranges'],['broadcast','AM/FM mentioned']]
function hxKeys() {
 const parts=(new URL(location.href).searchParams.get('hx')||'').split('.')
 return hxPicks.slice(1).map(r=>r[0]).filter(k=>parts.includes(k))
}
function hxCards(keys) {
 const selected=hxModels.filter(row=>keys.every(k=>row[5].split(' ').includes(k)))
 if(!selected.length)return '<p class="hx-basis" role="status">No model has evidence for all selected filters. Select All models to start over.</p>'
 return '<small class="hx-count" role="status">'+selected.length+' of '+hxModels.length+' models · Lowest catalog price first</small>'+
  selected.map(([code,price,band,gps,note,tags])=>{
   const external=hxSources[code], review=({M9:['108106108186','Review M9'],HP938:['109813923905','Check listing title'],HP998:['109629620570','View GPS option']})[code]
   const actions=[external?link(external[1],external[0]):'',review?'<button type="button" data-review="'+review[0]+'">'+review[1]+'</button>':'']
   return '<div class="hx-row"><div><b>'+esc(code)+'</b><strong>'+esc(price)+'</strong></div><div><b>'+esc(band)+'</b><small>GPS · '+esc(gps)+(tags.split(' ').includes('4g')?' · 4G':'')+'</small></div><div>'+esc(note)+(actions.some(Boolean)?'<div class="hx-actions">'+actions.join('')+'</div>':'')+'</div></div>'
  }).join('')
}
function hxPanel(){
 const keys=hxKeys()
 return '<article id="hongxun" aria-labelledby="hx-title"><span class="cap">Hongying Electronic Technology · Dec 20, 2026</span>'+
  '<h2 id="hx-title">HONGXUN dual-mode shortlist</h2>'+gpsUpdate(false)+
  '<p>The <b>S9</b> has the lowest catalog price with a GPS claim. Compare the <b>R7</b> and <b>HP788</b> for VHF and UHF. The <b>M9</b> has no onboard GPS.</p>'+
  '<p class="hx-basis">Single-unit catalog prices in USD. Shipping, U.S. configuration and customization costs remain open. A range match shows frequency overlap only. U.S. transmit approvals and GPS-based repeater programming remain unverified for these models.</p>'+
  '<small class="hx-hint">Combine filters to narrow the list. The link saves your selection.</small>'+
  '<div class="hx-filter" role="group" aria-label="Filter HONGXUN references">'+hxPicks.map(([value,title])=>'<button aria-pressed="'+(value==='all'?!keys.length:keys.includes(value))+'" data-hx="'+value+'">'+title+'</button>').join('')+'</div>'+
  '<div class="hx-list">'+hxCards(keys)+'</div>'+
  '<div class="hx-foot"><small>Source · HONGXUN manufacturer catalog at www.hxkjradio.com, dual-mode series. We reviewed 14 of 23 models in detail. The M9, R7 and HP938 notes include supplier material reviewed on Dec 25. Verify the exact U.S. builds.</small><button id="hx-export">Download 14 references</button></div></article>'
}
function bindHx(){
 const panel=$('#hongxun')
 panel.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  if(btn.dataset.review){detail(btn.dataset.review);return}
  if(btn.dataset.hx){
   const key=btn.dataset.hx
   const opts=[...panel.querySelectorAll('[data-hx]')]
   const keys=key==='all'?[]:opts.slice(1).filter(opt=>(opt===btn)!==(opt.getAttribute('aria-pressed')==='true')).map(opt=>opt.dataset.hx)
   for(const opt of opts)opt.setAttribute('aria-pressed',String(opt.dataset.hx==='all'?!keys.length:keys.includes(opt.dataset.hx)))
   panel.querySelector('.hx-list').innerHTML=hxCards(keys)
   const loc=new URL(location.href)
   if(keys.length)loc.searchParams.set('hx',keys.join('.'))
   else loc.searchParams.delete('hx')
   if(/^https?:$/.test(loc.protocol))history.replaceState(null,'',loc)
  }else if(btn.id==='hx-export'){
   const data=[['Model','Single-unit catalog reference USD','Frequency evidence','GPS','4G in manufacturer catalog','Qualification note','Catalog source','Catalog observed','Dealer reference'],
     ...hxModels.map(([code,price,band,gps,note,tags])=>[code,price,band,gps,tags.split(' ').includes('4g')?'Listed':'Unverified',note+(['M9','HP938','R7'].includes(code)?' Zhouxun, Alibaba Messenger. Manual page read Dec 26, 2026 at 4:08 AM CST.':''),'HONGXUN / www.hxkjradio.com','2026-12-20',hxSources[code]?.[1]||''])]
   const csv=data.map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n')
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}))
   a.download='hongxun-catalog-references-2026-12-20.csv'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
 })
}

function docs(){
 main.innerHTML+=hxPanel()+`<article><h3>Product records</h3><p><a href="catalog.csv?v=fd405934cdd874" download>Download all ${rows.length} options</a></p>
 Open a model for photos, buying notes, feature sources and available supplier videos.</article>
 <article><h3>Certification references</h3><div class="tools">
 ${link('https://fccid.io/2AN96PO26601','Feijie PO26601 grants and manual')}
 ${link('https://fccid.io/2AN96PO26601/External-Photos/External-photo-9769122','FCC photos')}
 ${link('https://www.law.cornell.edu/cfr/text/47/95.1761','GMRS certification')}
 ${link('https://fccid.io/2BG24T95','T95 filing')}
 ${link('https://navcen.uscg.gov/us-vhf-channel-information','U.S. marine channels')}</div>Match the FCC ID on the actual U.S. unit before relying on a listing.</article>
 ${Object.entries(additions).map(([model,o])=>`<article><h3>${model}</h3><div class="sources">${o.sources.map(([label,url])=>link(url,label)).join('')}</div></article>`).join('')}`
 bindHx()
}
function api(){main.innerHTML+='<article><h3>Alibaba buyer API</h3><p>December 14, 2026 · 397 distinct search results including unrelated products. The current catalog includes '+new Set(rows.filter(hasSeller).map(r=>r[11])).size+' Alibaba listings across '+rows.filter(hasSeller).length+' variants. Product details supply seller identities, SKU tiers, photos and videos.</p><p>Freight estimates to Tennessee repeated across 1, 100 and 500 units on seven offers. A Dec 20 check on HP998 also returned the same amount at all three quantities. Get a delivered quote before using those numbers at volume. The BQ-889 sample uses a US economy estimate.</p><p>For a refresh, request an updated snapshot by product and SKU ID. The private buyer connection can also check inventory and track existing orders. Each supplier update is matched to a specific variant. Current buyer API access covers products and orders. Chat history is checked in Messenger. Previews never count as quotes. Listing-only prices remain dated references. Reload the page for updates. The page itself cannot access mail, contact vendors or place orders.</p></article>';calculator()}
go(params.get('view')==='Suppliers'?2:params.get('view')==='Evidence'?3:0)
