// Public model references, updated 25 Dec 2026. Reference keys are internal, not vendor SKUs.
// Keep merchandise, one-unit freight and volume quotes separate. Missing prices stay null.
const additions = {
  "DR-550UV": {
    "key": "dr-550uv",
    "maker": "Kydera",
    "variant": "Analog + DMR · Optional GPS",
    "listing": "https://www.kydera.com/products-details/664.html",
    "linkLabel": "Kydera product page",
    "price": null,
    "photo": "dr-550uv.jpg",
    "bulkPricing": true,
    "text": "Dual-band analog FM and DMR handheld with 4,000 channels in 16 zones. GPS is optional.",
    "buying": "Kydera quoted $68 each at 100 and $62 at 500, both FOB. GPS inclusion, the delivered sample price, shipping and any engineering fees remain open.",
    "note": "Kydera says the GPS version can use a preloaded list to select a nearby open repeater. Automatic selection of analog GMRS channels and tones, offline operation and support for our software still need verification.",
    "sources": [
      [
        "Product and photo · Kydera",
        "https://www.kydera.com/products-details/664.html"
      ]
    ],
    "profile": [
      "Direct",
      "Analog + DMR",
      "136-174 / 400-480 MHz",
      "Range fits",
      "Range fits",
      "Optional"
    ],
    "lte": "Not listed",
    "broadcast": "Unknown"
  },
  "APX4000": {
    "key": "hx-apx4000",
    "maker": "HONGXUN",
    "variant": "Analog · GPS version proposed",
    "listing": "http://www.hxkjradio.com/en/model?m=APX4000",
    "linkLabel": "HONGXUN product page",
    "price": null,
    "photo": "hx-apx4000.jpg",
    "manualUpdate": {
      "source": "Alibaba",
      "date": "2026-12-25",
      "gps": "Optional",
      "software": "Unverified",
      "condition": "Manual selection reported"
    },
    "text": "Analog handheld with 199 channels, USB-C charging and one-button frequency pairing. Zhouxun proposed a GPS version.",
    "buying": "The public catalog shows $58 to $63 for one unit and lists 25 W. The supplier sheet lists 10 W. Pricing for the proposed GPS version is pending.",
    "note": "Zhouxun confirmed manual selection of saved GMRS repeaters and tones on the APX4000, R7 and HP938, with no automatic GPS switching as supplied. Support for custom software and its cost remain unconfirmed.",
    "sources": [
      [
        "Catalog and photo · HONGXUN",
        "http://www.hxkjradio.com/en/model?m=APX4000"
      ]
    ],
    "profile": [
      "Direct",
      "Analog",
      "136-174 / 240-260 / 350-390 / 400-520 MHz",
      "Range fits",
      "Range fits",
      "Optional"
    ],
    "lte": "Not listed",
    "broadcast": "Unknown"
  },
  'IP-MX5': {
    maker:'Fujian Quansheng Electronics', variant:'GPS option', key:'ip-mx5', photo:'ip-mx5.jpg',
    listing:'https://www.alibaba.com/product-detail/QUANSHENG-IP-MX5-4G-PoC-Analog_1601941917515.html',
    product:'1601941917515', linkLabel:'Factory listing', price:57.40, basis:'Base listing',
    text:'4G LTE push-to-talk with analog VHF and UHF, optional GPS, PC programming and FM broadcast reception.',
    buying:'The $57.40 indexed price is a starting point. LUOTWO shows $62.40 for one. Another Alibaba offer shows $73.08 to $79.85 at ten units. Check the current GPS offer separately.',
    note:'Two dealers list transmission on both bands. Their upper UHF limits differ, so the display uses the overlap. The documented LTE modem is regional. Verify the U.S. bands, SIM access, repeater pairs and tones. The AM claim is for aviation. GPS tracking alone does not load repeater settings.',
    sources:[['Specs and photo · Ciberespecialista','https://ciberespecialista.cl/radio-quansheng-ip-mx5-dual-4g-poc-vhfuhf-analogica-ip68'],['TX ranges · Todoradio','https://todoradio.cl/product/quansheng-ip-mx5-poc-analogo-uhf-vhf-doble-banda/'],['Price index','https://electronics.alibaba.com/product/fm-walkie-talkie-radio'],['Single unit','https://luotwo.com/products/ip-mx5-poc-uv-dual-11/'],['Other offers','https://www.alibaba.com/wholesale/quansheng-ip-mx5-4g-gps.html'],['Factory contact','https://qsfj.com/contact']]
  },
  'KG-V55': {
    maker:'Wouxun', variant:'Wideband version', key:'kg-v55', photo:'kg-v55.jpg',
    listing:'https://www.wouxunshop.com/WOUXUN-KG-V55-4G-LTE-VHF-UHF-Portable-Two-Way-Radio-With-ROIP-Cross-Band-Repeater-Real-PTT-p3167486.html',
    price:145, text:'Dual-band analog handheld with LTE, RealPTT and 76-108 MHz FM broadcast receive.',
    note:'The factory lists two wideband options and a narrower amateur version. Only the wideband versions span both targets. Manual repeater shift is documented. Wouxun says the stock firmware cannot run our offline repeater app. USB supports charging and programming saved channels only. A computer cannot control push-to-talk or audio, read live GPS or channel data, or verify a temporary channel pair with separate transmit and receive tones. GPS hardware remains unconfirmed.',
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
    buying:'Match the label and firmware to FCC ID 2AN96PO26601. Check the exact U.S. version separately from the public filing.',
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
    maker:'Connect Systems', variant:'CS7000-M17 Plus reference', key:'prepper-1', photo:'cs7000-plus.jpg',
    listing:'https://www.csi-radios.com/cs7000-m17-plus-with-gps-bluetooth-mandown-vibrator/', linkLabel:'CS7000-M17 Plus', price:299, basis:'Retail reference',
    text:'GPS roaming loads the 64 nearest amateur repeaters from an onboard database, even offline.',
    note:'The CS7000-M17 Plus has offline GPS roaming without a phone. Frequency overlap alone does not qualify a radio for GMRS. Its directory covers amateur repeaters. WaffleCPS reports USB tests on saved programming. Live channel control and GMRS operation remain unverified.',
    buying:'Photo and $299 retail reference are for the CS7000-M17 Plus. Confirm the current build and availability. The listing describes scanning, tone analysis and keypad editing.',
    sources:[['GPS roaming and photo · CSI','https://www.csi-radios.com/cs7000-m17-plus-with-gps-bluetooth-mandown-vibrator/'],['Hardware','https://www.connectsystems.com/amateur-products/CS7000-M17-plus.html'],['Firmware','https://www.connectsystems.com/amateur-software/CS7000_m17_plus_software.html'],['USB tests · WaffleCPS','https://github.com/compuvin/WaffleCPS']]
  }
}
Object.assign(additions, {
  "TD-H9": {
    "key": "td-h9-gmrs",
    "maker": "TIDRADIO",
    "variant": "U.S. GMRS option · Type-C",
    "listing": "https://tidradio.com/products/td-h9-10w-bluetooth-aprs-radio-handheld",
    "linkLabel": "Product page",
    "price": null,
    "photo": null,
    "note": "The U.S. GMRS version lists VHF receive and FM broadcast. Check the exact label, firmware and GMRS grant. Aviation AM does not establish AM broadcast reception.",
    "text": "U.S. GMRS option · Type-C · TIDRADIO",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Product page",
        "https://tidradio.com/products/td-h9-10w-bluetooth-aprs-radio-handheld"
      ]
    ],
    "profile": [
      "Direct",
      "GMRS option",
      "462 / 467 MHz TX",
      "Range fits",
      "RX only",
      "Listed"
    ],
    "lte": "Not listed",
    "broadcast": "FM"
  },
  "AP200C": {
    "key": "ap200c",
    "maker": "GLOHE",
    "variant": "Dual SIM · GPS option",
    "listing": "https://www.gloheptt.com/product/ap200c/",
    "linkLabel": "Product page",
    "price": null,
    "photo": "ap200c.jpg",
    "note": "GLOHE says the AP200C costs the least of the three. No prices were quoted. GPS is optional. GLOHE reports built-in repeater functions. Its software sets radio parameters and cellular push-to-talk accounts. GLOHE offers no open API or SDK for our app to switch repeaters in real time.",
    "text": "Dual nano SIM slots, LTE push-to-talk and analog UHF. GLOHE ties location reporting to the platform configuration.",
    "buying": "Verify the GPS option and platform version on the U.S. unit.",
    "sources": [
      [
        "Product and photo · GLOHE",
        "https://www.gloheptt.com/product/ap200c/"
      ]
    ],
    "profile": [
      "Hybrid",
      "Analog UHF",
      "400-470 MHz",
      "Range fits",
      "Outside range",
      "Optional"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "AP260C": {
    "key": "ap260c",
    "maker": "GLOHE",
    "variant": "Dual SIM · GPS option",
    "listing": "https://www.gloheptt.com/product/ap260c/",
    "linkLabel": "Product page",
    "price": null,
    "photo": "ap260c.png",
    "note": "GPS is optional. GLOHE reports built-in repeater functions. Its software sets radio parameters and cellular push-to-talk accounts. GLOHE offers no open API or SDK for our app to switch repeaters in real time.",
    "text": "Two nano SIM slots, LTE push-to-talk and analog UHF. The product page names RealPTT and XIN POC Global.",
    "buying": "The title says 2 W and the specification gives a 3 W ceiling. Confirm the power on the offered U.S. model.",
    "sources": [
      [
        "Product and photo · GLOHE",
        "https://www.gloheptt.com/product/ap260c/"
      ]
    ],
    "profile": [
      "Hybrid",
      "Analog UHF",
      "400-470 MHz",
      "Range fits",
      "Outside range",
      "Optional"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "AP588C": {
    "key": "ap588c",
    "maker": "GLOHE",
    "variant": "Cat 1 bis · GPS option",
    "listing": "https://www.gloheptt.com/product/ap588c/",
    "linkLabel": "Product page",
    "price": null,
    "photo": "ap588c.png",
    "note": "GPS is optional. GLOHE reports built-in repeater functions. Its software sets radio parameters and cellular push-to-talk accounts. GLOHE offers no open API or SDK for our app to switch repeaters in real time.",
    "text": "LTE Cat 1 bis with a nano SIM slot and up to 5 W on analog UHF. The manufacturer lists RealPTT and XIN POC.",
    "buying": "LTE bands depend on the fitted modem. Check its exact suffix and the GPS option on the U.S. unit.",
    "sources": [
      [
        "Product and photo · GLOHE",
        "https://www.gloheptt.com/product/ap588c/"
      ]
    ],
    "profile": [
      "Hybrid",
      "Analog UHF",
      "400-470 MHz",
      "Range fits",
      "Outside range",
      "Optional"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "DR7610S": {
    "key": "dr7610s",
    "maker": "Covalue",
    "variant": "UHF · half keypad",
    "listing": "https://www.covalue.cn/product_detail/9.html",
    "linkLabel": "Product page",
    "price": null,
    "photo": null,
    "note": "GPS is optional. The D7 series also has a separate 136-174 MHz VHF version. Support for our software to select a nearby GMRS repeater and its tones from an offline list without a phone or SIM is unverified.",
    "text": "UHF · half keypad · Covalue",
    "buying": "Awaiting a quote for the most economical GPS model, including delivery for one sample, 100 and 500 units and any one-time engineering fee.",
    "sources": [
      [
        "Covalue DR7610S product and photo",
        "https://www.covalue.cn/product_detail/9.html"
      ]
    ],
    "profile": [
      "Direct",
      "Analog + DMR",
      "400-512 MHz UHF option",
      "Range fits",
      "Outside range",
      "Optional"
    ],
    "lte": "Not listed",
    "broadcast": "Unknown",
    "grantNote": "The supplied grants identify the DR7810S-2. GMRS Part 95E and marine Part 80 remain unverified for the DR7610S."
  },
  "DR7810S": {
    "key": "dr7810s",
    "maker": "Covalue",
    "variant": "UHF · full keypad",
    "listing": "https://www.covalue.cn/product_detail/8.html",
    "linkLabel": "Product page",
    "price": null,
    "photo": null,
    "note": "GPS is optional. The D7 series also has a separate 136-174 MHz VHF version. Support for our software to select a nearby GMRS repeater and its tones from an offline list without a phone or SIM is unverified.",
    "text": "UHF · full keypad · Covalue",
    "buying": "OEM orders start at 200 units. No delivered prices yet for a sample, 100 units or 500 units. One-time engineering costs remain unconfirmed.",
    "sources": [
      [
        "Covalue DR7810S product and photo",
        "https://www.covalue.cn/product_detail/8.html"
      ],
      [
        "DR7810S-2 grant records",
        "https://fccid.io/Y4GDR7810S2"
      ]
    ],
    "profile": [
      "Direct",
      "Analog + DMR",
      "400-512 MHz UHF option",
      "Range fits",
      "Outside range",
      "Optional"
    ],
    "lte": "Not listed",
    "broadcast": "Unknown",
    "grantNote": "The DR7810S-2 grants under FCC ID Y4GDR7810S-2 list Parts 22 and 90 for UHF and Part 15C for 2.4 GHz. They do not show GMRS Part 95E. Marine Part 80 remains unverified."
  },
  "K52S": {
    "key": "k52s",
    "maker": "Risen",
    "variant": "U.S. LTE configuration requested",
    "listing": "https://en.recentchina.com/",
    "linkLabel": "Supplier site",
    "price": null,
    "photo": null,
    "note": "The U.S. configuration is still open. Check the exact analog band, GPS, GMRS ID and repeater control before comparing other K52S listings.",
    "text": "U.S. LTE configuration requested · Risen",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Supplier site",
        "https://en.recentchina.com/"
      ]
    ],
    "profile": [
      "Hybrid",
      "UHF inquiry",
      "Endpoints unknown",
      "Unknown",
      "Unknown",
      "Unknown"
    ],
    "lte": "4G claim",
    "broadcast": "Unknown"
  },
  "UNIWA F400": {
    "key": "f400",
    "maker": "CWELL / Connectech",
    "variant": "Unlocked U.S. model · cradle",
    "listing": "https://www.cwelltech.com/product/uniwa-f400-octa-core-ip65-android-15-walkie-talkie/",
    "linkLabel": "Product page",
    "price": null,
    "photo": null,
    "note": "Android PoC handset. The supplier reports press and release events while locked. Two-way speech in a custom app still needs a demonstration.",
    "text": "Unlocked U.S. model · cradle · CWELL / Connectech",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Product page",
        "https://www.cwelltech.com/product/uniwa-f400-octa-core-ip65-android-15-walkie-talkie/"
      ]
    ],
    "profile": [
      "Cellular",
      "Cellular PTT",
      "No direct band listed",
      "No direct band",
      "No direct band",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "BQ-H18 BM": {
    "key": "bqh18-bm",
    "maker": "BinQi",
    "variant": "U.S. Android build · SIM not included",
    "listing": "https://us.binqiradio.com/products/bq-h18",
    "linkLabel": "Model family",
    "price": null,
    "photo": null,
    "note": "GPS is optional. The two-unit quote leaves GPS unspecified. App control of the talk button with the screen locked still needs verification.",
    "text": "U.S. Android build · SIM not included · BinQi",
    "buying": "Check the firmware build and GPS option. The radios ship without SIM cards. Cellular service requires a SIM.",
    "sources": [
      [
        "Model family",
        "https://us.binqiradio.com/products/bq-h18"
      ]
    ],
    "profile": [
      "Cellular",
      "Cellular PTT",
      "No direct band listed",
      "No direct band",
      "No direct band",
      "Optional"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "BQ-889 US": {
    "key": "bq889-direct",
    "maker": "BinQi",
    "variant": "Factory inquiry · GPS option",
    "listing": "https://us.binqiradio.com/products/bq-889",
    "linkLabel": "Model family",
    "price": null,
    "photo": null,
    "note": "This is the factory inquiry for a U.S. GMRS version. The two-radio marketplace listing is separate. Verify the GMRS grant for the offered build.",
    "text": "Factory inquiry · GPS option · BinQi",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Model family",
        "https://us.binqiradio.com/products/bq-889"
      ]
    ],
    "profile": [
      "Hybrid",
      "Analog UHF / VHF",
      "U.S. band limits pending",
      "Variant",
      "Variant",
      "Optional"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "S380": {
    "key": "s380-factory",
    "maker": "Inrico",
    "variant": "S380/P04 · factory",
    "listing": "https://www.inricosolutions.com/products/S380",
    "linkLabel": "Product page",
    "price": null,
    "photo": null,
    "note": "The manufacturer reports locked-screen Wi-Fi voice without a SIM. The specific app, build and button release still need a demonstration. Pricing is handled through dealers.",
    "text": "S380/P04 · factory · Inrico",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Product page",
        "https://www.inricosolutions.com/products/S380"
      ]
    ],
    "profile": [
      "Cellular",
      "Cellular PTT",
      "No direct band listed",
      "No direct band",
      "No direct band",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "S380 US": {
    "key": "s380-integrated",
    "maker": "Integrated Radio",
    "variant": "Inrico S380 · unlocked",
    "listing": "https://integratedradio.com/products/inrico-s380",
    "linkLabel": "Dealer listing",
    "price": 360,
    "photo": null,
    "note": "Hardware only. The distributor confirmed no recurring service. The U.S. unit and the original factory inquiry are tracked separately. A button event alone does not prove locked-screen audio.",
    "text": "Inrico S380 · unlocked · Integrated Radio",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Dealer listing",
        "https://integratedradio.com/products/inrico-s380"
      ],
      [
        "Manufacturer",
        "https://www.inricosolutions.com/products/S380"
      ]
    ],
    "profile": [
      "Cellular",
      "Cellular PTT",
      "No direct band listed",
      "No direct band",
      "No direct band",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "S380 bulk": {
    "key": "s380-sidewalk",
    "maker": "Sidewalk Radios",
    "variant": "Inrico S380 · special order",
    "listing": "https://www.sidewalkradios.com/shop/s380-inrico-s380-74",
    "linkLabel": "Dealer bundle",
    "price": null,
    "photo": null,
    "note": "The dealer required a minimum order for unlocked stock. The linked service bundle is a different offer from the requested hardware-only sample.",
    "text": "Inrico S380 · special order · Sidewalk Radios",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Dealer bundle",
        "https://www.sidewalkradios.com/shop/s380-inrico-s380-74"
      ],
      [
        "Manufacturer",
        "https://www.inricosolutions.com/products/S380"
      ]
    ],
    "profile": [
      "Cellular",
      "Cellular PTT",
      "No direct band listed",
      "No direct band",
      "No direct band",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "V930": {
    "key": "myt-v930",
    "maker": "MYT",
    "variant": "Android 8 · U.S. inquiry",
    "listing": "https://www.myt123.com/product/8/",
    "linkLabel": "Manufacturer line",
    "price": null,
    "photo": null,
    "note": "The supplier reported no PIN-locked app control. The per-unit figures exclude estimated freight. The GPS specification alone says nothing about access to an analog repeater.",
    "text": "Android 8 · U.S. inquiry · MYT",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Manufacturer line",
        "https://www.myt123.com/product/8/"
      ],
      [
        "Dealer model reference",
        "https://www.twowayradiocity.com/p/TWRC-TH0041.html"
      ]
    ],
    "profile": [
      "Cellular",
      "Cellular PTT",
      "No direct band listed",
      "No direct band",
      "No direct band",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "MateTalk L2": {
    "key": "matetalk-l2",
    "maker": "Retevis",
    "variant": "Stock version",
    "listing": "https://www.retevis.com/products/retevis-matetalk-l2-poc-radio-4g-dual-sim-network-walkie-talkie-with-uhf/vhf-dual-mode",
    "linkLabel": "Product page",
    "price": null,
    "photo": null,
    "note": "Check the selected band. A relay between network and analog voice does not automatically program nearby repeaters. The stock version lacks supported third-party app integration.",
    "text": "Stock version · Retevis",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Product page",
        "https://www.retevis.com/products/retevis-matetalk-l2-poc-radio-4g-dual-sim-network-walkie-talkie-with-uhf/vhf-dual-mode"
      ]
    ],
    "profile": [
      "Hybrid",
      "UHF or VHF",
      "136-174 or 400-470 MHz",
      "Variant",
      "Variant",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "D22": {
    "key": "kayo-d22",
    "maker": "KaYoTom",
    "variant": "Standard hybrid",
    "listing": "https://globalkayotom.com/products/kayotom-d22-hybrid-dual-mode-global-poc-walkie-talkie-gmrs-two-way-radio",
    "linkLabel": "Product page",
    "price": null,
    "photo": null,
    "note": "The supplier reports no GPS or Wi-Fi. The advertised GMRS compatibility still needs an exact U.S. grant.",
    "text": "Standard hybrid · KaYoTom",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Product page",
        "https://globalkayotom.com/products/kayotom-d22-hybrid-dual-mode-global-poc-walkie-talkie-gmrs-two-way-radio"
      ]
    ],
    "profile": [
      "Hybrid",
      "Analog UHF",
      "462 / 467 MHz claim",
      "Range fits",
      "Outside range",
      "Unavailable"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "W6 Plus": {
    "key": "w6-plus",
    "maker": "Anysecu",
    "variant": "Standard UHF option",
    "listing": "https://www.realptt.app/tienda/anysecu-w6-plus-uhf-poc",
    "linkLabel": "Model reference",
    "price": null,
    "photo": null,
    "note": "Third-party model information only. The manufacturer declined the proposed integration. U.S. firmware and access to the radio controller remain unconfirmed.",
    "text": "Standard UHF option · Anysecu",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Model reference",
        "https://www.realptt.app/tienda/anysecu-w6-plus-uhf-poc"
      ],
      [
        "Manufacturer",
        "https://www.szanysecu.com/"
      ]
    ],
    "profile": [
      "Hybrid",
      "Analog UHF",
      "400-470 MHz",
      "Range fits",
      "Outside range",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  },
  "W6 Pro": {
    "key": "w6-pro",
    "maker": "Anysecu",
    "variant": "Standard UHF option",
    "listing": "https://manuals.plus/asin/B0D9Y5KG2K",
    "linkLabel": "Model reference",
    "price": null,
    "photo": null,
    "note": "Third-party model information only. The manufacturer declined the proposed integration. U.S. firmware and access to the radio controller remain unconfirmed.",
    "text": "Standard UHF option · Anysecu",
    "buying": "Verify the quoted build and applicable freight before ordering.",
    "sources": [
      [
        "Model reference",
        "https://manuals.plus/asin/B0D9Y5KG2K"
      ],
      [
        "Manufacturer",
        "https://www.szanysecu.com/"
      ]
    ],
    "profile": [
      "Hybrid",
      "Analog UHF",
      "400-470 MHz",
      "Range fits",
      "Outside range",
      "Listed"
    ],
    "lte": "Listed",
    "broadcast": "Unknown"
  }
})
// Examples for comparing off-grid features. No supplier workflow or price is attached.
Object.assign(additions, {
  'T-Deck Plus': {
    maker:'LILYGO', variant:'915 MHz · keyboard and GPS', key:'t-deck-plus-915', photo:'lily.jpg',
    listing:'https://lilygo.cc/en-us/products/t-deck-plus-meshtastic',
    reference:true, price:null, lte:'Not listed', lora:'Listed', meshtastic:'Supported',
    text:'A handheld for short messages and location sharing with compatible LoRa nodes.',
    buying:'Use the 915 MHz version and the US region for this comparison. A radio link still requires another compatible node in range.',
    note:'The Plus model has a keyboard, a GPS receiver and an SX1262. Meshtastic documents this device. No GMRS voice or voice repeater programming is listed.',
    sources:[['Supported hardware · Meshtastic','https://meshtastic.org/docs/hardware/devices/lilygo/tdeck/'],['Product and photo · LILYGO','https://lilygo.cc/en-us/products/t-deck-plus-meshtastic'],['US region','https://meshtastic.org/docs/configuration/radio/lora/']]
  },
  RB24: {
    maker:'Retevis', variant:'Digital LoRa voice', key:'retevis-rb24', photo:'rb24.jpg',
    listing:'https://www.retevis.com/products/rb24-digital-direct-frequency-long-range-uhf-handheld-radio-2pack',
    reference:true,price:null, lte:'Not listed',lora:'Listed',meshtastic:'Other protocol',
    text:'A digital UHF handheld using LoRa for voice with compatible Retevis equipment.',
    note:'Retevis lists only the RB24 and RB91 as compatible. The frequency range overlaps GMRS, but this model uses a different digital voice protocol. Meshtastic support is undocumented.',
    buying:'The linked listing is for two. This is a protocol comparison only.',
    sources:[['Product and photo · Retevis','https://www.retevis.com/products/rb24-digital-direct-frequency-long-range-uhf-handheld-radio-2pack'],['Radio compatibility','https://www.retevis.com/blog/faqs-on-retevis-rb91-and-rb24-long-range-radio-communication-solution-part-2']]
  }
})
for(const [model,o] of Object.entries(additions)){
  rows.push([o.maker,model,o.variant,'Unit',o.price==null?null:'1',o.price,null,null,null,null,o.buying,o.product||o.key,o.key,o.listing,o.text,''])
}
