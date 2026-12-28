// Dec 14 listing snapshot. Frequency matches do not imply channel implementation.
const profiles = {
 M9:['Hybrid','Analog UHF','400-470 MHz','Range fits','Outside range','Unknown','Zhouxun reports 5 W for the U.S. M9. The listing title advertises 10 W. The 400-470 MHz range includes GMRS frequencies. The supplier cites Part 90. A GMRS grant and live channel control remain unverified. The proposed LA version lists LTE bands 2, 3, 4, 5, 7, 8, 28 and 66. Carrier compatibility needs testing. Alibaba Messenger · Manual page read Dec 25, 2026 at 5:10 AM CST.'],
 HP938:['Hybrid','UHF','400-480 MHz','Range fits','Outside range','Unknown','HP938 and HX938 are separate model codes. Zhouxun says the stock HP938 needs a network and shows location only in Xinpoc. GPS on the advertised HX938 remains unverified. Alibaba Messenger · Manual page read Dec 25, 2026 at 5:10 AM CST.'],
 HP998:['Hybrid','VHF + UHF','Endpoints unknown','Unknown','Unknown','Variant','Both bands appear in the title. Get the channel table for the selected version.'],
 'HX T95':['Hybrid','UHF + possible VHF','136-174 / 400-470 MHz','Range fits','Variant','Optional','The seller photo lists both analog bands, LTE and a single SIM. The title mentions only UHF. Verify VHF on the actual unit.','img/1601498549593-1.jpg'],
 T95:['Hybrid','UHF','Endpoints unknown','Unknown','Unknown','Listed','The title lists UHF and SIM. The specification table covers cellular service only.'],
 'LTE-DR880UV':['Hybrid','Analog + DMR','136-174 / 400-480 MHz','Range fits','Range fits','Optional','The listing gives both frequency ranges. Exact modem and firmware versions remain unverified.'],
 'BQ-889':['Hybrid','Analog UHF','420-450 MHz in manual','Variant','Variant','Optional','The documented UHF version misses GMRS and marine VHF. BinQi advertises other configurations. Verify which ships in this pair. The FAQ says GPS costs extra.','https://device.report/m/61c5f8f39494d535f03333ef8d74e414fadde496247d33f957db9218eea547be_optim.pdf'],
 'DM-880':['Direct','DMR','136-174 or 400-480 MHz','Variant','Variant','Listed','The supplier specifies VHF or UHF. Plug type does not select the band. Verify analog voice support for each version.'],
 'UV-32 Pro':['Direct','Multiband','136-174 / 400-520 MHz on UV-32','Variant','Variant','Listed','Baofeng publishes these ranges for the related UV-32. Confirm Pro transmit limits for this SKU.','https://www.baofengradio.com/products/uv-32'],
 'Mini 5R':['Direct','Analog VHF + UHF','136-174 / 400-480 MHz TX on UV-5R Mini','Variant','Variant','Optional','The manufacturer lists these transmit ranges for the UV-5R Mini. Confirm the seller ships that version.','https://www.baofengradio.com/products/5r-mini'],
 TM2D:['Direct','UHF','400-520 MHz','Range fits','Outside range','Unknown','The title claims FRS and GMRS. Confirm the programmed channels and exact model.'],
 T80:['Direct','Analog VHF + UHF','Endpoints unknown','Unknown','Unknown','Listed','The title and model field disagree. A receive-only range does not establish transmit coverage.']
}
for(const name of ['HX T280','T88PLUS','HX-K300s','BQ-K28'])
 profiles[name]=['Cellular','Cellular PTT','No direct band listed','No direct band','No direct band','Listed','Only network PTT is documented. Cellular frequencies do not establish direct handheld voice capability.']

profiles['HX-K300s'][7]='img/1601446174238-1.jpg'
// Separate service grants, frequency overlap and receiver functions.
Object.assign(profiles, {
 'IP-MX5':['Hybrid','Analog VHF + UHF','136-174 / 400-470 MHz TX','Range fits','Range fits','Optional'],
 'KG-V55':['Hybrid','Analog VHF + UHF','136-174 / 400-480 MHz TX','Range fits','Range fits','Unknown'],
 WT2:['Hybrid','Analog UHF','400-470 MHz TX','Range fits','Outside range','Unknown'],
 PO26601:['Hybrid','GMRS + LTE','462 / 467 MHz incl. repeater inputs','Certified','Unknown','GNSS menu'],
 'GMRS-PRO':['Direct','GMRS','462 / 467 MHz · VHF receive only','Certified','RX only','Listed'],
 'PREPPER 1':['Direct','Amateur radio','400-512 MHz · CS7000-M17 Plus','Range fits','Outside range','Listed'],
 RB24:['Direct','LoRa digital voice','400-470 MHz · digital only','Digital only','Outside range','Unknown'],
 'T-Deck Plus':['Data','LoRa messenger','915 MHz · data','Outside range','Outside range','Listed']
})
const supportedLTE = new Set(['IP-MX5','KG-V55','WT2','PO26601','LTE-DR880UV','HP938','HX T280','T88PLUS','BQ-889','HX T95','HX-K300s'])
const fm = new Set(['IP-MX5','KG-V55','GMRS-PRO'])
for(const [model,item] of Object.entries(additions))if(item.profile)profiles[model]=item.profile
// Manual supplier evidence can precede a priced factory listing. A verified quote takes priority.
const quoteFor = r=>factoryQuotes[r[12]]||additions[r[1]]?.manualUpdate
const isOriginal = r=>['ip-mx5','kg-v55','11728629855'].includes(r[12])
const hasPrice = q=>q&&[q.sample,q.at100,q.at500,q.batchTotal,q.starting].some(v=>v>0)
const quoteGroup = r=>{const q=quoteFor(r);return !q?'Listing only':q.closed?'Closed':q.date?'Reply received':'Awaiting reply'}
const today = ()=>new Date().toLocaleDateString('sv-SE',{timeZone:'America/Chicago'})
function expired(q,key){return (q[key+'Expires']||q.expires||'9999-12-31')<today()}
function tracking(r,choice){
 const q=quoteFor(r)
 switch(choice){
 case 'Tracked':return !!q
 case 'Original three':return isOriginal(r)
 case 'Active':return q&&!q.closed
 case 'Priced':return hasPrice(q)&&!q.closed&&[...tierKeys,'batch','starting'].some(k=>(q[k]||k==='batch'&&q.batchTotal)&&!expired(q,k))
 case 'Reply received':return q&&q.date
 case 'Alibaba Messenger':return q?.source==='Alibaba'&&q.date
 case 'Email replies':return q&&q.date&&q.source!=='Alibaba'
 default:return quoteGroup(r)===choice
 }
}
const tierKeys=['sample','at100','at500']
function tierBasis(q,i){return q[tierKeys[i]+'Terms'] || q.terms || 'Terms pending'}
// Freight and tax are quoted for the whole order. DDP already includes them.
function volumeQuote(q,i){
 if(!q || (i!==1 && i!==2) || tierBasis(q,i)!=='FOB')return null
 const key=tierKeys[i], qty=i===1?100:500, fees=q[key+'FreightTax']
 if(q[key]==null || fees==null)return null
 const totalCents=Math.round(q[key]*100)*qty+Math.round(fees*100)
 return {qty,fees,perUnit:fees/qty,total:totalCents/100,each:totalCents/(100*qty)}
}
// DDP tier amounts already include the cradle and shipping. Round only for display.
function deliveredBundle(q,i){
 if(!q || (i!==1 && i!==2) || tierBasis(q,i)!=='DDP')return null
 const k=tierKeys[i], qty=i===1?100:500
 const [radio,cradle,shipping]=['Radio','Cradle','Shipping'].map(s=>q[k+s])
 if(![radio,cradle,shipping].every(Number.isFinite))return null
 const totalCents=(Math.round(radio*100)+Math.round(cradle*100))*qty+Math.round(shipping*100)
 return {radio,cradle,shipping,qty,total:totalCents/100,each:totalCents/(100*qty)}
}
function supplierFeatures(q){
 if(!q)return []
 return [q.usLte&&'U.S. LTE bands '+q.usLte,
   q.roaming&&(q.customization==='LTE server proposal'?'Stock roaming uses saved channels only':'Roaming uses preprogrammed channels only'),
   q.customization==='LTE server proposal'&&'Kydera proposes custom firmware that uses GPS and an LTE server to select a nearby repeater',
   q.customization==='LTE server proposal'&&'Offline use, split tones and third-party control remain unverified',
   q.customization==='LTE server proposal'&&'Prices cover the stock radio',q.hosting,
   q.customerSim==='Supported'&&'Bring your own SIM',q.coordinates==='Available'&&'GPS coordinates available',
   q.customization==='Review at 500'&&'Customization open for discussion at 500 units'].filter(Boolean)
}
function autoStatus(answer){
 switch(answer){
  case 'Onboard supported': case 'Onboard demonstrated': return 'Auto GMRS'
  case 'Phone required': return 'Phone-assisted'
  case 'Factory change': case 'Computer required': case 'Not supported': return answer
  default: return 'Unverified'
 }
}
function bands(r) {
 const model=r[1], extra=additions[model]
 const [mode,kind,range,g,m,gps,note,source]=profiles[model]
 const certificate=({PO26601:'2AN96PO26601','GMRS-PRO':'2AGND-GMRS-PRO'})[model]
 const q=quoteFor(r)||{}
 return {mode,kind,range,g:q.gmrs||g,m:q.marine||m,
   lora:q.lora||extra?.lora||'Unknown',meshtastic:q.meshtastic||extra?.meshtastic||'Unknown',
   gps:quoteFor(r)?.gps || (gps==='Variant'?(r[2].includes('With GPS')?'Listed':'Unknown'):gps),
   lte:q.lte||extra?.lte||(supportedLTE.has(model)?'Listed':mode==='Direct'?'Not listed':/\b4G\b/i.test(r[14])?'4G claim':'Unknown'),
   repeaters:extra?.reference?'Not applicable':q.software?autoStatus(q.software):model==='PREPPER 1'?'Auto · amateur':model==='GMRS-PRO'?'Phone-assisted':autoStatus(quoteFor(r)?.software),
   broadcast:q.broadcast||extra?.broadcast||(model==='WT2'?'AM + FM':fm.has(model)?'FM':['Mini 5R','UV-32 Pro'].includes(model)?'FM · variant':'Unknown'),
   note:[extra?.note||note,...supplierFeatures(q)].filter(Boolean).join(' · '), source:extra?.sources[0][1]|| source || r[13],
   service:certificate?'GMRS Part 95E · '+certificate+'. Marine Part 80 unverified.':q.gmrsGrant==='Supplier reports none'
     ?'Supplier reports no U.S. GMRS certification. Marine Part 80 unverified.'
     :extra?.grantNote||'U.S. GMRS and marine transmit approvals unverified.'
 }
}
function cat(r) {
 const b=bands(r)
 return b.mode==='Hybrid'?'Hybrid · '+b.kind:b.kind
}
const isMatch=v=>['Range fits','Certified'].includes(v)
function coverage(r,full=false) {
 const b=bands(r)
 const features=[['GMRS',b.g],['Marine VHF',b.m],['LTE',b.lte],['GPS',b.gps],['Auto repeaters',b.repeaters],['AM/FM',b.broadcast]]
 if(full||b.lora!=='Unknown'||b.meshtastic!=='Unknown'||filterValues.lora||filterValues.meshtastic)
   features.push(['LoRa',b.lora],['Meshtastic',b.meshtastic])
 const status=v=>['Certified','Supported','Listed','AM + FM','FM','Range fits','Auto GMRS','Auto · amateur'].includes(v)?'fit':
   ['Factory change','Computer required','Variant','Optional','4G claim','Phone-assisted','GNSS menu','RX only','FM · variant'].includes(v)?'maybe':''
 return `<div class="bands"><strong>${b.range}</strong>${features.map(([name,v])=>`<div><span>${name}</span><b class="${status(v)}">${v}</b></div>`).join('')}</div>`+
   (full?`<p>${esc(b.note)}</p><small>${b.service}</small><div class="sources">${(additions[r[1]]?.sources||[['View evidence',b.source]]).map(([t,u])=>link(u,t)).join('')}</div>`:'')
}

const choices = [
 ['g','GMRS',['Range or grant','Certified','Range fits','Digital only','Variant','Unknown','Outside range','No direct band']],
 ['m','Marine VHF',['Range fits','RX only','Variant','Unknown','Outside range','No direct band']],
 ['lte','LTE',['Listed','LTE or 4G','4G claim','Unknown','Not listed']],
 ['gps','GPS',['Listed or optional','Listed','Optional','GNSS menu','Unavailable','Unknown']],
 ['repeaters','Auto repeater setup',['GPS examples','Onboard auto','Auto GMRS','Phone-assisted','Computer required','Factory change','Not supported','Unverified']],
 ['broadcast','AM/FM broadcast',['AM + FM','AM','AM reception','FM reception','FM · variant','Unknown']],
 ['lora','LoRa',['Listed','Unknown']],
 ['meshtastic','Meshtastic',['Supported','Other protocol','Unknown']],
 ['type','Connection',['Hybrid','Cellular','Direct','Data']],
 ['features','Features',['Cellular PTT','SIM mentioned','Own SIM','DMR','Android','Wi-Fi','UHF','VHF']],
 ['cost','500 each',['Up to $50','Up to $40']],
 ['factory','Supplier updates',['Tracked','Active','Priced','Reply received','Alibaba Messenger','Email replies','Awaiting reply','Original three','Closed','Listing only']]
]
const shortcuts=[
 ['GPS programming',{repeaters:'GPS examples'}],
 ['LoRa',{lora:'Listed'}],['Meshtastic',{meshtastic:'Supported'}],
 ['GMRS + marine + LTE',{g:'Range or grant',m:'Range fits',lte:'Listed'}],
 ['GPS + LTE',{gps:'Listed or optional',lte:'Listed'}],
 ['Auto repeaters',{repeaters:'Onboard auto'}],['AM + FM',{broadcast:'AM + FM'}],['Supplier updates',{factory:'Tracked'}],['Quoted prices',{factory:'Priced'}],['Alibaba replies',{factory:'Alibaba Messenger'}]
]
const filterValues={}
const params=new URLSearchParams(location.search)
const lookup=params.get('q')
if(lookup && rows.some(r=>r[0]===lookup||r[1]===lookup))filterValues.q=lookup
for(const [k,,opts] of choices)if(opts.includes(params.get(k))) filterValues[k]=params.get(k)
function selectBox([key,name,opts]){
 return `<label>${name}<select id="${key}" aria-label="${key==='repeaters'?'Auto repeater setup (automatic repeater programming)':name}"><option value="">Any</option>${opts.map(o=>'<option>'+o+'</option>').join('')}</select></label>`
}
function filters(){
 return `<form id="filters" onsubmit="return false" oninput="grid()">
  <div class="find"><input id="q" type="search" aria-label="Search" placeholder="Search model, supplier or band"><select id="sort" aria-label="Sort"><option>Priority</option><option>Lowest sample</option><option>Lowest at 100</option><option>Lowest at 500</option></select><button type="button" onclick="preset(-1)">Reset</button></div>
  <div class="facets">${choices.slice(0,6).map(selectBox).join('')}</div>
  <div class="presets">${shortcuts.map(([s],i)=>`<button type="button" aria-pressed="false" onclick="preset(${i})">${s}</button>`).join('')}<button type="button" class="extra" aria-expanded="false" onclick="more(this)">More filters +</button></div>
  <div class="facets secondary" hidden>${choices.slice(6).map(selectBox).join('')}</div>
 </form>
 <details class="guide"><summary>How to read the filters</summary>
 <p>LoRa carries small amounts of data over long distances using little power. Meshtastic is one way to use LoRa for messages and position sharing. A LoRa label alone gives no assurance of compatibility. “Other protocol” means the maker specifies a different system. “Unknown” means no model-specific evidence. Data devices and digital-only voice sets have their own labels.</p>
 <p>Filter supplier replies by email or Alibaba Messenger. Each entry shows the latest verified source for that version. “Original three” shows the initial GPS requests. “Closed” keeps past evaluations visible. “Listing only” is a dated reference with no matched conversation. Sample and volume tiers are USD per radio. Batch totals and starting prices appear separately. The listing price is a separate reference. “Auto GMRS” requires an explicit onboard software path to load nearby GMRS repeaters. A factory change or an external device is listed separately.</p>
 <p>Hybrid combines direct radio with cellular push-to-talk. Cellular uses a network. Direct works without one. An LTE listing does not guarantee service in every country. “4G claim” means the listing says 4G without confirming LTE for that version.</p>
 <p>“Range fits” means the advertised band spans the target frequencies. GMRS uses 462 and 467 MHz. U.S. marine VHF voice channels fall in the 156 to 162 MHz region. Check both sides of duplex channels, analog voice, transmit limits and U.S. authorization. “Certified” indicates a matching GMRS grant. “Digital only” includes the frequency range but uses a different voice protocol. “RX only” means receive only. “Variant” needs a band or model check.</p>
 <p>Automatic repeater programming uses GPS to load nearby repeaters directly on the radio. The PREPPER 1 example covers amateur repeaters. Phone-assisted programming requires another device. GPS tracking and manual programming do not count as automatic. AM refers to medium-wave broadcast stations, excluding aviation. FM refers to broadcast reception.</p>
 <p>${link('https://www.law.cornell.edu/cfr/text/47/95.1763','GMRS channels')} · ${link('https://navcen.uscg.gov/us-vhf-channel-information','Marine channels')}</p></details>`
}
function more(btn,open=$('.secondary').hidden){
 $('.secondary').hidden=!open;btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Fewer filters −':'More filters +'
}
function preset(index){
 const set=shortcuts[index]?.[1]||{}
 if(set.lora||set.meshtastic){
   const [[k,v]]=Object.entries(set), field=$('#'+k)
   field.value=field.value===v?'':v
   more($('.extra'),true)
 }else{
   $('#filters').reset()
   for(const [k,v] of Object.entries(set))$('#'+k).value=v
 }
 grid()
}
function syncFilters(){
 const f=filterValues, url=new URL(location.href)
 for(const input of document.querySelectorAll('#filters [id]')){
   f[input.id]=input.value
   if(input.id==='q' && url.searchParams.get('q')!==input.value)url.searchParams.delete('q')
   if(input.tagName!=='SELECT'||input.id==='sort')continue
   input.classList.toggle('chosen',!!input.value)
   if(input.value)url.searchParams.set(input.id,input.value)
   else url.searchParams.delete(input.id)
 }
 if(url.href!==location.href&&/^https?:$/.test(url.protocol))history.replaceState(null,'',url)
 document.querySelectorAll('.presets button:not(.extra)').forEach((el,i)=>{
   const spec=shortcuts[i][1]
   el.setAttribute('aria-pressed',String(spec.lora||spec.meshtastic?Object.entries(spec).every(([k,v])=>f[k]===v):choices.every(([k])=>f[k]===(spec[k]||''))))
 })
}
function matches(r) {
 const b=bands(r),f=filterValues
 const quote=quoteFor(r)
 if(f.factory && !tracking(r,f.factory))return false
 const words=[r[1]==='LTE-DR880UV'?'Kydera':'',r[0],r[1],r[2],r[11],r[12],r[14],cat(r),b.range,b.g==='Certified'?b.service:''].join(' ').toLowerCase()
 const tags=[quote?.customerSim==='Supported'?'Own SIM':'',['Cellular','Hybrid'].includes(b.mode)?'Cellular PTT':'',/\bsim\b/i.test(r[14])||['HX T95','HX-K300s','LTE-DR880UV','IP-MX5','PO26601'].includes(r[1])?'SIM mentioned':'',
  ...['DMR','Android','UHF','VHF'].filter(v=>words.includes(v.toLowerCase())||(v==='UHF'&&isMatch(b.g))||(v==='VHF'&&isMatch(b.m))),
  /wi-?fi/i.test(words)||['HX T95','T95'].includes(r[1])?'Wi-Fi':'']
 const search=[words,...tags,r[1]==='PREPPER 1'?'Prepper One CS7000-M17 Plus':'',b.lora==='Listed'?'LoRa':'',b.meshtastic==='Supported'?'Meshtastic':'',isMatch(b.g)?'GMRS':'',isMatch(b.m)?'Marine VHF':'',b.lte==='Listed'?'LTE':'',!['Unknown','Unavailable'].includes(b.gps)?'GPS':'',b.broadcast,b.repeaters,...supplierFeatures(quote),quote?.software,quote?.ptt,quote?.access,quote?.gps==='Unavailable'?'':quote?.condition,quote?.stock].join(' ').toLowerCase()
 const groups={'GPS examples':['Auto · amateur','Phone-assisted','Auto GMRS'],'Range or grant':['Certified','Range fits','Digital only'],'Listed or optional':['Optional','Listed'],'LTE or 4G':['Listed','4G claim'],'Onboard auto':['Auto · amateur','Auto GMRS'],'AM reception':['AM + FM','AM'],'FM reception':['FM','AM + FM']}
 return (!f.type||f.type===b.mode) && choices.slice(0,8).every(([k])=>!f[k]||(groups[f[k]]||[f[k]]).includes(b[k])) &&
  (!f.features||tags.includes(f.features))&&(!f.cost||(perRadio(r,2)!=null&&perRadio(r,2)<=Number(f.cost.slice(-2))))&&
  (f.q||'').trim().toLowerCase().split(/\s+/).every(t=>search.includes(t))
}
