import { useState } from "react";

// ─────────────────────────────────────────────
// INDONESIA SVG MAP — simplified major islands
// ─────────────────────────────────────────────
function IndonesiaMap({ style }) {
  return (
    <svg viewBox="0 0 1000 260" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", ...style }} aria-hidden="true">
      <defs>
        <filter id="islandGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g fill="#5D9E45" filter="url(#islandGlow)">
        {/* SUMATRA — elongated NW-SE */}
        <path d="M 32,52 C 46,40 64,44 78,57 C 92,70 102,90 113,112 C 124,134 133,156 137,174 C 141,192 138,204 129,207 C 118,210 105,203 94,190 C 82,175 72,156 63,135 C 53,112 43,88 38,68 Z" />
        {/* JAVA — thin elongated strip */}
        <path d="M 162,213 C 185,205 218,200 254,198 C 290,196 324,197 352,201 C 374,204 388,210 391,218 C 393,224 382,230 364,232 C 340,234 310,232 280,230 C 248,228 218,225 192,222 C 170,219 160,216 162,213 Z" />
        {/* KALIMANTAN — large central island */}
        <path d="M 255,46 C 284,37 322,36 358,43 C 386,50 410,64 420,84 C 430,104 428,128 420,152 C 411,176 395,192 373,198 C 348,204 318,204 291,196 C 262,187 238,170 226,148 C 214,125 214,98 222,76 C 232,56 248,52 255,46 Z" />
        {/* SULAWESI — distinctive orchid / K shape */}
        <path d="
          M 448,70 C 462,62 476,66 482,80 C 488,95 484,114 476,128
          C 487,135 500,144 506,157 C 512,170 508,184 498,190
          C 487,196 473,192 464,183 C 460,172 458,160 456,148
          C 450,158 446,172 447,184 C 447,196 451,205 447,210
          C 443,215 434,215 427,208 C 420,200 418,187 422,174
          C 414,181 406,186 397,184 C 387,182 380,173 381,163
          C 382,152 390,143 401,137 C 414,130 426,122 430,111
          C 425,100 422,86 427,75 Z" />
        {/* PAPUA — large eastern mass */}
        <path d="M 588,66 C 618,54 656,50 694,57 L 736,68 C 766,79 790,97 800,120 C 810,143 804,168 788,184 C 770,200 744,206 716,205 C 686,204 655,196 630,183 C 605,170 588,152 583,130 C 578,108 580,86 588,66 Z" />
        {/* BIRD'S HEAD — Papua Barat peninsula */}
        <path d="M 554,88 C 568,80 582,82 586,94 C 590,106 583,120 572,126 C 560,132 547,128 542,116 C 537,104 542,94 554,88 Z" />
        {/* NUSA TENGGARA — island chain east of Java */}
        <path d="M 392,227 L 412,221 L 430,220 L 446,223 L 460,228 L 472,232 L 484,228 L 498,222 L 514,220 L 524,223 L 526,230 L 514,234 L 498,234 L 484,232 L 470,236 L 454,234 L 438,232 L 422,230 L 406,232 L 392,231 Z" />
        {/* MALUKU — small island cluster */}
        <ellipse cx="556" cy="118" rx="10" ry="14" />
        <ellipse cx="548" cy="148" rx="8"  ry="11" />
        <ellipse cx="572" cy="152" rx="9"  ry="12" />
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────
// CERTIFICATION DATA
// ─────────────────────────────────────────────
const CERT_DATABASE = {
  "vanilla-beans": {
    label: "Vanilla Beans", hs_code: "0905.10.00", emoji: "🌿", coming_soon: false,
    destinations: {
      "United States": {
        flag: "🇺🇸",
        market_note: "Largest vanilla importer globally. Strict FDA oversight under FSMA.",
        certifications: [
          { id:"fda-reg", name:"FDA Food Facility Registration", authority:"U.S. Food & Drug Administration", category:"regulatory", urgency:"mandatory", est_days:"7–14 days", cost:"Free (online)",
            short_desc:"Mandatory registration of your export facility with the US FDA — required before your first shipment can legally enter the US market.",
            description:"Under the Food Safety Modernization Act (FSMA), every foreign food facility that manufactures, processes, packs, or holds food for US consumption must register with the FDA. Without this registration number, your shipment will be refused entry. Registration must be renewed every two years.",
            steps:["Register at FDA Industry Systems (FIS) portal — fis.fda.gov","Obtain your unique FDA registration number","Designate a US Agent (a person or company physically located in the US)","Renew biennially during Oct 1 – Dec 31 of even-numbered years"],
            link:"https://www.fda.gov/food/food-safety-modernization-act-fsma" },
          { id:"phyto", name:"Phytosanitary Certificate", authority:"BKIPM – Indonesian Agricultural Quarantine Agency", category:"quarantine", urgency:"mandatory", est_days:"3–7 days", cost:"~IDR 50,000–200,000",
            short_desc:"An official government certificate proving your vanilla beans are free from pests, diseases, and invasive organisms — issued per shipment.",
            description:"Issued by BKIPM to certify that the plant commodity meets phytosanitary import requirements of the destination country. It must accompany every export consignment. Without it, USDA-APHIS will quarantine or destroy the shipment at the importer's expense.",
            steps:["Submit application to the nearest BKIPM office at the port of export","Provide product samples for laboratory inspection","Pass visual and lab-based pest/disease inspection","Collect the signed phytosanitary certificate before vessel loading"],
            link:"https://www.bkipm.pertanian.go.id" },
          { id:"coo", name:"Certificate of Origin (Form A / CO)", authority:"KADIN / Dinas Perdagangan", category:"trade", urgency:"mandatory", est_days:"1–3 days", cost:"~IDR 25,000–100,000",
            short_desc:"Official proof that your product was produced in Indonesia — unlocks preferential GSP tariff rates and is required by US customs.",
            description:"A Certificate of Origin proves the national origin of the exported goods. For Indonesian vanilla beans exported to the US, Form A (under the Generalized System of Preferences) allows Indonesian exporters to benefit from reduced or zero import duties.",
            steps:["Register your company on the INATRIMS portal (Ministry of Trade system)","Prepare commercial invoice, packing list, and draft Bill of Lading","Submit application to KADIN or Disperindag office","Receive and attach CO Form A to your shipping documents"],
            link:"https://inatrims.kemendag.go.id" },
          { id:"prior-notice", name:"FDA Prior Notice", authority:"U.S. Food & Drug Administration", category:"regulatory", urgency:"mandatory", est_days:"Submit 2–8 hrs before port arrival", cost:"Free",
            short_desc:"An advance electronic notification sent to the FDA before every shipment arrives in the US — failure to submit results in immediate detention.",
            description:"Prior Notice is an FDA requirement under the Bioterrorism Act. An electronic notification must be submitted via the FDA's Prior Notice System Interface (PNSI) before each food shipment arrives. The Prior Notice Confirmation Number must be included in all shipping documentation.",
            steps:["Access the FDA Prior Notice System Interface (PNSI) — pnsi.fda.gov","Submit shipment details: product description, quantity, manufacturer, shipper, arrival details","Receive your Prior Notice Confirmation Number (PNCN)","Include the PNCN on the bill of lading and commercial invoice for every shipment"],
            link:"https://www.fda.gov/food/importing-food" },
          { id:"residue-test", name:"Pesticide Residue & Contaminant Testing", authority:"Accredited Lab (ISO/IEC 17025)", category:"quality", urgency:"highly_recommended", est_days:"5–10 days", cost:"~IDR 1.5–3 million/test",
            short_desc:"Lab analysis confirming your vanilla beans meet US EPA and FDA maximum residue limits (MRLs) for pesticides, aflatoxin, and heavy metals.",
            description:"The US EPA and FDA enforce strict MRLs for hundreds of pesticides in imported food. Indonesian spices face frequent heightened scrutiny. A failed test leads to shipment detention, re-export, or destruction at the exporter's cost. Proactive testing and a Certificate of Analysis (CoA) significantly reduce this risk.",
            steps:["Send representative product samples to an accredited lab (SGS, Intertek, or BSN)","Request full panel: Aflatoxin B1, B2, G1, G2 — pesticide residues — heavy metals (Pb, Cd, As, Hg) — moisture","Review CoA against US EPA MRL database","Attach original CoA to every shipment's documentation package"],
            link:null }
        ]
      },
      "European Union": {
        flag:"🇪🇺", market_note:"World's top vanilla importer. Strong focus on aflatoxin and pesticide compliance under RASFF.",
        certifications:[
          { id:"phyto-eu", name:"Phytosanitary Certificate", authority:"BKIPM – Indonesian Agricultural Quarantine Agency", category:"quarantine", urgency:"mandatory", est_days:"3–7 days", cost:"~IDR 50,000–200,000",
            short_desc:"A government-issued health certificate certifying freedom from regulated pests — mandatory under EU Regulation 2016/2031 on plant health.",
            description:"All plant commodities imported into the EU must be accompanied by a valid phytosanitary certificate from the exporting country's national plant protection organization. For Indonesia, this is BKIPM.",
            steps:["Submit export application to BKIPM at your designated port of export","Provide product samples for physical and laboratory pest inspection","Receive formal inspection report from BKIPM officer","Collect the signed phytosanitary certificate before vessel loading"],
            link:"https://www.bkipm.pertanian.go.id" },
          { id:"coo-eu", name:"Certificate of Origin (Form A — EU GSP)", authority:"KADIN / Dinas Perdagangan", category:"trade", urgency:"mandatory", est_days:"1–3 days", cost:"~IDR 25,000–100,000",
            short_desc:"A trade document proving Indonesian origin that activates the EU's GSP — reducing your import tariff to near zero.",
            description:"Indonesia benefits from the EU's Standard GSP program. To claim this preference, you must submit Form A at EU customs. Errors invalidate the GSP claim and subject the importer to full MFN duties.",
            steps:["Prepare commercial invoice, packing list, and draft Bill of Lading","Register your company on the INATRIMS system (Ministry of Trade)","Submit GSP Form A application at your local KADIN or Disperindag office","Include the signed Form A in the customs documentation package"],
            link:"https://inatrims.kemendag.go.id" },
          { id:"eu-food-law", name:"EU General Food Law Compliance", authority:"EU Reg. 178/2002 — BPOM / EU Importer", category:"regulatory", urgency:"mandatory", est_days:"Ongoing compliance", cost:"Variable",
            short_desc:"A system-level requirement ensuring full traceability and food safety management across your entire supply chain — from farm to port.",
            description:"EU Regulation 178/2002 mandates full traceability (one step back, one step forward) and requires that food placed on the EU market is safe. The legal responsibility lies with the EU importer, but exporters must provide HACCP records, traceability logs, and correct labeling.",
            steps:["Implement a documented HACCP system at your facility","Establish and maintain full traceability records from farm origin to export point","Ensure product labeling complies: country of origin, net weight, batch number","Coordinate with your EU importer — they bear the legal burden under EU law"],
            link:"https://food.ec.europa.eu/food-safety/food-law_en" },
          { id:"rasff", name:"Aflatoxin & Pesticide MRL Testing (RASFF)", authority:"ISO/IEC 17025 Accredited Laboratory", category:"quality", urgency:"mandatory", est_days:"5–10 days", cost:"~IDR 1.5–3 million/test",
            short_desc:"Critical lab testing to confirm your vanilla meets EU's strict limits — the RASFF alert system frequently flags Indonesian spices for violations.",
            description:"The EU's Rapid Alert System for Food and Feed (RASFF) flags non-compliant shipments in real time. Indonesian spices regularly appear in RASFF notifications for aflatoxin contamination and pesticide MRL violations. A detained shipment is re-exported or destroyed at the exporter's cost.",
            steps:["Test for Aflatoxin B1 (max 5 µg/kg per EU Reg. EC 1881/2006) and total aflatoxins (max 10 µg/kg)","Test all applicable pesticide residues against EFSA MRL database","Use an ISO/IEC 17025 accredited lab — EU may reject results from non-accredited labs","Attach original CoA to every shipment documentation package"],
            link:null },
          { id:"organic-eu", name:"EU Organic Certification", authority:"EU-Approved Control Body (SKAL, IMO, Ecocert)", category:"quality", urgency:"optional", est_days:"3–6 months (first time)", cost:"~USD 500–2,000/year",
            short_desc:"An optional but highly profitable certification allowing you to label your vanilla as 'EU Organic' — commanding a 3–5× price premium in European markets.",
            description:"EU Organic certification (EU Reg. 2018/848) requires annual farm inspections, a documented Organic System Plan, and full chain-of-custody records. The 3-year conversion period may be waived with documentation of prior organic practices.",
            steps:["Contact an EU-approved control body in Indonesia (SKAL, IMO, or Ecocert)","Submit your farm and processing facility for an initial audit","Complete the 3-year transition period (waived if prior organic practices are documented)","Maintain your Organic System Plan and pass annual renewal audits"],
            link:null }
        ]
      },
      "Japan": {
        flag:"🇯🇵", market_note:"Premium-paying market with the world's strictest Positive List for pesticides. Zero tolerance for violations.",
        certifications:[
          { id:"phyto-jp", name:"Phytosanitary Certificate", authority:"BKIPM – Indonesian Agricultural Quarantine Agency", category:"quarantine", urgency:"mandatory", est_days:"3–7 days", cost:"~IDR 50,000–200,000",
            short_desc:"A plant health certificate required under Japan's Plant Protection Law — certifying that exported vanilla is free from pests and diseases.",
            description:"Japan's Plant Protection Law requires phytosanitary certificates for all plant-origin imports. Japan's MAFF uses this to determine whether a shipment undergoes quarantine inspection upon arrival.",
            steps:["Apply at the nearest BKIPM office designated for your export port","Submit product samples for laboratory and visual pest inspection","Receive the official BKIPM inspection report","Collect the signed certificate and include it in your shipping documents"],
            link:null },
          { id:"food-san-jp", name:"Health Certificate (Food Sanitation Act)", authority:"BPOM / Ministry of Health Indonesia", category:"regulatory", urgency:"mandatory", est_days:"7–14 days", cost:"~IDR 500,000–1 million",
            short_desc:"An official BPOM health certificate that your Japanese importer uses to file the import notification with Japan's Ministry of Health.",
            description:"Japan's Food Sanitation Act requires all imported food to meet Japanese food safety standards. The Indonesian exporter must provide a BPOM health certificate, which the Japanese importer submits to MHLW as part of their import notification.",
            steps:["Apply to your regional BPOM office for a Health Certificate","Attach lab test results for pesticide residues, aflatoxin, and moisture content","Provide to your Japanese importer well ahead of shipment","Japanese importer submits import notification to MHLW"],
            link:null },
          { id:"coo-jp", name:"Certificate of Origin (IJEPA Form)", authority:"KADIN / Dinas Perdagangan", category:"trade", urgency:"mandatory", est_days:"1–3 days", cost:"~IDR 25,000–100,000",
            short_desc:"A trade document activating Indonesia–Japan EPA preferential tariffs — potentially reducing or eliminating import duties on vanilla beans.",
            description:"The Indonesia–Japan Economic Partnership Agreement (IJEPA), in force since 2008, provides preferential tariff rates for eligible Indonesian exports. Without the CO, the importer pays the standard MFN tariff rate.",
            steps:["Verify that your vanilla beans qualify under IJEPA rules of origin for HS 0905.10.00","Apply for IJEPA CO at your local KADIN or Disperindag office","Include the CO in your customs documentation package","Your Japanese importer presents the CO at customs to claim preferential tariff"],
            link:null },
          { id:"positive-list-jp", name:"Japan Positive List Pesticide Testing", authority:"MHLW Japan / ISO/IEC 17025 Accredited Lab", category:"quality", urgency:"mandatory", est_days:"5–10 days", cost:"~IDR 2–5 million",
            short_desc:"Comprehensive pesticide testing against Japan's Positive List — which sets MRLs for 800+ chemicals. One violation means the entire shipment is destroyed.",
            description:"Japan's Positive List System sets MRLs for over 800 pesticides. Any pesticide not listed defaults to 0.01 ppm — essentially zero tolerance. A single violation triggers mandatory shipment destruction and may result in enhanced inspection of all subsequent shipments for up to 1 year.",
            steps:["Request a full pesticide residue screening panel from an ISO/IEC 17025 accredited lab","Cross-reference all detected residues against the MHLW Japan Positive List database","Test for aflatoxin: Japanese limit is 10 µg/kg for total aflatoxins (B1+B2+G1+G2)","Include the full CoA in your shipment documentation"],
            link:null }
        ]
      },
      "South Korea": {
        flag:"🇰🇷", market_note:"Fast-growing import market. IKCEPA (in force 2023) now offers tariff advantages for Indonesian exporters.",
        certifications:[
          { id:"phyto-kr", name:"Phytosanitary Certificate", authority:"BKIPM – Indonesian Agricultural Quarantine Agency", category:"quarantine", urgency:"mandatory", est_days:"3–7 days", cost:"~IDR 50,000–200,000",
            short_desc:"A mandatory plant health document required under South Korea's Plant Quarantine Act, certifying that your vanilla is pest-free and safe to import.",
            description:"South Korea's Plant Quarantine Act requires phytosanitary certificates for all plant-origin imports. Korea's APQA reviews this certificate upon arrival and may conduct random physical inspections.",
            steps:["Submit application to the BKIPM office at your port of export","Arrange physical and lab inspection of your vanilla beans","Receive signed phytosanitary certificate","Include in your shipment documents alongside commercial invoice and packing list"],
            link:null },
          { id:"coo-kr", name:"Certificate of Origin (Form AK — IKCEPA)", authority:"KADIN / Dinas Perdagangan", category:"trade", urgency:"mandatory", est_days:"1–3 days", cost:"~IDR 25,000–100,000",
            short_desc:"A CO that unlocks the Indonesia–Korea CEPA (2023) preferential tariff rate — a significant cost advantage over non-FTA competitors.",
            description:"The IKCEPA entered into force in January 2023. Indonesian vanilla beans may qualify for a preferential import tariff rate substantially lower than the MFN rate. Errors or missing forms mean the importer pays the full MFN rate.",
            steps:["Verify that HS 0905.10.00 qualifies under IKCEPA's tariff schedule","Confirm rules of origin compliance (wholly obtained — applies to agricultural goods)","Apply for CO Form AK at KADIN or Disperindag","Include CO Form AK in your customs documentation for every shipment"],
            link:null },
          { id:"food-kr", name:"MFDS Health Certificate & Lab CoA", authority:"BPOM / ISO/IEC 17025 Accredited Lab", category:"quality", urgency:"mandatory", est_days:"7–14 days", cost:"~IDR 500,000–1 million",
            short_desc:"A BPOM health certificate and lab analysis confirming your vanilla meets Korea's Food Standards Codex (K-CODEX) — required for import clearance.",
            description:"Korea's MFDS requires imported food to comply with the Korean Food Standards Codex (K-CODEX). The exporter must provide a BPOM Health Certificate plus a detailed CoA covering pesticide residues, aflatoxin, heavy metals, and moisture content.",
            steps:["Apply to your regional BPOM office for a Health Certificate","Commission lab testing: pesticide residues per K-CODEX MRLs, aflatoxin B1 and total, heavy metals, moisture","Include both documents in your shipment documentation package","Your Korean importer submits the import declaration to MFDS"],
            link:null },
          { id:"halal-kr", name:"Halal Certification", authority:"MUI / BPJPH-Approved Certification Body", category:"quality", urgency:"optional", est_days:"1–3 months", cost:"~IDR 3–10 million",
            short_desc:"An optional certification that opens Korea's growing Muslim consumer segment and positions your product for re-export to Muslim-majority markets.",
            description:"The Halal food market in Korea is growing, driven by the Muslim expatriate population and Korean consumers' perception of Halal as a quality signal. Halal-certified Indonesian vanilla also has re-export potential through Korean trading channels.",
            steps:["Contact a BPJPH-approved Halal Certification Body (MUI or internationally recognized body)","Submit product formulation, processing documentation, and supplier declarations","Undergo a farm and/or processing facility audit","Receive Halal certificate (valid 2 years) and use the Halal logo on packaging"],
            link:null }
        ]
      },
      "Australia": {
        flag:"🇦🇺", market_note:"Among the world's most stringent biosecurity regimes. IA-CEPA (2020) offers tariff preferences for Indonesian exporters.",
        certifications:[
          { id:"phyto-au", name:"Phytosanitary Certificate", authority:"BKIPM – Indonesian Agricultural Quarantine Agency", category:"quarantine", urgency:"mandatory", est_days:"3–7 days", cost:"~IDR 50,000–200,000",
            short_desc:"A plant health certificate required by Australia's strict biosecurity laws — verify current treatment requirements via the BICON database before shipping.",
            description:"Australia's DAFF administers one of the world's strictest biosecurity regimes. Every plant-origin import must comply with conditions in the BICON database, which specifies whether treatment (heat treatment, fumigation, irradiation) is required. Phytosanitary certificates must reflect any completed pre-export treatments.",
            steps:["Check DAFF BICON database for current import conditions for vanilla beans from Indonesia","Arrange any required pre-export treatment (e.g., heat treatment or methyl bromide fumigation)","Apply at BKIPM — ensure the certificate correctly states the treatment applied","Collect the completed phytosanitary certificate with treatment details included"],
            link:"https://bicon.agriculture.gov.au" },
          { id:"coo-au", name:"Certificate of Origin (IA-CEPA Form)", authority:"KADIN / Dinas Perdagangan", category:"trade", urgency:"mandatory", est_days:"1–3 days", cost:"~IDR 25,000–100,000",
            short_desc:"A CO activating the Indonesia–Australia CEPA preferential tariff — reducing your effective customs duty at Australian border entry.",
            description:"The IA-CEPA entered into force in July 2020. For vanilla beans (HS 0905), Indonesian exporters may claim preferential tariff treatment. Rules of origin require the product is wholly obtained in Indonesia — straightforwardly satisfied by agricultural commodities.",
            steps:["Verify the IA-CEPA tariff schedule for HS 0905 to confirm the preferential rate","Confirm rules of origin eligibility — vanilla grown in Indonesia is wholly obtained","Apply for the IA-CEPA CO at KADIN or local Disperindag office","Include the CO in your Australian customs documentation for each shipment"],
            link:null },
          { id:"fsanz-au", name:"FSANZ Food Standards Compliance", authority:"Food Standards Australia New Zealand", category:"regulatory", urgency:"mandatory", est_days:"Ongoing compliance", cost:"Variable",
            short_desc:"Ensures your vanilla meets the Australia New Zealand Food Standards Code — covering contaminant limits, labeling, and permitted additives.",
            description:"FSANZ administers the Australia New Zealand Food Standards Code. All imported food must comply with contaminant limits (Standard 1.4.1), labeling requirements (country of origin, net weight, importer contact details), and applicable processing standards.",
            steps:["Review FSANZ Standard 1.4.1 (Contaminants and Natural Toxicants) for herbs and spices","Confirm pesticide residue levels comply with FSANZ MRL schedule","Ensure packaging meets Australia Country of Origin Food Labeling requirements","Prepare and attach a CoA from an accredited lab to each shipment"],
            link:"https://www.foodstandards.gov.au" }
        ]
      }
    }
  },
  "patchouli": {
    label: "Patchouli", hs_code: "3301.29.00", emoji: "🌸", coming_soon: true, destinations: {}
  }
};

const CATEGORY_META = {
  regulatory: { bg:"#FFF3E0", text:"#BF360C", border:"#FFCC02", label:"Regulatory",    icon:"⚖️" },
  quarantine: { bg:"#E8F5E9", text:"#1B5E20", border:"#81C784", label:"Quarantine",    icon:"🔬" },
  trade:      { bg:"#E3F2FD", text:"#0D47A1", border:"#64B5F6", label:"Trade",          icon:"📄" },
  quality:    { bg:"#F3E5F5", text:"#4A148C", border:"#BA68C8", label:"Quality / Lab",  icon:"🧪" }
};
const URGENCY_META = {
  mandatory:          { label:"MANDATORY",          dot:"#EF5350", bg:"#FFEBEE", text:"#B71C1C" },
  highly_recommended: { label:"HIGHLY RECOMMENDED", dot:"#FFA726", bg:"#FFF3E0", text:"#E65100" },
  optional:           { label:"OPTIONAL",           dot:"#66BB6A", bg:"#E8F5E9", text:"#1B5E20" }
};

// ─── CERT CARD ───────────────────────────────
function CertCard({ cert, isChecked, onToggle }) {
  const [expanded, setExpanded] = useState(false);
  const cat = CATEGORY_META[cert.category];
  const urg = URGENCY_META[cert.urgency];
  return (
    <div style={{ background: isChecked ? "#111D12" : "#1A2E1C", border:`1px solid ${isChecked?"#2E7D32":"#2A3D2C"}`, borderRadius:12, overflow:"hidden", opacity: isChecked?0.72:1, transition:"all 0.2s ease" }}>
      <div style={{ padding:"14px 16px", display:"flex", gap:12, alignItems:"flex-start", cursor:"pointer" }} onClick={() => setExpanded(e=>!e)}>
        <div onClick={e=>{e.stopPropagation();onToggle();}} style={{ width:22,height:22,borderRadius:6,flexShrink:0,marginTop:2, border:`2px solid ${isChecked?"#558B2F":"#37474F"}`, background:isChecked?"#558B2F":"transparent", display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all 0.2s ease",fontSize:13 }}>
          {isChecked && <span style={{color:"#fff"}}>✓</span>}
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:5}}>
            <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:99,background:cat.bg,color:cat.text,border:`1px solid ${cat.border}`,letterSpacing:"0.06em",textTransform:"uppercase"}}>{cat.icon} {cat.label}</span>
            <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:99,background:urg.bg,color:urg.text,letterSpacing:"0.05em",textTransform:"uppercase",display:"flex",alignItems:"center",gap:4}}>
              <span style={{width:6,height:6,borderRadius:"50%",background:urg.dot,display:"inline-block"}}></span>{urg.label}
            </span>
          </div>
          <div style={{fontWeight:700,fontSize:15,color:isChecked?"#546E7A":"#E8F5E9",marginBottom:4}}>{cert.name}</div>
          <div style={{fontSize:12,color:"#607D8B",lineHeight:1.6,marginBottom:expanded?0:6}}>{cert.short_desc}</div>
          {!expanded && <div style={{display:"flex",gap:16}}><span style={{fontSize:11,color:"#455A64"}}>⏱ {cert.est_days}</span><span style={{fontSize:11,color:"#455A64"}}>💰 {cert.cost}</span></div>}
        </div>
        <div style={{color:"#546E7A",fontSize:12,flexShrink:0,paddingTop:3}}>{expanded?"▲":"▼"}</div>
      </div>
      {expanded && (
        <div style={{padding:"0 16px 18px 50px",borderTop:"1px solid #1E3320"}}>
          <div style={{marginTop:12,marginBottom:10}}>
            <div style={{fontSize:10,color:"#455A64",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:3}}>Issuing Authority</div>
            <div style={{fontSize:13,color:"#80CBC4",fontWeight:500}}>{cert.authority}</div>
          </div>
          <div style={{fontSize:13,color:"#78909C",lineHeight:1.75,marginBottom:14,padding:"12px 14px",background:"#111D12",borderRadius:8,borderLeft:"3px solid #2A3D2C"}}>{cert.description}</div>
          <div style={{display:"flex",gap:24,marginBottom:14,flexWrap:"wrap"}}>
            <div><div style={{fontSize:10,color:"#455A64",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:3}}>Estimated Time</div><div style={{fontSize:13,color:"#FDD835",fontWeight:600}}>⏱ {cert.est_days}</div></div>
            <div><div style={{fontSize:10,color:"#455A64",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:3}}>Estimated Cost</div><div style={{fontSize:13,color:"#AED581",fontWeight:600}}>💰 {cert.cost}</div></div>
          </div>
          <div style={{fontSize:10,color:"#455A64",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:10}}>Step-by-Step Actions</div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {cert.steps.map((step,i) => (
              <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",fontSize:13,color:"#78909C"}}>
                <span style={{width:22,height:22,borderRadius:99,background:"#1E3320",border:"1px solid #2A3D2C",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,flexShrink:0,color:"#7CB342",fontWeight:700}}>{i+1}</span>
                <span style={{paddingTop:2,lineHeight:1.6}}>{step}</span>
              </div>
            ))}
          </div>
          {cert.link && <a href={cert.link} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,marginTop:14,fontSize:12,color:"#7CB342",textDecoration:"none",borderBottom:"1px dashed #2A3D2C"}}>🔗 Official Reference →</a>}
          <div style={{marginTop:14}}>
            <button onClick={onToggle} style={{padding:"8px 18px",background:isChecked?"#1E3320":"linear-gradient(135deg,#558B2F,#33691E)",border:`1px solid ${isChecked?"#33691E":"transparent"}`,borderRadius:8,color:isChecked?"#81C784":"#fff",fontSize:13,fontWeight:600,cursor:"pointer",transition:"all 0.2s ease"}}>
              {isChecked ? "✓ Completed" : "Mark as Completed"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SERVICES CTA ────────────────────────────
function ServicesCTA() {
  return (
    <div style={{ background:"linear-gradient(135deg,#1B3A20 0%,#142818 100%)", border:"1px solid #33691E", borderRadius:14, padding:"26px 28px", position:"relative", overflow:"hidden" }}>
      <div style={{position:"absolute",top:-40,right:-40,width:150,height:150,borderRadius:"50%",border:"1px solid rgba(124,179,66,0.12)",pointerEvents:"none"}} />
      <div style={{position:"absolute",top:-75,right:-75,width:240,height:240,borderRadius:"50%",border:"1px solid rgba(124,179,66,0.06)",pointerEvents:"none"}} />
      <div style={{display:"flex",alignItems:"flex-start",gap:16,position:"relative"}}>
        <div style={{width:48,height:48,borderRadius:13,flexShrink:0,background:"linear-gradient(135deg,#558B2F,#33691E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🤝</div>
        <div style={{flex:1}}>
          <div style={{fontSize:10,color:"#7CB342",textTransform:"uppercase",letterSpacing:"0.14em",fontWeight:700,marginBottom:6}}>Expert Certification Assistance</div>
          <div style={{fontSize:18,fontWeight:700,fontFamily:"'Playfair Display',serif",color:"#E8F5E9",marginBottom:10,lineHeight:1.3}}>Don't Navigate Export Compliance Alone</div>
          <p style={{fontSize:13,color:"#78909C",lineHeight:1.8,marginBottom:18}}>
            Export certification is complex, time-sensitive, and unforgiving of errors. I offer end-to-end assistance —
            from identifying the exact certifications your shipment needs, to coordinating directly with BKIPM, BPOM,
            and KADIN on your behalf, to reviewing your full documentation package before departure.
            <strong style={{color:"#90A4AE"}}> Let me handle the paperwork so you can focus on the trade.</strong>
          </p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:20}}>
            {[
              { icon:"📋", text:"Full certification roadmap for your specific product & destination" },
              { icon:"🏛️", text:"Agency liaison — BKIPM, BPOM, KADIN, Kemendag" },
              { icon:"✅", text:"Pre-shipment document review & compliance check" },
              { icon:"📞", text:"Ongoing support from first inquiry to customs clearance" }
            ].map(f => (
              <div key={f.text} style={{display:"flex",gap:8,alignItems:"flex-start",background:"rgba(0,0,0,0.25)",borderRadius:8,padding:"9px 11px"}}>
                <span style={{fontSize:15,flexShrink:0}}>{f.icon}</span>
                <span style={{fontSize:11,color:"#90A4AE",lineHeight:1.6}}>{f.text}</span>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"}}>
            <a href="mailto:hello@certinex.id?subject=Export Certification Assistance Inquiry"
              style={{display:"inline-flex",alignItems:"center",gap:7,padding:"11px 22px",background:"linear-gradient(135deg,#7CB342,#558B2F)",borderRadius:9,color:"#fff",fontSize:13,fontWeight:700,textDecoration:"none",letterSpacing:"0.02em"}}>
              📩 Request a Free Consultation
            </a>
            <div style={{display:"flex",flexDirection:"column",gap:2}}>
              <span style={{fontSize:11,color:"#546E7A"}}>Response within 24 hours</span>
              <span style={{fontSize:11,color:"#37474F"}}>Free initial assessment · No commitment required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function CertinexApp() {
  const [product, setProduct]         = useState("vanilla-beans");
  const [destination, setDestination] = useState("");
  const [results, setResults]         = useState(null);
  const [checked, setChecked]         = useState({});
  const [view, setView]               = useState("home");

  const products = Object.entries(CERT_DATABASE).map(([k,v]) => ({ value:k, label:v.label, emoji:v.emoji, coming_soon:v.coming_soon }));
  const destinations = product ? Object.keys(CERT_DATABASE[product]?.destinations||{}) : [];
  const selectedProduct = CERT_DATABASE[product];
  const isComingSoon = selectedProduct?.coming_soon;
  const canSearch = isComingSoon ? true : !!destination;

  const handleSearch = () => {
    if (isComingSoon) { setView("coming_soon"); return; }
    const data = CERT_DATABASE[product]?.destinations[destination];
    if (!data) return;
    setResults(data); setChecked({}); setView("results");
  };

  const toggleCheck = id => setChecked(p => ({...p,[id]:!p[id]}));

  const mandatoryCerts = (results?.certifications||[]).filter(c=>c.urgency==="mandatory");
  const mandatoryDone  = mandatoryCerts.filter(c=>checked[c.id]).length;
  const totalMandatory = mandatoryCerts.length;
  const progress       = totalMandatory>0 ? Math.round((mandatoryDone/totalMandatory)*100) : 0;
  const allCerts       = results?.certifications||[];

  return (
    <div style={{minHeight:"100vh",background:"#0F1A12",fontFamily:"'DM Sans','Segoe UI',sans-serif",color:"#F0EDE6"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .fade-in{animation:fadeUp 0.45s ease both;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        select{appearance:none;-webkit-appearance:none;}
        .bar-fill{transition:width 0.7s cubic-bezier(0.4,0,0.2,1);}
        .map-bg{animation:mapBreath 7s ease-in-out infinite;}
        @keyframes mapBreath{0%,100%{opacity:0.08}50%{opacity:0.14}}
      `}</style>

      {/* TOPBAR */}
      <div style={{background:"#1A2E1C",borderBottom:"1px solid #2A3D2C",padding:"0 24px",position:"relative",zIndex:10}}>
        <div style={{maxWidth:960,margin:"0 auto",padding:"14px 0",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:34,height:34,borderRadius:9,background:"linear-gradient(135deg,#558B2F,#33691E)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>🌿</div>
            <div>
              <div style={{fontSize:17,fontWeight:700,fontFamily:"'Playfair Display',serif",letterSpacing:"-0.3px",lineHeight:1.1}}>Certinex</div>
              <div style={{fontSize:10,color:"#7CB342",letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:600}}>Certification Nexus</div>
            </div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {["Products","Markets","Pricing"].map(t => (
              <span key={t} style={{fontSize:12,color:"#546E7A",padding:"5px 12px",borderRadius:99,border:"1px solid #2A3D2C",cursor:"pointer",fontWeight:500}}>{t}</span>
            ))}
            <span style={{fontSize:12,color:"#0F1A12",padding:"5px 14px",borderRadius:99,background:"#7CB342",cursor:"pointer",fontWeight:700}}>Sign Up — Free</span>
          </div>
        </div>
      </div>

      {/* ══ HOME ══ */}
      {view==="home" && (
        <>
          {/* HERO + MAP BG */}
          <div style={{position:"relative",overflow:"hidden",background:"linear-gradient(180deg,#1A2E1C 0%,#0F1A12 100%)",borderBottom:"1px solid #1E3320"}}>
            {/* Indonesia map — atmospheric background */}
            <div className="map-bg" style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none",zIndex:0}}>
              <div style={{width:"100%",maxWidth:1100,padding:"0 24px"}}>
                <IndonesiaMap />
              </div>
            </div>
            {/* Hero content */}
            <div style={{maxWidth:960,margin:"0 auto",padding:"64px 24px 56px",position:"relative",zIndex:1}}>
              <div style={{textAlign:"center"}} className="fade-in">
                <div style={{fontSize:10,color:"#7CB342",letterSpacing:"0.2em",textTransform:"uppercase",marginBottom:14,fontWeight:700}}>
                  MVP · Vanilla Beans Export Edition
                </div>
                <h1 style={{fontSize:"clamp(26px,5vw,48px)",fontFamily:"'Playfair Display',serif",lineHeight:1.16,marginBottom:18,background:"linear-gradient(135deg,#F0EDE6 30%,#A5D6A7 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  The Central Hub of Export<br />Certification for Indonesian Exporters
                </h1>
                <p style={{color:"#607D8B",fontSize:15,maxWidth:520,margin:"0 auto 28px",lineHeight:1.85}}>
                  Indonesian exporters lose millions annually from shipments detained at foreign borders —
                  because of missing or incorrect certifications. Certinex tells you exactly what you need, before you ship.
                </p>
                <div style={{display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"}}>
                  {["🇺🇸 USA","🇪🇺 Europe","🇯🇵 Japan","🇰🇷 Korea","🇦🇺 Australia"].map(m => (
                    <span key={m} style={{fontSize:12,color:"#78909C",padding:"4px 12px",borderRadius:99,border:"1px solid #1E3320",background:"rgba(15,26,18,0.75)"}}>{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{maxWidth:960,margin:"0 auto",padding:"36px 24px 60px"}}>
            {/* SEARCH FORM */}
            <div style={{background:"#1A2E1C",border:"1px solid #2A3D2C",borderRadius:16,padding:"28px",marginBottom:28}} className="fade-in">
              <div style={{marginBottom:20}}>
                <div style={{fontSize:17,fontWeight:700,fontFamily:"'Playfair Display',serif",marginBottom:4}}>Check Your Export Requirements</div>
                <div style={{fontSize:13,color:"#546E7A"}}>Select your product and destination market to generate your personalized certification checklist.</div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:16}}>
                <div>
                  <label style={{fontSize:11,color:"#546E7A",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,display:"block",marginBottom:6}}>Export Product</label>
                  <div style={{position:"relative"}}>
                    <select value={product} onChange={e=>{setProduct(e.target.value);setDestination("");}}
                      style={{width:"100%",padding:"12px 36px 12px 14px",background:"#0F1A12",border:"1px solid #2A3D2C",borderRadius:10,color:"#F0EDE6",fontSize:14,cursor:"pointer"}}>
                      {products.map(p => <option key={p.value} value={p.value}>{p.emoji} {p.label}{p.coming_soon?" (Coming Soon)":""}</option>)}
                    </select>
                    <span style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",color:"#546E7A",pointerEvents:"none"}}>▾</span>
                  </div>
                </div>
                <div>
                  <label style={{fontSize:11,color:"#546E7A",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,display:"block",marginBottom:6}}>Destination Country</label>
                  <div style={{position:"relative"}}>
                    <select value={destination} onChange={e=>setDestination(e.target.value)} disabled={isComingSoon}
                      style={{width:"100%",padding:"12px 36px 12px 14px",background:"#0F1A12",border:"1px solid #2A3D2C",borderRadius:10,color:destination?"#F0EDE6":"#455A64",fontSize:14,cursor:isComingSoon?"not-allowed":"pointer",opacity:isComingSoon?0.45:1}}>
                      <option value="">{isComingSoon?"Available soon":"Select destination..."}</option>
                      {destinations.map(d => <option key={d} value={d}>{CERT_DATABASE[product]?.destinations[d]?.flag} {d}</option>)}
                    </select>
                    <span style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",color:"#546E7A",pointerEvents:"none"}}>▾</span>
                  </div>
                </div>
              </div>
              <button onClick={handleSearch} disabled={!canSearch}
                style={{width:"100%",padding:"13px",background:!canSearch?"#1E3320":"linear-gradient(135deg,#558B2F,#33691E)",border:"none",borderRadius:10,color:!canSearch?"#37474F":"#F0EDE6",fontSize:15,fontWeight:700,cursor:!canSearch?"not-allowed":"pointer",letterSpacing:"0.02em",transition:"all 0.2s ease"}}>
                Generate My Certification Checklist →
              </button>
            </div>

            {/* VALUE PROPS */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:32}}>
              {[
                {icon:"✅",title:"Shipment-Ready Checklists",desc:"Every mandatory and recommended certification mapped per product and destination country"},
                {icon:"📋",title:"Step-by-Step Actions",desc:"Each cert comes with clear actions, time estimates, costs, and official links"},
                {icon:"🏛️",title:"Indonesian Regulatory Focus",desc:"Built around BKIPM, BPOM, KADIN, and Kemendag — the agencies you'll actually work with"}
              ].map(v => (
                <div key={v.title} style={{background:"#141F15",border:"1px solid #1E3320",borderRadius:12,padding:"16px"}}>
                  <div style={{fontSize:20,marginBottom:8}}>{v.icon}</div>
                  <div style={{fontSize:13,fontWeight:700,color:"#E8F5E9",marginBottom:4}}>{v.title}</div>
                  <div style={{fontSize:12,color:"#455A64",lineHeight:1.6}}>{v.desc}</div>
                </div>
              ))}
            </div>

            {/* SERVICES CTA */}
            <ServicesCTA />
          </div>
        </>
      )}

      {/* ══ COMING SOON ══ */}
      {view==="coming_soon" && (
        <div style={{maxWidth:960,margin:"0 auto",padding:"48px 24px 60px"}} className="fade-in">
          <button onClick={()=>{setView("home");setProduct("vanilla-beans");setDestination("");}}
            style={{background:"transparent",border:"1px solid #2A3D2C",borderRadius:8,color:"#78909C",fontSize:13,padding:"7px 14px",cursor:"pointer",fontWeight:600,marginBottom:36}}>
            ← Back
          </button>
          <div style={{textAlign:"center",maxWidth:500,margin:"0 auto 36px"}}>
            <div style={{fontSize:52,marginBottom:16}}>🌸</div>
            <div style={{fontSize:22,fontWeight:700,fontFamily:"'Playfair Display',serif",marginBottom:12}}>Patchouli — Coming Soon</div>
            <p style={{fontSize:14,color:"#607D8B",lineHeight:1.8}}>
              We're building the full certification checklist for Patchouli (HS 3301.29.00) across all major export
              markets — including the EU cosmetics dossier (CPNP), IFRA compliance, and phytosanitary requirements.
              In the meantime, our expert team can provide a custom consultation for your specific shipment.
            </p>
          </div>
          <ServicesCTA />
        </div>
      )}

      {/* ══ RESULTS ══ */}
      {view==="results" && results && (
        <div style={{maxWidth:960,margin:"0 auto",padding:"36px 24px 60px"}} className="fade-in">
          {/* Header row */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:10}}>
            <button onClick={()=>{setView("home");setResults(null);}}
              style={{background:"transparent",border:"1px solid #2A3D2C",borderRadius:8,color:"#78909C",fontSize:13,padding:"7px 14px",cursor:"pointer",fontWeight:600}}>
              ← Back
            </button>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:28}}>{results.flag}</span>
              <div>
                <div style={{fontSize:17,fontWeight:700,fontFamily:"'Playfair Display',serif"}}>{selectedProduct?.label} → {destination}</div>
                <div style={{fontSize:11,color:"#455A64"}}>HS Code {selectedProduct?.hs_code} · {allCerts.length} certifications found</div>
              </div>
            </div>
          </div>

          {/* Market context */}
          <div style={{background:"#141F15",border:"1px solid #1E3320",borderRadius:10,padding:"12px 16px",marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"}}>
            <span style={{fontSize:16}}>💡</span>
            <div style={{fontSize:13,color:"#607D8B",lineHeight:1.6}}><strong style={{color:"#78909C"}}>Market Context:</strong> {results.market_note}</div>
          </div>

          {/* Stats */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:20}}>
            {[
              {label:"Total Certifications",val:allCerts.length,color:"#AED581"},
              {label:"Mandatory Completed",val:`${mandatoryDone}/${totalMandatory}`,color:mandatoryDone===totalMandatory?"#81C784":"#EF9A9A"},
              {label:"Mandatory Progress",val:`${progress}%`,color:progress===100?"#81C784":"#FFD54F"}
            ].map(s=>(
              <div key={s.label} style={{background:"#1A2E1C",border:"1px solid #2A3D2C",borderRadius:12,padding:"14px 18px"}}>
                <div style={{fontSize:26,fontWeight:700,fontFamily:"'Playfair Display',serif",color:s.color}}>{s.val}</div>
                <div style={{fontSize:11,color:"#546E7A",marginTop:2}}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{marginBottom:28}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:11,color:"#546E7A",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:700}}>Mandatory Certification Progress</span>
              {progress===100 && <span style={{fontSize:11,color:"#81C784",fontWeight:700}}>✓ Ready to Export!</span>}
            </div>
            <div style={{height:7,background:"#1A2E1C",borderRadius:99,overflow:"hidden",border:"1px solid #2A3D2C"}}>
              <div className="bar-fill" style={{height:"100%",width:`${progress}%`,borderRadius:99,background:progress===100?"linear-gradient(90deg,#558B2F,#8BC34A)":"linear-gradient(90deg,#F57F17,#FDD835)"}} />
            </div>
          </div>

          {/* Cert cards */}
          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:24}}>
            {allCerts.map((cert,i)=>(
              <div key={cert.id} style={{animation:`fadeUp 0.3s ease ${i*0.06}s both`}}>
                <CertCard cert={cert} isChecked={!!checked[cert.id]} onToggle={()=>toggleCheck(cert.id)} />
              </div>
            ))}
          </div>

          {/* Completion banner */}
          {progress===100 && (
            <div style={{marginBottom:24,background:"linear-gradient(135deg,#1B5E20,#2E7D32)",border:"1px solid #388E3C",borderRadius:12,padding:"20px 24px",textAlign:"center"}} className="fade-in">
              <div style={{fontSize:28,marginBottom:8}}>🎉</div>
              <div style={{fontSize:16,fontWeight:700,fontFamily:"'Playfair Display',serif",marginBottom:4}}>All Mandatory Certifications Completed</div>
              <div style={{fontSize:13,color:"#A5D6A7"}}>Your {selectedProduct?.label.toLowerCase()} are documentation-ready for export to {destination}.</div>
            </div>
          )}

          {/* Services CTA */}
          <ServicesCTA />

          {/* Disclaimer */}
          <div style={{marginTop:20,padding:"12px 16px",background:"#0F1A12",border:"1px solid #1E3320",borderRadius:10,fontSize:11,color:"#37474F",lineHeight:1.7}}>
            ⚠️ <strong style={{color:"#455A64"}}>Disclaimer:</strong> This information serves as a general reference guide based on regulations current at time of publication. Requirements may change without notice. Always verify with official Indonesian agencies (BKIPM, BPOM, Kemendag, KADIN) and the destination country's import authority before shipping. Certinex does not accept liability for losses arising from reliance on this information.
          </div>
        </div>
      )}
    </div>
  );
}
