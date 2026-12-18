// Public model references, 18 Dec 2026. Reference keys are internal, not vendor SKUs.
// Keep merchandise, one-unit freight and volume quotes separate. Missing prices stay null.
const additions = {
  'IP-MX5': {
    maker:'Fujian Quansheng Electronics', variant:'GPS option', key:'ip-mx5', photo:'ip-mx5.jpg',
    listing:'https://www.alibaba.com/product-detail/QUANSHENG-IP-MX5-4G-PoC-Analog_1601941917515.html',
    product:'1601941917515', linkLabel:'Factory listing', price:57.40, basis:'Base listing',
    text:'4G LTE push-to-talk with analog VHF and UHF, optional GPS, PC programming and FM broadcast reception.',
    buying:'The $57.40 indexed price is a starting point. LUOTWO shows $62.40 for one. Another Alibaba offer shows $73.08 to $79.85 at ten units. The GPS build and delivered prices need a quote.',
    note:'Two dealers list transmission on both bands. Their upper UHF limits differ, so the display uses the overlap. The documented LTE modem is regional. Verify the U.S. bands, SIM access, repeater pairs and tones. The AM claim is for aviation. GPS tracking alone does not load repeater settings.',
    sources:[['Specs and photo · Ciberespecialista','https://ciberespecialista.cl/radio-quansheng-ip-mx5-dual-4g-poc-vhfuhf-analogica-ip68'],['TX ranges · Todoradio','https://todoradio.cl/product/quansheng-ip-mx5-poc-analogo-uhf-vhf-doble-banda/'],['Price index','https://electronics.alibaba.com/product/fm-walkie-talkie-radio'],['Single unit','https://luotwo.com/products/ip-mx5-poc-uv-dual-11/'],['Other offers','https://www.alibaba.com/wholesale/quansheng-ip-mx5-4g-gps.html'],['Factory contact','https://qsfj.com/contact']]
  },
  'KG-V55': {
    maker:'Wouxun', variant:'Wideband version', key:'kg-v55', photo:'kg-v55.jpg',
    listing:'https://www.wouxunshop.com/WOUXUN-KG-V55-4G-LTE-VHF-UHF-Portable-Two-Way-Radio-With-ROIP-Cross-Band-Repeater-Real-PTT-p3167486.html',
    price:145, text:'Dual-band analog handheld with LTE, RealPTT and 76-108 MHz FM broadcast receive.',
    note:'The factory lists two wideband options and a narrower amateur version. Only the wideband versions span both targets. Manual repeater shift is documented. Automatic loading and GPS remain unverified.',
    buying:'Confirm the exact version, network bands, platform fees and certification before comparing quotes.',
    sources:[['Specifications and photo · Wouxun','https://www.wouxun.com/radios/KG-V55.aspx']]
  },
  WT2: {
    maker:'Choyong', variant:'Single radio', key:'wt2', photo:'wt2.png',
    listing:'https://www.radioddity.com/collections/analog-fm-radio/products/choyong-wt2',
    price:95.20, text:'UHF analog voice, 4G and Wi-Fi push-to-talk, with a standalone AM, FM and shortwave receiver.',
    note:'Radioddity lists 522-1710 kHz medium wave and 64-108 MHz FM. Its cellular push-to-talk groups only work with other WT2 units. No marine transmitter or GMRS repeater programming is established.',
    buying:'Confirm the SIM arrangement, recurring fees and supported territories.',
    sources:[['Specs and photo · Radioddity','https://www.radioddity.com/collections/analog-fm-radio/products/choyong-wt2'],['Manufacturer overview','https://www.choyongradio.com/blog/detail/id/21.html']]
  },
  PO26601: {
    maker:'Quanzhou Feijie Electron', variant:'U.S. filing', key:'po26601', photo:null,
    listing:'https://fccid.io/2AN96PO26601', linkLabel:'FCC filing', price:null,
    text:'The filing covers LTE and GMRS, including the 467 MHz repeater inputs.',
    note:'The user manual shows GNSS settings. Verify that GPS is installed and available to software on the shipping unit. No marine transmitter or automatic repeater database has been verified.',
    buying:'Match the label and firmware to FCC ID 2AN96PO26601. No verified U.S. purchase listing or delivered price for this unit.',
    sources:[['FCC exhibits and manual','https://fccid.io/2AN96PO26601'],['External photos · FCC filing','https://fccid.io/2AN96PO26601/External-Photos/External-photo-9769122']]
  },
  'GMRS-PRO': {
    maker:'BTECH', variant:'Phone-assisted', key:'btech-gmrs-pro', photo:'btech-gmrs-pro.jpg',
    listing:'https://baofengtech.com/product/gmrs-pro/', price:166.89,
    text:'GMRS handheld with GPS, Bluetooth, FM broadcast and receive-only VHF scanning.',
    note:'RepeaterBook Connect can write Nearby and Favorites into radio memories over Bluetooth using a supported iPhone and subscription. Back up the affected banks first. This workflow needs a phone.',
    buying:'Use this as a reference for nearby repeater programming. Service fees are separate from the radio price.',
    sources:[['Product and photo · BTECH','https://baofengtech.com/product/gmrs-pro/'],['Specifications','https://baofengtech.com/wp-content/uploads/2023/03/btechspec_gmrspro_v3.pdf'],['GMRS grant','https://fccid.io/2AGND-GMRS-PRO'],['RepeaterBook Connect','https://www.repeaterbook.com/rbconnect/rbcradios.php']]
  },
  'PREPPER 1': {
    maker:'Connect Systems', variant:'Amateur radio reference', key:'prepper-1', photo:null,
    listing:'https://www.csi-radios.com/', linkLabel:'Supplier site', price:299, basis:'Prior listing',
    text:'GPS roaming loads the 64 nearest amateur repeaters from an onboard database, even offline.',
    note:'This is a reference for automatic programming. The documented directory covers amateur repeaters. Automatic GMRS channel and tone selection remains unverified.',
    buying:'Historical product listing. Price and availability need reconfirmation. Check which directories the radio supports.',
    sources:[['Confirm with Connect Systems','https://www.connectsystems.com/company/contact.htm']]
  }
}
for(const [model,o] of Object.entries(additions)){
  rows.push([o.maker,model,o.variant,'Unit',o.price==null?null:'1',o.price,null,null,null,null,o.buying,o.product||o.key,o.key,o.listing,o.text,''])
}
