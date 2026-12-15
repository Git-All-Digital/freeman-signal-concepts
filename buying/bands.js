// Dec 14 listing snapshot. Frequency matches do not imply channel implementation.
const profiles = {
 M9:['Hybrid','Analog UHF','400-470 MHz','Range fits','Outside range','Unknown','The M9 lists XINPOC and analog UHF. The range covers GMRS frequencies. Confirm transmit limits, SIM support and U.S. network bands.'],
 HP938:['Hybrid','UHF','400-480 MHz','Range fits','Outside range','Unknown','The title says HX938 and 400-480 MHz. The table says 400-520 MHz. Both cover GMRS frequencies. Verify the label.'],
 HP998:['Hybrid','VHF + UHF','Endpoints unknown','Unknown','Unknown','Variant','Both bands appear in the title. Get the channel table for the selected version.'],
 'HX T95':['Hybrid','UHF + possible VHF','136-174 / 400-470 MHz','Range fits','Variant','Optional','The seller photo lists both bands and a single SIM. The title mentions only UHF. Verify VHF on the actual unit.','img/1601498549593-1.jpg'],
 T95:['Hybrid','UHF','Endpoints unknown','Unknown','Unknown','Listed','The title lists UHF and SIM. The specification table covers cellular service only.'],
 'LTE-DR880UV':['Hybrid','Analog + DMR','136-174 / 400-480 MHz','Range fits','Range fits','Optional','The supplier table lists both ranges and SIM bands. Verify analog channel settings and the U.S. hardware revision.'],
 'BQ-889':['Hybrid','Analog UHF','420-450 MHz in manual','Variant','Variant','Optional','The documented UHF version misses GMRS and marine VHF. BinQi advertises other configurations. Verify which ships in this pair. The FAQ says GPS costs extra.','https://device.report/m/61c5f8f39494d535f03333ef8d74e414fadde496247d33f957db9218eea547be_optim.pdf'],
 'DM-880':['Direct','DMR','136-174 or 400-480 MHz','Variant','Variant','Listed','The supplier specifies VHF or UHF. Plug type does not select the band. Verify analog voice support for each version.'],
 'UV-32 Pro':['Direct','Multiband','136-174 / 400-520 MHz on UV-32','Variant','Variant','Listed','Baofeng publishes these ranges for the related UV-32. Confirm Pro transmit limits for this SKU.','https://www.baofengradio.com/products/uv-32'],
 'Mini 5R':['Direct','Analog VHF + UHF','136-174 / 400-480 MHz TX on UV-5R Mini','Variant','Variant','Optional','The manufacturer lists these transmit ranges for the UV-5R Mini. Confirm the seller ships that version.','https://www.baofengradio.com/products/5r-mini'],
 TM2D:['Direct','UHF','400-520 MHz','Range fits','Outside range','Unknown','The title claims FRS and GMRS. Confirm the programmed channels and exact model.'],
 T80:['Direct','Analog VHF + UHF','Endpoints unknown','Unknown','Unknown','Listed','The title and model field disagree. A receive-only range does not establish transmit coverage.']
}
for(const name of ['HX T280','T88PLUS','HX-K300s','BQ-K28'])
 profiles[name]=['Cellular','Cellular PTT','No direct band listed','No direct band','No direct band','Listed','Only network PTT is documented. Cellular frequencies do not establish direct handheld voice capability.']
function bands(r){
 const [mode,kind,range,g,m,gps,note,source]=profiles[r[1]]
 return {mode,kind,range,g,m,gps:gps==='Variant'?(r[2].includes('With GPS')?'Listed':'Unknown'):gps,note,source:source||r[13]}
}
function cat(r){let b=bands(r);return b.mode==='Hybrid'?'Hybrid · '+b.kind:b.kind}
function coverage(r,full=false){
 let b=bands(r)
 return '<div class="bands"><strong>'+b.range+'</strong>'+[['GMRS',b.g],['Marine VHF',b.m],['GPS',b.gps]].map(([label,v])=>'<div><span>'+label+'</span><b class="'+(v==='Range fits'?'fit':v==='Variant'?'maybe':'')+'">'+v+'</b></div>').join('')+'</div>'+(full?'<p>'+b.note+' '+link(b.source,'View evidence')+'</p><small>GMRS Part 95E and marine Part 80 authorization unverified for this SKU. Check transmit and receive limits separately.</small>':'')
}
const filterValues={}
function filters(){
 const choices=['Range fits','Variant','Unknown','Outside range','No direct band']
 const items=[['type','Connection',['Hybrid','Cellular','Direct']],['g','GMRS',choices],['m','Marine VHF',choices],['gps','GPS',['Listed','Optional','Unknown']],['features','Features',['Cellular PTT','SIM mentioned','DMR','Android','Wi-Fi','UHF','VHF']],['cost','500 each',['Up to $50','Up to $40']]]
 return `<section class="guide"><div><b>Hybrid</b> combines direct voice with cellular push-to-talk.</div><div><b>Cellular</b> uses a network. No direct band is listed.</div><div><b>Direct</b> works over the air. No cellular service is listed.</div></section>
 <details><summary>How to read frequency matches</summary><p>Range fits means the advertised band includes the target frequencies. Verify transmit, receive, analog voice and channel programming before buying. A variant needs a specific model or band check. Unknown means the evidence is incomplete. Certification is separate.</p>
 <p>${link('https://www.law.cornell.edu/cfr/text/47/95.1763','GMRS channels')} use 462 and 467 MHz. ${link('https://navcen.uscg.gov/us-vhf-channel-information','U.S. marine VHF')} voice channels use the 156 to 162 MHz region. Check both sides of duplex channels.</p></details>
 <form id="filters" onsubmit="return false" oninput="grid()">
 <div class="find"><input id="q" type="search" aria-label="Search" placeholder="Model, supplier, band or feature"><select id="sort" aria-label="Sort"><option>Priority</option><option>Lowest sample</option><option>Lowest at 100</option><option>Lowest at 500</option></select><button type="button" onclick="document.querySelector('#filters').reset();grid()">Reset</button></div>
 <div class="facets">${items.map(([key,name,opts])=>'<label>'+name+'<select id="'+key+'"><option value="">Any</option>'+opts.map(o=>'<option>'+o+'</option>').join('')+'</select></label>').join('')}</div></form>`
}
function matches(r){
 const b=bands(r),f=filterValues,words=[r[0],r[1],r[2],r[11],r[12],r[14],cat(r),b.range].join(' ').toLowerCase()
 const tags=[b.mode!=='Direct'?'Cellular PTT':'',/\bsim\b/i.test(r[14])||['HX T95','LTE-DR880UV'].includes(r[1])?'SIM mentioned':'',...['DMR','Android','UHF','VHF'].filter(v=>words.includes(v.toLowerCase())||b.kind.includes(v)||(v==='UHF'&&b.g==='Range fits')||(v==='VHF'&&b.m==='Range fits')),/wi-?fi/i.test(words)||['HX T95','T95'].includes(r[1])?'Wi-Fi':'']
 const search=[words,...tags,b.g==='Range fits'?'GMRS':'',b.m==='Range fits'?'Marine VHF':''].join(' ').toLowerCase()
 return (!f.type||f.type===b.mode)&&['g','m','gps'].every(k=>!f[k]||f[k]===b[k])&&(!f.features||tags.includes(f.features))&&(!f.cost||+r[9]/units(r)<=Number(f.cost.slice(-2)))&&f.q.trim().toLowerCase().split(/\s+/).every(t=>search.includes(t))
}
