/**
 * Karthikeya Packaging Technologies (KPT) - Official Corporate Application Logic
 * Pure White & Blue Corporate Palette
 * Data directly extracted and synchronized with the official KPT Company Profile & Catalog (19 Pages).
 */

// 1. OFFICIAL CATALOG PRODUCTS & SYSTEMS (FROM KPT CATALOG)
const productsData = [
  {
    id: "reverse-osmosis-ro-plants",
    name: "Reverse Osmosis (RO) Plants",
    category: "water-treatment-plants",
    capacity: "250 LPH to 1000 m³/hr",
    recovery: "50% to 75% (Depending on Feed Water Quality)",
    operatingPressure: "8 to 25 kg/cm²",
    membraneType: "High Rejection RO Membranes",
    material: "SS 304 / SS 316 / FRP (As per requirement)",
    controlPanel: "Fully Automatic with PLC / Microcontroller",
    power: "415V / 3 Phase / 50 Hz",
    optionalFeatures: "Online TDS Monitoring, Data Logger, SCADA",
    applications: "Industries & Manufacturing, Food & Beverage Industry, Pharmaceutical Industry, Power Plants & Boilers, Commercial Establishments",
    overview: "Our RO Plants are engineered using advanced technology and premium components to deliver safe, pure and contaminant-free water for various industrial and commercial applications.",
    features: [
      "High Quality RO Membranes with high salt rejection",
      "High Recovery & Low Energy Consumption",
      "SS 304 / SS 316 / FRP Skid Construction",
      "Automatic Operation with PLC / Microcontroller",
      "Low Energy Consumption & High Durability",
      "Easy Operation & Low Maintenance",
      "Compact & Modular Design for easy installation"
    ],
    benefits: [
      "Provides high purity water meeting industrial & drinking standards",
      "Reduces dissolved salts, TDS, hardness and harmful contaminants",
      "Improves product quality and downstream equipment life",
      "Cost-effective and energy-efficient operation",
      "Environment friendly and sustainable water treatment"
    ],
    processDiagram: "images/diagram_ro_plant.png",
    processSteps: [
      "Raw Water Tank", "Raw Water Pump", "Multigrade Filter (MGF)", "Activated Carbon Filter (ACF)", 
      "Micron Filter", "High Pressure Pump", "RO System", "Treated Water Tank"
    ],
    image: "images/product_ro_plant_main.png",
    thumbnail: "images/thumb_ro_plant.png",
    badge: "Core Solution"
  },
  {
    id: "ultrafiltration-uf-systems",
    name: "Ultrafiltration (UF) Systems",
    category: "water-treatment-plants",
    capacity: "1 m³/hr to 500 m³/hr (Customizable)",
    recovery: "Up to 95% Water Recovery",
    operatingPressure: "1.0 to 3.0 kg/cm²",
    poreSize: "0.01 to 0.1 Micron",
    turbidityTolerance: "Upto 300 NTU",
    membraneType: "PVDF / PES / Hollow Fiber",
    material: "SS 304 / SS 316 / FRP (As per requirement)",
    controlPanel: "PLC Based Fully Automatic / Semi Automatic",
    power: "415V / 3 Phase / 50 Hz",
    backwash: "Automatic (Time / DP Based) - 30 to 60 Seconds",
    filtrateQuality: "SDI < 3, Turbidity < 0.1 NTU",
    applications: "Pre-treatment for RO Systems, Municipal Water Treatment, Industrial Wastewater Reuse, Food & Beverage Industry, Pharmaceutical Industry, Cooling Tower Make-up Water",
    overview: "Our UF Systems provide advanced filtration technology to remove suspended solids, bacteria, viruses, colloids and other micro-organisms, ensuring high quality and safe water for industrial and commercial applications.",
    features: [
      "Hollow Fiber / PVDF / PES Membranes",
      "High Turbidity Handling Capacity (Up to 300 NTU)",
      "Consistent & Reliable Performance with SDI < 3",
      "Low Chemical Usage and Automated CIP",
      "Fully Automatic Operation with PLC Control",
      "Compact, Modular & Scalable Design",
      "Low Energy Consumption & Long Membrane Life"
    ],
    benefits: [
      "Superior removal of suspended solids, bacteria and pathogens",
      "Protects expensive RO membranes and downstream processes",
      "Reduces chemical consumption significantly",
      "Consistent water quality regardless of feed water turbidity fluctuations",
      "Compact footprint with high reliability"
    ],
    processDiagram: "images/diagram_uf_system.png",
    processSteps: [
      "Raw Water Tank", "Raw Water Pump", "Pre Filtration (MMF / ACF)", "UF Feed Pump", 
      "UF System", "Treated Water Tank", "Flow / Quality Monitoring"
    ],
    image: "images/product_uf_system_main.png",
    thumbnail: "images/thumb_uf_system.png",
    badge: "Advanced Membrane"
  },
  {
    id: "demineralization-dm-plants",
    name: "Demineralization (DM) Plants",
    category: "ion-exchange-plant",
    capacity: "500 LPH to 200 m³/hr",
    feedSource: "RO / UF / Softened Water",
    outletQuality: "Conductivity < 1 to 5 µS/cm (MB: < 0.1 µS/cm)",
    resinType: "High Quality Cation, Anion & Mixed Bed Resins",
    regeneration: "Automatic / Semi-Automatic",
    regenerants: "HCl (SAC Column), NaOH (SBA Column)",
    material: "MS / FRP / SS 304 / SS 316 (MSRL Rubber Lined)",
    controlPanel: "PLC Based Fully Automatic Operation",
    power: "415V / 3 Phase / 50 Hz",
    applications: "Boiler Feed Water, Pharmaceutical Industry, Power Plants, Electronics Industry, Textile Industry, Laboratories & Research, Chemical Process Industries",
    overview: "Our DM Plants ensure the production of demineralized / deionized water with low electrical conductivity for critical industrial and process applications.",
    features: [
      "Strong Acid Cation (SAC) Columns",
      "Strong Base Anion (SBA) Columns",
      "Mixed Bed (MB) Polisher for ultra-high purity (<0.1 µS/cm)",
      "High Quality Ion Exchange Resins with high exchange kinetics",
      "Automatic Regeneration System (HCl & NaOH)",
      "Low Chemical & Water Consumption",
      "Robust & Corrosion Resistant Rubber Lined (MSRL) Design",
      "PLC Based Fully Automatic Operation"
    ],
    benefits: [
      "Produces ultra-high purity demineralized water consistently",
      "Ensures consistent water quality for critical process loops",
      "Automatic regeneration ensures reliable round-the-clock operation",
      "Low operational cost and optimized chemical consumption",
      "Long resin life with efficient regeneration cycles"
    ],
    processDiagram: "images/diagram_dm_plant.png",
    processSteps: [
      "Treated Water (RO/UF Outlet)", "Feed Pump", "SAC Column", "SBA Column", 
      "Mixed Bed (MB) Polisher", "Final Filter", "Conductivity Meter", "DM Water (Deionized Water)"
    ],
    image: "images/product_dm_plant_main.png",
    thumbnail: "images/thumb_dm_plant.png",
    badge: "High Purity"
  },
  {
    id: "water-softeners",
    name: "Industrial & Commercial Water Softeners",
    category: "water-treatment-plants",
    capacity: "500 LPH to 100 m³/hr",
    resinType: "Strong Acid Cation (SAC) Softening Resin",
    operatingPressure: "2 to 6 kg/cm²",
    maxInletHardness: "Upto 1000 ppm as CaCO3",
    outletHardness: "Less than 10 ppm as CaCO3 (Zero Hardness)",
    regenerationType: "Downflow / Upflow",
    regeneration: "Automatic / Semi-Automatic",
    regenerants: "Salt (NaCl Brine)",
    material: "FRP / MSRL / SS 304 / SS 316 (As per requirement)",
    controlPanel: "PLC Based Fully Automatic / Multiport Stager",
    power: "230V AC / 1 Phase / 50 Hz",
    applications: "Boiler Feed Water, Cooling Tower Make-up Water, RO Plant Pre-treatment, Textile Industry, Food & Beverage Industry, Hospitals & Hotels, Commercial Buildings, Pharmaceutical Industry",
    overview: "Our Water Softeners are designed to remove hardness causing calcium and magnesium ions, preventing scale formation and improving the efficiency and life of expensive equipment.",
    features: [
      "High Quality Cation Resin with high exchange capacity",
      "Automatic Operation with Time / Flow-Based Stager",
      "Efficient Salt Regeneration with brine saturation tank",
      "Low Water & Salt Consumption during backwash",
      "User Friendly Operation & Robust Compact Design",
      "Long Service Life with composite FRP/MSRL vessels",
      "Suitable for All Types of Hard Borewell Water"
    ],
    benefits: [
      "Removes hardness causing calcium & magnesium completely (<10 ppm)",
      "Prevents scale formation in boilers, heat exchangers and pipelines",
      "Enhances thermal efficiency of downstream cooling & heating systems",
      "Reduces maintenance and descaling operational downtime",
      "Increases lifecycle of plumbing fixtures and boiler tubes"
    ],
    processDiagram: "images/diagram_water_softener.png",
    processSteps: [
      "Raw Water Tank", "Raw Water Pump", "Multigrade Filter (MGF)", "Activated Carbon Filter (ACF)", 
      "Water Softener", "Micron Filter", "Softened Water Tank (Treated Water)"
    ],
    image: "images/product_water_softener_main.png",
    thumbnail: "images/thumb_water_softener.png",
    badge: "Scale Prevention"
  },
  {
    id: "pressure-sand-filters",
    name: "Pressure Sand Filters (PSF)",
    category: "water-treatment-plants",
    capacity: "5 m³/hr to 200 m³/hr",
    filterMedia: "Quartz / Silica Sand (0.4 - 0.8 mm) & Silex Gravel",
    operatingPressure: "2.0 to 6.0 kg/cm²",
    designPressure: "6.0 to 10.0 kg/cm²",
    backwashFlowRate: "40 to 60 m³/hr/m²",
    backwashDuration: "5 to 10 minutes",
    material: "MSRL / FRP / SS 304 / SS 316 (As per requirement)",
    controlPanel: "Semi Automatic / Fully Automatic (PLC Based)",
    power: "415V / 3 Phase / 50 Hz",
    applications: "Municipal Water Treatment, RO Plant Pre-treatment, Industrial Process Water, Cooling Tower Make-up Water, Boiler Feed Water Treatment, Irrigation Systems, Swimming Pool Filtration, Food & Beverage Industry",
    overview: "Our Pressure Sand Filters are designed to remove suspended solids, turbidity, dirt and impurities from water, ensuring high quality water for various industrial and pre-filtration applications.",
    features: [
      "High Filtration Efficiency for suspended solids removal",
      "Robust & Corrosion Resistant Construction (FRP/MSRL/SS)",
      "Uniform Particle Size Graded Quartz Sand Media",
      "High Dirt Holding Capacity & Low Pressure Drop",
      "Easy Backwashing with Multiport or Header Lateral System",
      "Long Service Life & Suitable for Continuous Operation",
      "PLC Based Fully Automatic Operation (Optional)"
    ],
    benefits: [
      "Effective removal of suspended solids and turbidity down to <5 NTU",
      "Protects downstream RO membranes and softening resin beds",
      "Reduces load on downstream cartridge filters",
      "Low pressure drop and high filtration velocity",
      "Cost-effective and reliable pre-filtration solution"
    ],
    processDiagram: "images/diagram_sand_filter.png",
    processSteps: [
      "Raw Water Tank", "Raw Water Pump", "Pressure Sand Filter (PSF)", "Micron Filter", "Treated Water Tank"
    ],
    image: "images/product_sand_filter_main.png",
    thumbnail: "images/thumb_sand_filter.png",
    badge: "Filtration Essential"
  },
  {
    id: "activated-carbon-filters",
    name: "Activated Carbon Filters (ACF)",
    category: "water-treatment-plants",
    capacity: "5 m³/hr to 200 m³/hr",
    media: "Activated Carbon (Coal Based / Coconut Shell Based, 900-1100 IV)",
    operatingPressure: "2.0 to 6.0 kg/cm²",
    designPressure: "6.0 to 10.0 kg/cm²",
    backwashFlowRate: "40 to 60 m³/hr/m²",
    backwashDuration: "10 to 15 minutes",
    bedDepth: "1000 mm to 1500 mm",
    material: "MSRL / FRP / SS 304 / SS 316 (As per requirement)",
    controlPanel: "Semi Automatic / Fully Automatic (PLC Based)",
    power: "415V / 3 Phase / 50 Hz",
    applications: "Municipal Water Treatment, RO Plant Pre-treatment, Cooling Tower Make-up Water, Food & Beverage Industry, Pharmaceutical Industry, Boiler Feed Water Treatment, Commercial Establishments, Swimming Pool Water",
    overview: "Our Activated Carbon Filters are designed to remove chlorine, organic compounds, odour, colour and improve the taste of water for various applications.",
    features: [
      "High Quality Virgin Activated Carbon Media (900-1100 IV)",
      "Effective Removal of Residual Free Chlorine & Organics",
      "Reduces Colour, Odour & Unpleasant Taste",
      "Protects RO Polyamide Membranes from Chlorine Oxidation",
      "Suitable for Continuous Operation with Low Pressure Drop",
      "Easy Backwashing & Long Media Lifespan",
      "Robust & Corrosion Resistant Construction"
    ],
    benefits: [
      "Removes residual chlorine and harmful volatile organic chemicals",
      "Improves taste, odour and clarity of drinking water",
      "Extends lifespan of downstream RO membranes",
      "Cost-effective with minimum maintenance requirements"
    ],
    processDiagram: "images/diagram_carbon_filter.png",
    processSteps: [
      "Raw Water Tank", "Raw Water Pump", "Pressure Sand Filter (PSF)", "Activated Carbon Filter (ACF)", 
      "Micron Filter", "Treated Water Tank"
    ],
    image: "images/product_carbon_filter_main.png",
    thumbnail: "images/thumb_carbon_filter.png",
    badge: "De-chlorination"
  },
  {
    id: "iron-removal-plants",
    name: "Iron Removal Plants (IRP)",
    category: "water-treatment-plants",
    capacity: "2 m³/hr to 100 m³/hr",
    media: "Birm / Greensand Plus / Manganese Greensand",
    operatingPressure: "2.0 to 6.0 kg/cm²",
    designPressure: "6.0 to 10.0 kg/cm²",
    backwashFlowRate: "40 to 60 m³/hr/m²",
    backwashDuration: "8 to 12 minutes",
    ironRemovalEfficiency: "Up to 95% (depending on water quality)",
    material: "MSRL / FRP / SS 304 / SS 316 (As per requirement)",
    controlPanel: "Semi Automatic / Fully Automatic (PLC Based)",
    power: "415V / 3 Phase / 50 Hz",
    applications: "Borewell Water Treatment, RO Plant Pre-treatment, Municipal Water Treatment, Cooling Tower Make-up Water, Boiler Feed Water Treatment, Industrial Process Water, Hotels & Resorts, Hospitals & Institutions",
    overview: "Our Iron Removal Plants are designed to effectively remove dissolved and suspended iron, manganese and hydrogen sulphide from water, ensuring clean, clear and safe water for all applications.",
    features: [
      "Efficient Removal of Iron, Manganese & H2S gas",
      "High Quality Catalytic Filter Media (Birm / Greensand Plus)",
      "Air Scour / Aeration Backwash System",
      "Automatic / Manual Operation Modes",
      "Low Pressure Drop & Robust Construction",
      "Prevents Stains, Discoloration and Pipe Scaling",
      "Eco-friendly & Chemical-Free Catalytic Oxidation"
    ],
    benefits: [
      "Removes iron, manganese and hydrogen sulphide effectively (>95%)",
      "Prevents rust stains, pipe scaling and clogging in equipment",
      "Improves taste, clarity and chemical quality of raw water",
      "Protects downstream RO membranes and filtration cartridges",
      "Low operating cost & chemical-free catalytic oxidation process"
    ],
    processDiagram: "images/diagram_iron_removal.png",
    processSteps: [
      "Raw Water Tank", "Raw Water Pump", "Aeration System", "Iron Removal Filter (IRP)", 
      "Micron Filter", "Treated Water Tank"
    ],
    image: "images/product_iron_removal_main.png",
    thumbnail: "images/thumb_iron_removal.png",
    badge: "Iron & Manganese"
  },
  {
    id: "mineral-water-plants",
    name: "Complete Mineral Water Plants & Turnkey Bottling Lines",
    category: "water-treatment-plants",
    capacity: "500 LPH to 20,000+ LPH (50 BPM to 200 BPM Bottling)",
    purification: "Multi-stage: Sand + Carbon + Micron + RO + UV + Ozone",
    material: "Food-Grade SS 304 / SS 316 Contact Surfaces",
    automation: "Monoblock 3-in-1 Rinsing, Filling, Capping",
    controlPanel: "PLC / Microcontroller with HMI Touchscreen",
    power: "415V / 3 Phase / 50 Hz",
    applications: "Packaged Drinking Water Brands, 250ml/500ml/1L/2L Pet Bottle Lines, 20L Jar Filling Units",
    overview: "Complete turnkey solution for packaged drinking water and mineral water production meeting Bureau of Indian Standards (BIS IS:14543) and FSSAI hygiene standards.",
    features: [
      "RO + UV + Ozone Sterilization Technology",
      "SS / RO / UV / Ozone System Integrations",
      "Automatic 3-in-1 Bottle Rinsing-Filling-Capping Monoblock",
      "Hygienic & Safe Food-Grade Construction",
      "In-House Chemical & Microbiological Lab Setup Support",
      "Automated Shrink Labeling & Batch Coding"
    ],
    benefits: [
      "100% compliant with Bureau of Indian Standards (BIS IS:14543)",
      "High speed bottling throughput (50 to 200 Bottles Per Minute)",
      "Zero human contact automated hygienic filling",
      "Turnkey civil layout, lab setup, and licensing guidance included"
    ],
    image: "images/hero_water_plant.png",
    thumbnail: "images/thumb_mineral_water.png",
    badge: "Turnkey Bottling"
  }
];

// Helper: Escape HTML to prevent XSS when rendering user or DB strings
function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let remoteCustomProducts = null;

function normalizeProductRow(row) {
  const specs = (row && typeof row.specs === "object" && row.specs !== null) ? row.specs : {};
  return {
    id: String(row.id),
    name: row.name || "Custom Water Treatment System",
    category: row.category || "water-treatment-plants",
    capacity: specs.capacity || row.capacity || "Custom Capacity",
    badge: specs.badge || row.badge || "Catalog Item",
    overview: row.notes || specs.overview || row.overview || "",
    image: row.image_url || row.image || "images/hero_water_plant.png",
    operatingPressure: specs.operatingPressure || row.operating_pressure || "",
    recovery: specs.recovery || row.recovery || "",
    material: specs.material || row.material || "",
    controlPanel: specs.controlPanel || row.control_panel || "",
    power: specs.power || row.power || "",
    applications: specs.applications || row.applications || "",
    features: Array.isArray(specs.features) ? specs.features : (Array.isArray(row.features) ? row.features : []),
    benefits: Array.isArray(specs.benefits) ? specs.benefits : (Array.isArray(row.benefits) ? row.benefits : []),
    processDiagram: specs.processDiagram || row.process_diagram || "",
    isCustom: true
  };
}

// Helper: Get all products (Supabase custom_products / localStorage fallback + base catalog)
function getAllProducts() {
  const localCustom = JSON.parse(localStorage.getItem("kpt_custom_products") || "[]");
  const custom = Array.isArray(remoteCustomProducts) ? remoteCustomProducts : localCustom;
  return [...custom, ...productsData];
}

async function syncProductsFromSupabase() {
  if (!window.supabaseClient) return;
  try {
    const { data, error } = await window.supabaseClient
      .from("custom_products")
      .select("id, user_id, name, category, specs, notes, image_url, created_at")
      .order("created_at", { ascending: false });
    if (error || !Array.isArray(data)) return;
    remoteCustomProducts = data.map(normalizeProductRow);
    window.dispatchEvent(new CustomEvent("kpt-products-updated", { detail: remoteCustomProducts }));
    if (document.getElementById("products-page-container")) {
      const activePill = document.querySelector(".filter-pill.active");
      const urlParams = new URLSearchParams(window.location.search);
      const filterType = activePill ? activePill.getAttribute("data-filter") : (urlParams.get("filter") || "all");
      renderProductsPage(filterType);
    }
    if (document.getElementById("home-featured-products")) {
      renderHomeFeaturedProducts();
    }
  } catch (_err) {
    // Graceful fallback to local catalog if RLS blocks anon reads or offline
  }
}

// 2. 24 MAJOR CUSTOMERS (FROM PAGE 13 OF OFFICIAL KPT CATALOG)
const majorCustomersData = [
  { id: 1, name: "Avanthi Frozen Foods Pvt. Ltd.", sector: "Seafood & Aquaculture" },
  { id: 2, name: "Devi Sea Foods Ltd.", sector: "Seafood Processing & Export" },
  { id: 3, name: "Nekkanti Sea Foods Ltd.", sector: "Seafood & Cold Chain" },
  { id: 4, name: "Sai Marine Exports Pvt. Ltd.", sector: "Marine Food Processing" },
  { id: 5, name: "Penver Products Ltd.", sector: "Food & Seafood Export" },
  { id: 6, name: "NK Marine Exports LLP", sector: "Marine Processing" },
  { id: 7, name: "Gayatri Marine Exports Pvt. Ltd.", sector: "Marine & Aqua Processing" },
  { id: 8, name: "Sandhya Aqua Exports Pvt. Ltd.", sector: "Aquaculture & Seafood" },
  { id: 9, name: "Nekkanti Mega Food Park Pvt. Ltd.", sector: "Mega Food Park & Processing" },
  { id: 10, name: "Neeli Aqua Exports Pvt. Ltd.", sector: "Seafood Processing" },
  { id: 11, name: "Sathish Marine Exports Pvt. Ltd.", sector: "Aqua & Marine Products" },
  { id: 12, name: "Cristal Sea Foods Ltd.", sector: "Marine Exports" },
  { id: 13, name: "Rajyalakshmi Marine Exports Pvt. Ltd.", sector: "Seafood Processing" },
  { id: 14, name: "Siva Sai Charan Marine Exports Pvt. Ltd.", sector: "Marine Products" },
  { id: 15, name: "Highland Agro Ltd.", sector: "Agro & Food Processing" },
  { id: 16, name: "Paramesu Biotech Ltd.", sector: "Biotechnology & Starch" },
  { id: 17, name: "Navabharat Agro", sector: "Agro Industries" },
  { id: 18, name: "Ritwik Projects Limited", sector: "Infrastructure & Heavy Engineering" },
  { id: 19, name: "Virbac Animal Feed Limited", sector: "Animal Health & Feed Processing" },
  { id: 20, name: "Udayum Hotels (All Branches)", sector: "Hotels & Hospitality" },
  { id: 21, name: "Synthite Industries Pvt. Ltd.", sector: "Bio-Ingredients & Spices" },
  { id: 22, name: "Vidya Herbs Pvt. Ltd.", sector: "Herbal Extracts & Pharmaceuticals" },
  { id: 23, name: "NK Agro Exports Pvt. Ltd.", sector: "Agro Export Products" },
  { id: 24, name: "Malabar Gold & Diamonds", sector: "Commercial & Retail Infrastructure" }
];

// 3. 18 INDUSTRIES WE SERVED (FROM PAGE 16 OF OFFICIAL KPT CATALOG)
const industriesData = [
  { name: "Seafood & Marine Processing", desc: "Pure water for processing, cleaning and chilling applications." },
  { name: "Food & Beverage Industries", desc: "Safe and hygienic water for production and processing." },
  { name: "Pharmaceutical Industries", desc: "High purity water for critical manufacturing processes." },
  { name: "Chemical Industries", desc: "Process water and effluent treatment for safe operations." },
  { name: "Power Plants", desc: "Boiler feed water and cooling water treatment solutions." },
  { name: "Textile Industries", desc: "Softened and purified water for fabric processing." },
  { name: "Hospitals & Healthcare", desc: "Dialysis, laboratories and general water purification needs." },
  { name: "Educational Institutions", desc: "Safe drinking water and hygienic water supply systems." },
  { name: "Commercial Buildings", desc: "Reliable water supply and wastewater management." },
  { name: "Hotels & Hospitality", desc: "Water treatment for guest comfort and operational needs." },
  { name: "Agro & Food Processing", desc: "Water solutions for processing, irrigation and effluent treatment." },
  { name: "Biotechnology Industries", desc: "Specialized water for biotech and research applications." },
  { name: "Municipal & Public Utilities", desc: "Drinking water treatment and wastewater management." },
  { name: "Steel & Metal Industries", desc: "Water for cooling, cleaning and process applications." },
  { name: "Automotive Industries", desc: "Process water for cleaning, painting and assembly operations." },
  { name: "Electronics & Semiconductor", desc: "Ultra-pure water for precision cleaning and manufacturing." },
  { name: "Paper & Pulp Industries", desc: "Water for pulp washing, bleaching and process applications." },
  { name: "Mining & Minerals Industries", desc: "Water for dust suppression, mineral processing and effluent treatment." }
];

// 4. CHEMICALS & CONSUMABLES (FROM PAGE 15 OF OFFICIAL KPT CATALOG)
const chemicalsConsumablesData = {
  chemicals: [
    { name: "Antiscalants", desc: "Prevent scaling and improve membrane system efficiency" },
    { name: "Coagulants & Flocculants", desc: "Effective clarification and suspended solid removal" },
    { name: "pH Adjusters", desc: "For pH control and process stability" },
    { name: "Biocides", desc: "Control microbial growth and protect systems" },
    { name: "Cleaning Chemicals", desc: "For RO membranes, UF, and CIP system cleaning" },
    { name: "Resins", desc: "Cation, Anion & Mixed Bed Resins for DM Plants" }
  ],
  consumables: [
    { name: "Micron Filter Cartridges", desc: "For fine filtration and particulate removal" },
    { name: "RO Membranes", desc: "High rejection and long life membranes (4040/8040)" },
    { name: "UF Modules", desc: "Reliable hollow-fiber modules for superior filtration" },
    { name: "Dosing Pumps & Spares", desc: "Accurate chemical dosing and dependable operation" },
    { name: "Quartz Sand & Filter Media", desc: "For multi grade filter and filtration systems" },
    { name: "Spares & Gaskets", desc: "Gaskets, seals, o-rings and essential consumables" }
  ]
};

// 5. HARDWARE, PIPES & VALVES (FROM PAGE 19 - AUTHORISED DISTRIBUTOR ASTRAL PIPES)
const hardwarePipesData = {
  distributor: "Authorised Distributor: ASTRAL PIPES",
  pipes: [
    { name: "UPVC Pipes & Fittings", desc: "Corrosion resistant, lightweight, easy installation, long life" },
    { name: "CPVC Pipes & Fittings", desc: "High temperature resistant, corrosion proof, durable, long life" },
    { name: "PVC Pipes & Fittings", desc: "Durable & reliable, cost effective, wide range of applications" }
  ],
  valves: [
    { name: "PP Foot Valve (Flanged End)", brand: "Gokul Poly Valves Pvt. Ltd." },
    { name: "PVC Butterfly Valves (2\", 2.5\", 3\", 4\")", brand: "Poonam Brand" },
    { name: "All Types of Valves (Gate, Ball, Butterfly, Check, Globe, Strainers)", brand: "Gokul Valves" },
    { name: "Precision Industrial Valves (Robust Design, Long Life)", brand: "Punam Valves" },
    { name: "Bolt & Nuts (All MOC: SS 304/316, MS, High Tensile, Brass, GI)", brand: "All Sizes Available" }
  ]
};

// 6. DOM INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Setup Product Page Grid (if on products.html)
  if (document.getElementById("products-page-container")) {
    const urlParams = new URLSearchParams(window.location.search);
    const filterFromUrl = urlParams.get("filter") || "all";
    
    const targetPill = document.querySelector(`[data-filter="${filterFromUrl}"]`);
    if (targetPill) {
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      targetPill.classList.add("active");
    }
    
    renderProductsPage(filterFromUrl);
    setupProductFilterPills();
    setupProductSearch();
  }

  // Setup Home Featured Products (if on index.html)
  if (document.getElementById("home-featured-products")) {
    renderHomeFeaturedProducts();
  }

  // Setup Customers Page (if on clients.html)
  if (document.getElementById("customers-list-container")) {
    renderCustomersPage();
  }

  // Setup Product Modal
  setupProductModal();

  // Setup Quote Form
  setupQuoteForm();

  // Setup Mobile Nav Toggle
  setupMobileNav();

  // Setup Navigation User State (Login / Admin / Public Profile)
  setupNavUserState();

  // Header shadow on scroll + sticky mobile contact bar + interactive chrome
  setupHeaderScroll();
  setupStickyMobileCta();
  setupInteractiveChrome();

  // Liquid glass tab bar + light text for copy sitting on dark water
  setupLiquidTabBar();
  markTextOnWater();

  // Re-render header auth state when Supabase login state changes
  window.addEventListener("kpt-auth-changed", () => setupNavUserState());

  // Sync custom products & completed projects from Supabase (if configured & tables exist)
  syncProductsFromSupabase();
  if (document.getElementById("public-projects-grid")) {
    syncPublicProjects();
  }

  // Record site visit for Admin Visitors & Logins dashboard
  if (window.KPTAuth && typeof window.KPTAuth.ready === "function" && typeof window.KPTAuth.logVisit === "function") {
    window.KPTAuth.ready().then((user) => window.KPTAuth.logVisit("pageview", user));
  }
});

const defaultProjectsData = [
  {
    id: "proj-default-1",
    title: "High-Recovery Process RO & Pre-Filtration Plant",
    client_name: "Avanthi Frozen Foods Pvt. Ltd.",
    location: "Kakinada, Andhra Pradesh",
    sector: "Seafood & Marine",
    system_type: "Reverse Osmosis (RO) + MGF + ACF",
    capacity: "25,000 LPH",
    status: "Completed",
    completion_date: "2025-11-15",
    description: "Turnkey SS 304 skid RO plant delivering ultra-clean chilling and processing water for export seafood operations.",
    image_url: "images/expertise_water_plant.png"
  },
  {
    id: "proj-default-2",
    title: "Boiler Feed DM & Mixed Bed Polishing Unit",
    client_name: "Paramesu Biotech Ltd.",
    location: "East Godavari, Andhra Pradesh",
    sector: "Biotechnology & Starch",
    system_type: "Demineralization (DM) + Mixed Bed",
    capacity: "15 m³/hr",
    status: "Completed",
    completion_date: "2026-02-20",
    description: "PLC-automated SAC/SBA + Mixed Bed polisher achieving < 0.1 µS/cm conductivity for continuous boiler feed.",
    image_url: "images/expertise_turnkey_skid.png"
  },
  {
    id: "proj-default-3",
    title: "Effluent Treatment & Water Recycling System",
    client_name: "Nekkanti Mega Food Park Pvt. Ltd.",
    location: "Andhra Pradesh",
    sector: "Mega Food Park",
    system_type: "ETP + UF Reuse Plant",
    capacity: "100 KLD",
    status: "Completed",
    completion_date: "2026-06-10",
    description: "Complete effluent treatment and ultrafiltration water recovery skid built for industrial compliance and reuse.",
    image_url: "images/expertise_wastewater_stp.png"
  }
];

async function syncPublicProjects() {
  const grid = document.getElementById("public-projects-grid");
  if (!grid) return;

  let projects = [];
  if (window.supabaseClient) {
    try {
      const { data, error } = await window.supabaseClient
        .from("projects")
        .select("id, title, client_name, location, sector, system_type, capacity, status, completion_date, description, image_url")
        .order("created_at", { ascending: false });
      if (!error && Array.isArray(data) && data.length > 0) {
        projects = data;
      }
    } catch (_err) {}
  }

  if (projects.length === 0) {
    const localProjects = JSON.parse(localStorage.getItem("kpt_admin_projects") || "[]");
    projects = localProjects.length > 0 ? localProjects : defaultProjectsData;
  }

  grid.innerHTML = projects.map(p => {
    const statusCls = p.status === "Completed"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : p.status === "Commissioning"
        ? "bg-amber-50 text-amber-700 border-amber-200"
        : "bg-blue-50 text-[#0066cc] border-blue-200";
    return `
      <article class="kpt-card rounded-2xl overflow-hidden bg-white border border-slate-200 flex flex-col">
        <div class="relative h-48 bg-slate-100 border-b border-slate-200 overflow-hidden">
          <img src="${escapeHtml(p.image_url || "images/expertise_water_plant.png")}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover" loading="lazy" />
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${statusCls}">${escapeHtml(p.status || "Completed")}</span>
          ${p.capacity ? `<span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#0f2b5c] text-white text-[11px] font-bold">${escapeHtml(p.capacity)}</span>` : ""}
        </div>
        <div class="p-5 flex-1 flex flex-col space-y-2 text-xs">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#0066cc]">${escapeHtml(p.sector || "Industrial")} • ${escapeHtml(p.location || "India")}</span>
          <h3 class="text-base font-black text-[#0f2b5c] leading-snug">${escapeHtml(p.title)}</h3>
          <p class="font-bold text-slate-700">Client: ${escapeHtml(p.client_name)}</p>
          <p class="text-slate-600 leading-relaxed flex-1">${escapeHtml(p.description || p.system_type)}</p>
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>${escapeHtml(p.system_type || "")}</span>
            <span>${p.completion_date ? escapeHtml(p.completion_date) : ""}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// 7. RENDER PRODUCTS PAGE (Filter + Live Search + Side-by-Side Compare)
let activeProductFilter = "all";
let activeProductQuery = "";
let compareProductIds = [];

window.showKptToast = function(message) {
  const existing = document.getElementById("kpt-toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.id = "kpt-toast";
  toast.className = "kpt-toast";
  toast.innerHTML = `<i data-lucide="sparkles" class="w-4 h-4 text-sky-300 flex-shrink-0"></i><span>${escapeHtml(message)}</span>`;
  document.body.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();
  setTimeout(() => toast.remove(), 2600);
};

function renderProductsPage(filterType) {
  const container = document.getElementById("products-page-container");
  if (!container) return;

  if (typeof filterType === "string") activeProductFilter = filterType;

  const allProducts = getAllProducts();
  const query = activeProductQuery.trim().toLowerCase();

  const filtered = allProducts.filter(p => {
    const matchesFilter = activeProductFilter === "all" || p.category === activeProductFilter || p.id === activeProductFilter;
    if (!matchesFilter) return false;
    if (!query) return true;
    const haystack = [
      p.name, p.overview, p.capacity, p.badge, p.material, p.applications,
      ...(p.features || [])
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  });

  const countLabel = document.getElementById("products-count-label");
  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} of ${allProducts.length} systems`;
  }

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full p-10 rounded-3xl bg-white border border-slate-200 text-center space-y-3">
        <p class="text-base font-extrabold text-[#0f2b5c]">No matching treatment systems found</p>
        <p class="text-xs text-slate-500">Try clearing your search or switching back to all systems.</p>
        <button type="button" id="reset-product-filters-btn" class="px-5 py-2.5 rounded-xl text-xs font-bold text-white btn-primary-blue">Reset Filters</button>
      </div>
    `;
    document.getElementById("reset-product-filters-btn")?.addEventListener("click", () => {
      activeProductFilter = "all";
      activeProductQuery = "";
      const searchEl = document.getElementById("product-search-input");
      if (searchEl) searchEl.value = "";
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.toggle("active", p.getAttribute("data-filter") === "all"));
      renderProductsPage("all");
    });
    return;
  }

  filtered.forEach(p => {
    const safeId = escapeHtml(p.id);
    const safeName = escapeHtml(p.name);
    const safeImage = escapeHtml(p.image);
    const safeBadge = escapeHtml(p.badge || "Catalog System");
    const safeCapacity = escapeHtml(p.capacity);
    const safeOverview = escapeHtml(p.overview);
    const safeMaterial = escapeHtml(p.material || "SS 304 / FRP");
    const safePower = escapeHtml(p.power || "415V / 3 Phase / 50 Hz");
    const isCompared = compareProductIds.includes(p.id);

    const card = document.createElement("div");
    card.className = "kpt-card rounded-2xl overflow-hidden flex flex-col justify-between group bg-white border border-slate-200";

    card.innerHTML = `
      <div>
        <div class="relative h-64 bg-slate-50 overflow-hidden border-b border-slate-200 flex items-center justify-center p-4">
          <img 
            src="${safeImage}" 
            alt="${safeName}" 
            class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <span class="absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full badge-blue shadow-sm">
            ${safeBadge}
          </span>
          <button
            type="button"
            data-action="compare"
            data-product-id="${safeId}"
            class="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-bold rounded-full border transition-all ${isCompared ? "bg-[#0066cc] text-white border-[#0066cc]" : "bg-white/90 text-[#0f2b5c] border-slate-300 hover:border-[#0066cc]"}"
            aria-pressed="${isCompared ? "true" : "false"}"
          >
            ${isCompared ? "✓ Comparing" : "+ Compare"}
          </button>
          <span class="absolute bottom-3 right-3 px-3 py-1 text-xs font-bold rounded-lg bg-[#0f2b5c] text-white shadow-md">
            ${safeCapacity}
          </span>
        </div>

        <div class="p-6">
          <div class="text-xs font-bold uppercase tracking-wider text-[#0066cc] mb-1">
            Water & Wastewater Solutions
          </div>

          <h3 class="text-lg font-extrabold text-[#0f2b5c] mb-2 group-hover:text-[#0066cc] transition-colors">
            ${safeName}
          </h3>

          <p class="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-2">
            ${safeOverview}
          </p>

          <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-700 mb-4">
            <div class="flex justify-between">
              <span class="text-slate-500 font-medium">Capacity Range:</span>
              <span class="font-bold text-slate-900 text-right">${safeCapacity}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500 font-medium">Material of Construction:</span>
              <span class="font-bold text-slate-900 text-right">${safeMaterial}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500 font-medium">Power Supply:</span>
              <span class="font-bold text-slate-900 text-right">${safePower}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="p-6 pt-0 mt-auto flex items-center gap-2">
        <button 
          type="button"
          data-action="specs"
          data-product-id="${safeId}"
          class="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold text-[#0f2b5c] bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors flex items-center justify-center gap-1.5"
        >
          <i data-lucide="info" class="w-3.5 h-3.5 text-[#0066cc]"></i>
          <span>View Full Specs</span>
        </button>
        <button 
          type="button"
          data-action="quote"
          data-product-id="${safeId}"
          class="py-2.5 px-4 rounded-xl text-xs font-bold text-white btn-primary-blue transition-all flex items-center justify-center gap-1.5 shadow-sm"
        >
          <i data-lucide="send" class="w-3.5 h-3.5"></i>
          <span>Get Quote</span>
        </button>
      </div>
    `;

    card.querySelector('[data-action="specs"]').addEventListener("click", () => window.openProductModal(p.id));
    card.querySelector('[data-action="quote"]').addEventListener("click", () => window.redirectToQuote(p.id));
    card.querySelector('[data-action="compare"]').addEventListener("click", () => toggleCompareProduct(p.id));

    container.appendChild(card);
  });

  renderCompareBar();
  if (window.lucide) window.lucide.createIcons();
}

function setupProductFilterPills() {
  const pills = document.querySelectorAll(".filter-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      const filter = pill.getAttribute("data-filter");
      renderProductsPage(filter);
    });
  });
}

function setupProductSearch() {
  const input = document.getElementById("product-search-input");
  if (!input) return;
  input.addEventListener("input", () => {
    activeProductQuery = input.value || "";
    renderProductsPage(activeProductFilter);
  });
}

function toggleCompareProduct(productId) {
  const idx = compareProductIds.indexOf(productId);
  if (idx >= 0) {
    compareProductIds.splice(idx, 1);
  } else {
    if (compareProductIds.length >= 3) {
      window.showKptToast("You can compare up to 3 systems at once.");
      return;
    }
    compareProductIds.push(productId);
  }
  renderProductsPage(activeProductFilter);
}

function renderCompareBar() {
  let bar = document.getElementById("kpt-compare-bar");
  if (!document.getElementById("products-page-container")) return;

  if (!bar) {
    bar = document.createElement("div");
    bar.id = "kpt-compare-bar";
    bar.className = "kpt-compare-bar";
    document.body.appendChild(bar);
  }

  if (compareProductIds.length === 0) {
    bar.classList.remove("is-visible");
    return;
  }

  const all = getAllProducts();
  const items = compareProductIds.map(id => all.find(p => p.id === id)).filter(Boolean);

  bar.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center flex-wrap gap-2 text-xs">
        <span class="font-extrabold text-sky-300 uppercase tracking-wider text-[10px]">Compare (${items.length}/3):</span>
        ${items.map(p => `<span class="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-white font-bold text-[11px]">${escapeHtml(p.name.split("(")[0].trim())}</span>`).join("")}
      </div>
      <div class="flex items-center gap-2">
        <button type="button" id="clear-compare-btn" class="px-3 py-1.5 rounded-lg text-[11px] font-bold text-slate-300 hover:text-white">Clear</button>
        <button type="button" id="open-compare-btn" class="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#0066cc] hover:bg-blue-500 text-white shadow">
          Compare Specs →
        </button>
      </div>
    </div>
  `;

  bar.classList.add("is-visible");
  document.getElementById("clear-compare-btn")?.addEventListener("click", () => {
    compareProductIds = [];
    renderProductsPage(activeProductFilter);
  });
  document.getElementById("open-compare-btn")?.addEventListener("click", openCompareModal);
}

function openCompareModal() {
  const all = getAllProducts();
  const items = compareProductIds.map(id => all.find(p => p.id === id)).filter(Boolean);
  if (items.length < 2) {
    window.showKptToast("Select at least 2 systems to compare side-by-side.");
    return;
  }

  let modal = document.getElementById("kpt-compare-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "kpt-compare-modal";
    modal.className = "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6";
    document.body.appendChild(modal);
  }

  const rows = [
    { label: "Capacity Range", get: p => p.capacity },
    { label: "Recovery / Output", get: p => p.recovery || p.outletQuality || p.outletHardness || p.ironRemovalEfficiency || "Process Specific" },
    { label: "Operating Pressure", get: p => p.operatingPressure || "Standard" },
    { label: "Material (MOC)", get: p => p.material || "SS 304 / FRP" },
    { label: "Control Panel", get: p => p.controlPanel || "PLC / Automatic" },
    { label: "Power Supply", get: p => p.power || "415V / 3 Phase / 50 Hz" },
    { label: "Best Applications", get: p => p.applications || "Industrial & Commercial" }
  ];

  modal.innerHTML = `
    <div id="compare-modal-backdrop" class="fixed inset-0 bg-slate-900/75 backdrop-blur-sm"></div>
    <div class="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white border-2 border-[#0f2b5c] rounded-3xl p-6 sm:p-8 shadow-2xl animate-popup">
      <div class="flex items-center justify-between border-b border-slate-200 pb-4 mb-5">
        <div>
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#0066cc]">Side-by-Side Technical Matrix</span>
          <h3 class="text-xl sm:text-2xl font-black text-[#0f2b5c]">Compare KPT Systems</h3>
        </div>
        <button id="compare-modal-close" class="p-2 rounded-full bg-slate-100 text-slate-600 hover:text-[#0066cc]">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <!-- Mobile Stacked Comparison Cards -->
      <div class="md:hidden space-y-4">
        ${items.map(p => `
          <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div class="flex items-center gap-3 border-b border-slate-200 pb-3">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="h-14 w-14 object-contain rounded-xl bg-white p-1 border border-slate-200 flex-shrink-0" />
              <div class="min-w-0">
                <span class="text-[10px] font-bold uppercase tracking-wider text-[#0066cc] block">${escapeHtml(p.badge || "System")}</span>
                <h4 class="font-black text-sm text-[#0f2b5c] leading-snug">${escapeHtml(p.name)}</h4>
              </div>
            </div>
            <div class="space-y-2 text-xs">
              ${rows.map(r => `
                <div class="flex justify-between gap-3 border-b border-slate-200/70 pb-1.5">
                  <span class="text-slate-500 font-semibold">${escapeHtml(r.label)}</span>
                  <span class="text-slate-900 font-bold text-right">${escapeHtml(r.get(p))}</span>
                </div>
              `).join("")}
            </div>
            <button type="button" data-compare-quote="${escapeHtml(p.id)}" class="w-full py-2.5 rounded-xl text-xs font-bold text-white btn-primary-blue">Get Quote for This System →</button>
          </div>
        `).join("")}
      </div>

      <!-- Desktop Side-by-Side Table -->
      <div class="hidden md:block overflow-x-auto">
        <table class="w-full text-xs border-collapse">
          <thead>
            <tr class="border-b-2 border-slate-200">
              <th class="py-3 px-3 text-left text-slate-500 font-bold w-40">Parameter</th>
              ${items.map(p => `
                <th class="py-3 px-3 text-left text-[#0f2b5c] font-black min-w-[200px]">
                  <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="h-20 w-auto object-contain mb-2 rounded bg-slate-50 p-1.5 border border-slate-200" />
                  ${escapeHtml(p.name)}
                </th>
              `).join("")}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            ${rows.map(r => `
              <tr>
                <td class="py-3 px-3 font-bold text-slate-600 bg-slate-50">${escapeHtml(r.label)}</td>
                ${items.map(p => `<td class="py-3 px-3 text-slate-900 font-medium align-top">${escapeHtml(r.get(p))}</td>`).join("")}
              </tr>
            `).join("")}
            <tr>
              <td class="py-3 px-3 font-bold text-slate-600 bg-slate-50">Next Step</td>
              ${items.map(p => `
                <td class="py-3 px-3">
                  <button type="button" data-compare-quote="${escapeHtml(p.id)}" class="px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary-blue">Get Quote →</button>
                </td>
              `).join("")}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.body.style.overflow = "hidden";
  const close = () => { modal.remove(); document.body.style.overflow = "auto"; };
  document.getElementById("compare-modal-close")?.addEventListener("click", close);
  document.getElementById("compare-modal-backdrop")?.addEventListener("click", close);
  modal.querySelectorAll("[data-compare-quote]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-compare-quote");
      close();
      window.redirectToQuote(id);
    });
  });
  if (window.lucide) window.lucide.createIcons();
}

function renderHomeFeaturedProducts() {
  const container = document.getElementById("home-featured-products");
  if (!container) return;

  container.innerHTML = "";
  const allProducts = getAllProducts();

  allProducts.slice(0, 6).forEach(p => {
    const card = document.createElement("div");
    card.className = "kpt-card rounded-2xl overflow-hidden flex flex-col justify-between group bg-white border border-slate-200";

    card.innerHTML = `
      <div>
        <div class="relative h-48 bg-slate-50 overflow-hidden border-b border-slate-200 flex items-center justify-center p-3">
          <img src="${p.image}" alt="${p.name}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
          <span class="absolute top-3 left-3 px-2.5 py-0.5 text-[11px] font-bold rounded-full badge-blue">
            ${p.badge || 'Solution'}
          </span>
          <span class="absolute bottom-3 right-3 px-2.5 py-0.5 text-xs font-bold rounded-lg bg-[#0f2b5c] text-white">
            ${p.capacity}
          </span>
        </div>
        <div class="p-5">
          <span class="text-[10px] font-bold uppercase tracking-wider text-[#0066cc] block mb-1">
            Water Treatment Solution
          </span>
          <h4 class="text-base font-extrabold text-[#0f2b5c] mb-2 group-hover:text-[#0066cc] transition-colors line-clamp-1">
            ${p.name}
          </h4>
          <p class="text-slate-600 text-xs line-clamp-2 mb-3">
            ${p.overview}
          </p>
        </div>
      </div>
      <div class="p-5 pt-0 mt-auto flex items-center gap-2">
        <button onclick="openProductModal('${p.id}')" class="flex-1 py-2 rounded-lg text-xs font-bold text-[#0f2b5c] bg-slate-100 hover:bg-slate-200 border border-slate-300">
          Full Specs
        </button>
        <button onclick="redirectToQuote('${p.id}')" class="py-2 px-3 rounded-lg text-xs font-bold text-white btn-primary-blue">
          Get Quote
        </button>
      </div>
    `;
    container.appendChild(card);
  });

  if (window.lucide) window.lucide.createIcons();
}

function renderCustomersPage() {
  const container = document.getElementById("customers-list-container");
  if (!container) return;

  container.innerHTML = "";

  majorCustomersData.forEach(c => {
    const card = document.createElement("div");
    card.className = "kpt-card rounded-2xl p-5 flex items-center justify-between border-l-4 border-l-[#0066cc] bg-white";

    card.innerHTML = `
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 rounded-full bg-blue-50 text-[#0066cc] font-black text-sm flex items-center justify-center border border-blue-200 flex-shrink-0">
          ${c.id}
        </div>
        <div>
          <h3 class="text-base font-bold text-[#0f2b5c]">${c.name}</h3>
          <span class="text-xs text-[#0066cc] font-medium flex items-center gap-1 mt-0.5">
            <i data-lucide="tag" class="w-3.5 h-3.5"></i>
            <span>${c.sector}</span>
          </span>
        </div>
      </div>
      <span class="px-3 py-1 text-[11px] font-bold rounded-full bg-blue-50 text-[#0066cc] border border-blue-200 hidden sm:inline-block">
        Valued Customer
      </span>
    `;

    container.appendChild(card);
  });

  if (window.lucide) window.lucide.createIcons();
}

// 8. PRODUCT DETAIL MODAL
function setupProductModal() {
  const modal = document.getElementById("product-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const overlay = document.getElementById("modal-backdrop");

  if (!modal) return;

  const closeModal = () => {
    modal.classList.add("modal-hidden");
    document.body.style.overflow = "auto";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (overlay) overlay.addEventListener("click", closeModal);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("modal-hidden")) {
      closeModal();
    }
  });
}

window.openProductModal = function(productId) {
  const allProducts = getAllProducts();
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("product-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBadge = document.getElementById("modal-badge");
  const modalPrice = document.getElementById("modal-price");
  const modalOverview = document.getElementById("modal-overview");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalSpecsTable = document.getElementById("modal-specs-table");
  const modalApplications = document.getElementById("modal-applications");
  const modalImage = document.getElementById("modal-image");
  const modalInquireBtn = document.getElementById("modal-inquire-btn");
  const modalDiagram = document.getElementById("modal-diagram");

  if (modalTitle) modalTitle.innerText = product.name;
  if (modalBadge) {
    modalBadge.innerText = product.badge || "Catalog System";
    modalBadge.className = "badge-blue px-3 py-1 rounded-md text-xs font-bold";
  }
  if (modalPrice) modalPrice.innerText = product.capacity;
  if (modalOverview) modalOverview.innerText = product.overview;
  if (modalApplications) modalApplications.innerText = product.applications;
  if (modalImage) modalImage.src = product.image;

  if (modalHighlights) {
    modalHighlights.innerHTML = (product.features || [])
      .map(h => `<li class="flex items-start gap-2 text-xs text-slate-700"><i data-lucide="check" class="w-4 h-4 text-[#0066cc] mt-0.5 flex-shrink-0"></i><span>${h}</span></li>`)
      .join("");
  }

  if (modalSpecsTable) {
    let rows = `
      <tr class="border-b border-slate-200"><td class="py-2.5 px-3 text-slate-500 font-medium">Capacity Range</td><td class="py-2.5 px-3 text-slate-900 font-bold">${product.capacity}</td></tr>
      <tr class="border-b border-slate-200"><td class="py-2.5 px-3 text-slate-500 font-medium">Construction Material</td><td class="py-2.5 px-3 text-slate-900 font-bold">${product.material || "SS 304 / FRP"}</td></tr>
      <tr class="border-b border-slate-200"><td class="py-2.5 px-3 text-slate-500 font-medium">Power Supply</td><td class="py-2.5 px-3 text-slate-900 font-bold">${product.power || "415V / 3 Phase / 50 Hz"}</td></tr>
      <tr class="border-b border-slate-200"><td class="py-2.5 px-3 text-slate-500 font-medium">Control System</td><td class="py-2.5 px-3 text-slate-900 font-bold">${product.controlPanel || "PLC / Microcontroller"}</td></tr>
    `;
    if (product.recovery) {
      rows += `<tr class="border-b border-slate-200"><td class="py-2.5 px-3 text-slate-500 font-medium">Recovery Rate</td><td class="py-2.5 px-3 text-slate-900 font-bold">${product.recovery}</td></tr>`;
    }
    if (product.operatingPressure) {
      rows += `<tr class="border-b border-slate-200"><td class="py-2.5 px-3 text-slate-500 font-medium">Operating Pressure</td><td class="py-2.5 px-3 text-slate-900 font-bold">${product.operatingPressure}</td></tr>`;
    }
    modalSpecsTable.innerHTML = rows;
  }

  if (modalDiagram && product.processDiagram) {
    modalDiagram.src = product.processDiagram;
    modalDiagram.parentElement.classList.remove("hidden");
  } else if (modalDiagram) {
    modalDiagram.parentElement.classList.add("hidden");
  }

  // Interactive process step pills + tabbed modal navigation
  const overviewWrap = modalOverview ? modalOverview.parentElement : null;
  const highlightsWrap = modalHighlights ? modalHighlights.parentElement : null;
  const diagramWrap = modalDiagram ? modalDiagram.parentElement : null;
  const specsWrap = modalSpecsTable ? modalSpecsTable.closest("div") : null;
  const appsWrap = modalApplications ? modalApplications.parentElement : null;

  if (overviewWrap) {
    let tabBar = document.getElementById("kpt-modal-tabbar");
    if (!tabBar) {
      tabBar = document.createElement("div");
      tabBar.id = "kpt-modal-tabbar";
      tabBar.className = "kpt-modal-tabs";
      overviewWrap.parentElement.insertBefore(tabBar, overviewWrap);
    }

    const hasFlow = Boolean(product.processDiagram || (product.processSteps && product.processSteps.length));
    tabBar.innerHTML = `
      <button type="button" class="kpt-modal-tab is-active" data-mtab="overview">Overview & Features</button>
      ${hasFlow ? '<button type="button" class="kpt-modal-tab" data-mtab="flow">Process Flow</button>' : ""}
      <button type="button" class="kpt-modal-tab" data-mtab="specs">Spec Matrix</button>
    `;

    let stepsBox = document.getElementById("kpt-modal-steps-box");
    if (!stepsBox && diagramWrap) {
      stepsBox = document.createElement("div");
      stepsBox.id = "kpt-modal-steps-box";
      stepsBox.className = "mt-3 space-y-2";
      diagramWrap.appendChild(stepsBox);
    }
    if (stepsBox) {
      const steps = product.processSteps || [];
      stepsBox.innerHTML = steps.length
        ? `<p class="text-[11px] font-bold text-[#0f2b5c]">Interactive Treatment Stages (click a stage):</p>
           <div class="flex flex-wrap gap-1.5">
             ${steps.map((s, idx) => `<button type="button" class="kpt-step-pill ${idx === 0 ? "is-active" : ""}" data-step-idx="${idx}"><span class="opacity-75">0${idx + 1}</span><span>${escapeHtml(s)}</span></button>`).join("")}
           </div>
           <p id="kpt-step-detail" class="text-[11px] text-[#0066cc] font-bold">Stage 1 of ${steps.length}: ${escapeHtml(steps[0])}</p>`
        : "";

      stepsBox.querySelectorAll(".kpt-step-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          stepsBox.querySelectorAll(".kpt-step-pill").forEach(b => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const i = Number(btn.getAttribute("data-step-idx"));
          const detail = document.getElementById("kpt-step-detail");
          if (detail) detail.textContent = `Stage ${i + 1} of ${steps.length}: ${steps[i]}`;
        });
      });
    }

    const activateModalTab = (tabName) => {
      tabBar.querySelectorAll(".kpt-modal-tab").forEach(b => b.classList.toggle("is-active", b.getAttribute("data-mtab") === tabName));
      if (overviewWrap) overviewWrap.classList.toggle("hidden", tabName !== "overview");
      if (highlightsWrap) highlightsWrap.classList.toggle("hidden", tabName !== "overview");
      if (diagramWrap) diagramWrap.classList.toggle("hidden", tabName !== "flow" || !hasFlow);
      if (specsWrap) specsWrap.classList.toggle("hidden", tabName !== "specs");
      if (appsWrap) appsWrap.classList.toggle("hidden", tabName !== "specs");
    };

    tabBar.querySelectorAll(".kpt-modal-tab").forEach(btn => {
      btn.addEventListener("click", () => activateModalTab(btn.getAttribute("data-mtab")));
    });
    activateModalTab("overview");
  }

  if (modalInquireBtn) {
    modalInquireBtn.onclick = () => {
      document.getElementById("product-modal").classList.add("modal-hidden");
      document.body.style.overflow = "auto";
      redirectToQuote(product.id);
    };
  }

  modal.classList.remove("modal-hidden");
  document.body.style.overflow = "hidden";
  if (window.lucide) window.lucide.createIcons();
};

window.redirectToQuote = function(productId, extraParams) {
  const allProducts = getAllProducts();
  const product = allProducts.find(p => p.id === productId);
  const productName = product ? product.name : "Water Treatment System";
  const params = new URLSearchParams();
  params.set("product", productName);
  if (extraParams && extraParams.capacity) params.set("capacity", extraParams.capacity);
  if (extraParams && extraParams.notes) params.set("notes", extraParams.notes);
  window.location.href = `contact.html?${params.toString()}#inquiry`;
};

// 9. QUOTE FORM, EMAIL DELIVERY & WEB POPUP MODAL
function setupQuoteForm() {
  const form = document.getElementById("kpt-contact-form");
  const whatsappBtn = document.getElementById("whatsapp-direct-btn");

  const urlParams = new URLSearchParams(window.location.search);
  const prodParam = urlParams.get("product");
  const capParam = urlParams.get("capacity");
  const notesParam = urlParams.get("notes");
  const productSelect = document.getElementById("quote-product-select");
  if (prodParam && productSelect) {
    const hasOption = Array.from(productSelect.options).some(opt => opt.value === prodParam);
    if (!hasOption) {
      const extraOpt = document.createElement("option");
      extraOpt.value = prodParam;
      extraOpt.textContent = prodParam;
      productSelect.appendChild(extraOpt);
    }
    productSelect.value = prodParam;
  }
  const capInput = document.getElementById("quote-capacity");
  if (capParam && capInput && !capInput.value) capInput.value = capParam;
  const msgInput = document.getElementById("quote-message");
  if (notesParam && msgInput && !msgInput.value) msgInput.value = notesParam;

  function prefillLoggedInClient() {
    if (!form) return;
    const user = window.KPTAuth && typeof window.KPTAuth.getCachedUser === "function" ? window.KPTAuth.getCachedUser() : null;
    if (!user) return;
    const nameEl = document.getElementById("quote-name");
    const emailEl = document.getElementById("quote-email");
    const phoneEl = document.getElementById("quote-phone");
    const locEl = document.getElementById("quote-location");
    if (nameEl && !nameEl.value && user.name) nameEl.value = user.name;
    if (emailEl && !emailEl.value && user.email) emailEl.value = user.email;
    if (phoneEl && !phoneEl.value && user.phone) phoneEl.value = user.phone;
    if (locEl && !locEl.value && user.company) locEl.value = user.company;
  }
  prefillLoggedInClient();
  window.addEventListener("kpt-auth-changed", prefillLoggedInClient);

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const reqId = "KPT-REQ-" + Math.floor(1000 + Math.random() * 9000);
      const formData = {
        refId: reqId,
        name: document.getElementById("quote-name")?.value.trim() || "Prospective Client",
        phone: document.getElementById("quote-phone")?.value.trim() || "+91 96522 21993",
        email: document.getElementById("quote-email")?.value.trim() || "Not specified",
        location: document.getElementById("quote-location")?.value.trim() || "Andhra Pradesh / India",
        product: document.getElementById("quote-product-select")?.value || "Water Treatment System",
        capacity: document.getElementById("quote-capacity")?.value.trim() || "Standard Flow Capacity",
        message: document.getElementById("quote-message")?.value.trim() || "Request for technical quote",
        timestamp: new Date().toISOString()
      };

      // 1. Encrypt & save inquiry to Supabase customer_inquiries (E2EE when Vault key is active)
      const isE2ee = await saveInquiryToSupabase(formData);

      // 2. Send email alert (metadata-only if E2EE is active so client PII never leaks)
      dispatchEmailToAdmin(formData, isE2ee);

      // 3. Show instant web popup to visitor
      showSubmissionSuccessPopup(formData);
      
      form.reset();
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const name = document.getElementById("quote-name")?.value.trim() || "Client";
      const product = document.getElementById("quote-product-select")?.value || "Water Treatment System";
      const capacity = document.getElementById("quote-capacity")?.value || "Standard Capacity";
      const location = document.getElementById("quote-location")?.value || "India";

      const text = `Hello Karthikeya Packaging Technologies (Mr. A. Srinivasu),\n\nI am contacting you from your official website:\n- Name: ${name}\n- Machine / System: ${product}\n- Capacity Needed: ${capacity}\n- Plant Location: ${location}\n\nPlease share official technical specifications and quote. Thank you!`;
      
      const phone = "919652221993";
      const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
      window.open(url, "_blank");
    });
  }
}

// Dispatch Email notification to Admin (PII-free when E2EE is active)
function dispatchEmailToAdmin(data, isE2ee) {
  const kptEnv = window.__KPT_ENV__ || {};
  const payload = {
    access_key: kptEnv.WEB3FORMS_ACCESS_KEY || "02b23a9a-7a54-469b-9c76-2f1636c0d60c",
    to_email: "karthikeyapackaging@gmail.com",
    subject: isE2ee
      ? `New E2EE Encrypted Quotation [Ref: ${data.refId}]`
      : `New Requirement Inquiry [Ref: ${data.refId}] from ${data.name}`,
    from_name: "KPT Website Lead Engine",
    message: isE2ee
      ? `
NEW END-TO-END ENCRYPTED QUOTATION RECEIVED:
------------------------------------------------
• Reference ID: ${data.refId}
• Selected System: ${data.product}
• Capacity Range: ${data.capacity}
• Submission Timestamp: ${data.timestamp}
• Client Details: [RSA-OAEP + AES-256-GCM Encrypted]
Open your Admin Portal and unlock the E2EE Vault to decrypt client contact details.
------------------------------------------------
      `
      : `
NEW CUSTOMER REQUIREMENT SUBMITTED VIA WEBSITE:
------------------------------------------------
• Reference ID: ${data.refId}
• Customer Name: ${data.name}
• Phone / WhatsApp: ${data.phone}
• Email: ${data.email}
• Selected Plant / System: ${data.product}
• Capacity Range: ${data.capacity}
• Plant Location: ${data.location}
• Requirement Note: ${data.message}
• Submission Timestamp: ${data.timestamp}
------------------------------------------------
Karthikeya Packaging Technologies, Kakinada (A.P.)
      `
  };

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(payload)
  }).catch(err => {
    console.log("Email dispatch background trigger:", err);
  });
}

// Save inquiry to Supabase customer_inquiries (with End-to-End Encryption when active)
async function saveInquiryToSupabase(data) {
  if (!window.supabaseClient) return false;
  let usedE2ee = false;
  try {
    let userId = null;
    if (window.KPTAuth && typeof window.KPTAuth.getSession === "function") {
      const session = await window.KPTAuth.getSession();
      if (session && session.user) userId = session.user.id;
    }

    let insertRow = {
      user_id: userId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.location,
      product: data.product,
      budget: data.capacity,
      message: `[Ref: ${data.refId}] ${data.message}`,
      source: "website",
      status: "new"
    };

    // Check if Admin E2EE Public Key is published in Supabase
    if (window.KPTCrypto && window.KPTCrypto.isSupported()) {
      try {
        const { data: keyRow } = await window.supabaseClient
          .from("e2ee_public_keys")
          .select("public_jwk")
          .eq("id", "primary")
          .eq("is_active", true)
          .maybeSingle();

        if (keyRow && keyRow.public_jwk) {
          const envelope = await window.KPTCrypto.encryptPayloadForAdmin(keyRow.public_jwk, {
            refId: data.refId,
            name: data.name,
            phone: data.phone,
            email: data.email,
            location: data.location,
            capacity: data.capacity,
            message: data.message,
            timestamp: data.timestamp
          });
          insertRow = {
            user_id: userId,
            name: "E2EE Protected",
            email: "e2ee@protected.local",
            phone: "E2EE Protected",
            company: "Encrypted",
            product: data.product,
            budget: data.capacity,
            message: envelope,
            source: "website-e2ee",
            status: "new"
          };
          usedE2ee = true;
        }
      } catch (_encErr) {}
    }

    const { error } = await window.supabaseClient.from("customer_inquiries").insert(insertRow);
    if (error) {
      console.warn("Supabase inquiry insert skipped:", error.message);
    }
  } catch (e) {
    console.warn("Supabase inquiry insert error:", e);
  }
  return usedE2ee;
}

// Interactive Web Popup upon Form Submission
function showSubmissionSuccessPopup(data) {
  let modal = document.getElementById("submission-success-modal");
  
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "submission-success-modal";
    modal.className = "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6";
    document.body.appendChild(modal);
  }

  const reqId = data.refId || ("KPT-REQ-" + Math.floor(1000 + Math.random() * 9000));
  const whatsappMsg = `Hello Mr. A. Srinivasu (Karthikeya Packaging Technologies),\n\nI just submitted requirement [Ref: ${reqId}]:\n- Name: ${data.name}\n- Phone: ${data.phone}\n- System: ${data.product}\n- Capacity: ${data.capacity}\n- Location: ${data.location}\n\nPlease share commercial proposal and technical drawings.`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=919652221993&text=${encodeURIComponent(whatsappMsg)}`;

  modal.innerHTML = `
    <div id="success-modal-backdrop" class="fixed inset-0 bg-slate-900/70 backdrop-blur-sm modal-overlay"></div>
    <div class="relative z-10 w-full max-w-xl bg-white border-2 border-[#0066cc] rounded-3xl p-6 sm:p-8 shadow-2xl modal-box animate-popup">
      
      <!-- Close Button -->
      <button id="success-modal-close-btn" class="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#0066cc] hover:bg-blue-50 transition-colors">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <!-- Modal Header -->
      <div class="text-center space-y-3 pb-4 border-b border-slate-100">
        <div class="w-16 h-16 bg-blue-50 text-[#0066cc] rounded-2xl mx-auto flex items-center justify-center border-2 border-blue-200 shadow-sm">
          <i data-lucide="check-circle-2" class="w-10 h-10 text-[#0066cc]"></i>
        </div>
        <div>
          <span class="inline-block px-3 py-1 bg-blue-50 text-[#0066cc] text-[11px] font-extrabold rounded-full border border-blue-200 mb-1">
            Reference ID: ${reqId}
          </span>
          <h3 class="text-2xl font-black text-[#0f2b5c]">Requirement Submitted Successfully!</h3>
          <p class="text-xs text-slate-600 max-w-md mx-auto mt-1">
            Thank you, <strong class="text-slate-900">${escapeHtml(data.name)}</strong>! Your inquiry has been forwarded directly to <strong>Mr. A. Srinivasu (Proprietor)</strong> at <strong class="text-[#0066cc]">karthikeyapackaging@gmail.com</strong>.
          </p>
        </div>
      </div>

      <!-- Submission Summary Box -->
      <div class="my-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Submitted Requirement Overview:</span>
        <div class="grid grid-cols-2 gap-2 text-slate-700">
          <div><span class="text-slate-500">System / Plant:</span> <strong class="text-[#0f2b5c] block">${escapeHtml(data.product)}</strong></div>
          <div><span class="text-slate-500">Required Capacity:</span> <strong class="text-slate-900 block">${escapeHtml(data.capacity)}</strong></div>
          <div><span class="text-slate-500">Contact Number:</span> <strong class="text-slate-900 block">${escapeHtml(data.phone)}</strong></div>
          <div><span class="text-slate-500">Plant Location:</span> <strong class="text-slate-900 block">${escapeHtml(data.location)}</strong></div>
        </div>
      </div>

      <!-- Next Steps & Action Buttons -->
      <div class="space-y-3">
        <a 
          href="${whatsappUrl}" 
          target="_blank"
          class="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
        >
          <i data-lucide="message-circle" class="w-4 h-4"></i>
          <span>Chat Instantly on WhatsApp (+91 96522 21993)</span>
        </a>

        <div class="grid grid-cols-2 gap-3">
          <a 
            href="brochure.html" 
            class="py-2.5 px-3 rounded-xl bg-blue-50 text-[#0066cc] hover:bg-blue-100 border border-blue-200 font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-colors"
          >
            <i data-lucide="download" class="w-3.5 h-3.5"></i>
            <span>View Catalog (PDF)</span>
          </a>
          <button 
            id="success-modal-done-btn"
            class="py-2.5 px-3 rounded-xl bg-slate-100 text-[#0f2b5c] hover:bg-slate-200 border border-slate-300 font-bold text-xs transition-colors"
          >
            Done / Close
          </button>
        </div>
      </div>

      <p class="text-[10px] text-center text-slate-400 mt-4">
        Official Response within 24 Hours • Dispatched to karthikeyapackaging@gmail.com
      </p>

    </div>
  `;

  document.body.style.overflow = "hidden";
  modal.classList.remove("hidden");

  const closePopup = () => {
    modal.remove();
    document.body.style.overflow = "auto";
  };

  document.getElementById("success-modal-close-btn")?.addEventListener("click", closePopup);
  document.getElementById("success-modal-backdrop")?.addEventListener("click", closePopup);
  document.getElementById("success-modal-done-btn")?.addEventListener("click", closePopup);

  if (window.lucide) window.lucide.createIcons();
}

// 10. SETUP NAVIGATION USER STATE
function setupNavUserState() {
  const user = window.KPTAuth && typeof window.KPTAuth.getCachedUser === "function" ? window.KPTAuth.getCachedUser() : null;
  const authContainer = document.getElementById("nav-auth-container");

  if (authContainer) {
    if (user && user.role === "admin") {
      authContainer.innerHTML = `
        <a href="admin.html" class="px-3 py-2 rounded-xl bg-white/90 hover:bg-white border border-blue-200 text-[#0f2b5c] text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm whitespace-nowrap">
          <i data-lucide="shield" class="w-3.5 h-3.5 text-[#0066cc]"></i>
          <span>Admin Panel</span>
        </a>
        <button onclick="handleLogout()" class="px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-blue-200/80 text-xs text-[#0f2b5c] hover:text-red-600 font-bold whitespace-nowrap transition-colors">Logout</button>
      `;
    } else if (user && (user.role === "customer" || user.role === "public")) {
      const firstName = escapeHtml(String(user.name || "Client").split(" ")[0]);
      authContainer.innerHTML = `
        <a href="login.html#my-quotes" class="px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white border border-blue-200 text-xs font-bold text-[#0f2b5c] flex items-center gap-1.5 whitespace-nowrap transition-colors shadow-sm">
          <i data-lucide="user" class="w-3.5 h-3.5 text-[#0066cc]"></i>
          <span>Hi, ${firstName}</span>
        </a>
        <button onclick="handleLogout()" class="px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-blue-200/80 text-xs text-[#0f2b5c] hover:text-red-600 font-bold whitespace-nowrap transition-colors">Logout</button>
      `;
    } else {
      authContainer.innerHTML = `
        <a href="login.html" class="px-3.5 py-2 rounded-xl bg-white/90 hover:bg-white text-[#0f2b5c] text-xs font-bold flex items-center gap-1.5 transition-colors border border-blue-200/80 shadow-sm whitespace-nowrap">
          <i data-lucide="user" class="w-3.5 h-3.5 text-[#0066cc]"></i>
          <span>Login</span>
        </a>
      `;
    }
  }

  // Compact mobile header auth pill (visible on < 640px where desktop actions hide)
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (menuBtn && menuBtn.parentElement) {
    let mobilePill = document.getElementById("kpt-mobile-auth-pill");
    if (!mobilePill) {
      mobilePill = document.createElement("div");
      mobilePill.id = "kpt-mobile-auth-pill";
      mobilePill.className = "sm:hidden flex items-center gap-1.5 ml-auto";
      menuBtn.parentElement.insertBefore(mobilePill, menuBtn);
    }

    if (user && user.role === "admin") {
      mobilePill.innerHTML = `
        <a href="admin.html" class="px-2.5 py-1.5 rounded-xl bg-white/90 border border-blue-200 text-[#0f2b5c] text-[11px] font-bold flex items-center gap-1 shadow-sm">
          <i data-lucide="shield" class="w-3.5 h-3.5 text-[#0066cc]"></i>
          <span>Admin</span>
        </a>
      `;
    } else if (user && (user.role === "customer" || user.role === "public")) {
      const firstName = escapeHtml(String(user.name || "Client").split(" ")[0]);
      mobilePill.innerHTML = `
        <a href="login.html#my-quotes" class="px-2.5 py-1.5 rounded-xl bg-white/90 border border-blue-200 text-[#0f2b5c] text-[11px] font-bold flex items-center gap-1 shadow-sm max-w-[110px] truncate">
          <i data-lucide="user" class="w-3.5 h-3.5 text-[#0066cc] flex-shrink-0"></i>
          <span class="truncate">${firstName}</span>
        </a>
      `;
    } else {
      mobilePill.innerHTML = `
        <a href="login.html" class="px-2.5 py-1.5 rounded-xl bg-white/90 border border-blue-200 text-[#0f2b5c] text-[11px] font-bold flex items-center gap-1 shadow-sm">
          <i data-lucide="user" class="w-3.5 h-3.5 text-[#0066cc]"></i>
          <span>Login</span>
        </a>
      `;
    }
  }

  // Sync mobile drawer sheet links with full auth & page shortcuts
  const mobileSheet = document.querySelector("#mobile-menu .kpt-mobile-sheet");
  if (mobileSheet) {
    let authHtml = `<a href="login.html"><i data-lucide="user"></i><span>Login / Client Account</span></a>`;
    if (user && user.role === "admin") {
      authHtml = `
        <a href="admin.html"><i data-lucide="shield"></i><span>Admin Control Panel</span></a>
        <a href="#" data-mobile-logout="true"><i data-lucide="log-out"></i><span>Logout (${escapeHtml(user.email || "Admin")})</span></a>
      `;
    } else if (user && (user.role === "customer" || user.role === "public")) {
      authHtml = `
        <a href="login.html#my-quotes"><i data-lucide="user"></i><span>My Profile &amp; Quotes (${escapeHtml(String(user.name || "Client").split(" ")[0])})</span></a>
        <a href="#" data-mobile-logout="true"><i data-lucide="log-out"></i><span>Logout</span></a>
      `;
    }

    mobileSheet.innerHTML = `
      ${authHtml}
      <a href="products.html"><i data-lucide="layers"></i><span>Full Products Catalog</span></a>
      <a href="clients.html"><i data-lucide="users"></i><span>24 Major Customers</span></a>
      <a href="brochure.html"><i data-lucide="file-text"></i><span>Company Profile (19 Pages)</span></a>
      <a href="tel:+919652221993"><i data-lucide="phone-call"></i><span>Call +91 96522 21993</span></a>
      <a href="contact.html#inquiry" class="kpt-sheet-primary"><i data-lucide="send"></i><span>Get a Quote</span></a>
    `;

    mobileSheet.querySelector('[data-mobile-logout="true"]')?.addEventListener("click", (e) => {
      e.preventDefault();
      window.handleLogout();
    });
  }

  if (window.lucide) window.lucide.createIcons();
}

window.handleLogout = function() {
  if (window.KPTAuth && typeof window.KPTAuth.signOut === "function") {
    window.KPTAuth.signOut().finally(function () { window.location.reload(); });
  } else {
    window.location.reload();
  }
};

// 11. MOBILE NAVIGATION
function setupMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (toggleBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle("hidden");
      toggleBtn.setAttribute("aria-expanded", mobileMenu.classList.contains("hidden") ? "false" : "true");
    });

    document.addEventListener("click", (e) => {
      if (!mobileMenu.classList.contains("hidden") && !mobileMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        closeMenu();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
        closeMenu();
      }
    });
  }
}

// 12. HEADER SHADOW ON SCROLL
function setupHeaderScroll() {
  const header = document.querySelector(".kpt-header");
  if (!header) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// 13. STICKY MOBILE ACTION BAR (Call / WhatsApp / Quote)
function setupStickyMobileCta() {
  if (!document.body.classList.contains("kpt-dark-bg")) return;
  if (!document.getElementById("mobile-menu-btn")) return;
  if (document.getElementById("kpt-mobile-cta")) return;

  const waText = encodeURIComponent("Hello KPT, I would like to discuss a water treatment requirement.");
  const bar = document.createElement("div");
  bar.id = "kpt-mobile-cta";
  bar.className = "kpt-mobile-cta";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Quick contact");
  bar.innerHTML = `
    <a href="tel:+919652221993">
      <i data-lucide="phone-call" class="w-4 h-4"></i>
      <span>Call</span>
    </a>
    <a href="https://api.whatsapp.com/send?phone=919652221993&text=${waText}" target="_blank" rel="noopener">
      <i data-lucide="message-circle" class="w-4 h-4"></i>
      <span>WhatsApp</span>
    </a>
    <a href="contact.html#inquiry">
      <i data-lucide="send" class="w-4 h-4"></i>
      <span>Get Quote</span>
    </a>
  `;

  document.body.appendChild(bar);
  document.body.classList.add("kpt-has-mobile-cta");
  if (window.lucide) window.lucide.createIcons();
}

// 14. LIQUID GLASS TAB BAR (sliding active pill + in-page smooth scroll)
function setupLiquidTabBar() {
  const bars = Array.prototype.slice.call(document.querySelectorAll("[data-tabbar]"));
  if (!bars.length) return;

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isHome = document.body.classList.contains("kpt-home");

  function positionLamps() {
    bars.forEach((bar) => {
      const lamp = bar.querySelector(".kpt-tabbar-lamp");
      const active = bar.querySelector(".kpt-tab.is-active");
      if (!lamp) return;
      const visible = window.getComputedStyle(bar).display !== "none";
      if (!active || !visible || active.offsetWidth === 0) {
        lamp.style.width = "0px";
        bar.classList.remove("has-lamp");
        return;
      }
      lamp.style.width = active.offsetWidth + "px";
      lamp.style.transform = "translateX(" + active.offsetLeft + "px)";
      bar.classList.add("has-lamp");
    });
  }

  function revealActiveMobileTab() {
    bars.forEach((bar) => {
      if (!bar.classList.contains("kpt-tabbar--mobile")) return;
      const active = bar.querySelector(".kpt-tab.is-active");
      if (!active) return;
      const left = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
      if (typeof bar.scrollTo === "function") {
        bar.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
  }

  function setActive(key) {
    if (!key) return;
    bars.forEach((bar) => {
      Array.prototype.slice.call(bar.querySelectorAll(".kpt-tab")).forEach((tab) => {
        const on = tab.getAttribute("data-tab") === key;
        tab.classList.toggle("is-active", on);
        if (on) tab.setAttribute("aria-current", "true");
        else tab.removeAttribute("aria-current");
      });
    });
    positionLamps();
  }

  function closeMobileSheet() {
    const sheet = document.getElementById("mobile-menu");
    const btn = document.getElementById("mobile-menu-btn");
    if (sheet && !sheet.classList.contains("hidden")) {
      sheet.classList.add("hidden");
      if (btn) btn.setAttribute("aria-expanded", "false");
    }
  }

  if (isHome) {
    const sections = [
      { id: "top", key: "home" },
      { id: "systems", key: "products" },
      { id: "why-kpt", key: "about" },
      { id: "customers", key: "customers" },
      { id: "contact", key: "contact" }
    ];

    function currentSection() {
      const probe = window.scrollY + Math.max(window.innerHeight * 0.34, 170);
      let key = "home";
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (probe >= top) key = s.key;
      });
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) key = "contact";
      return key;
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const key = currentSection();
        const active = document.querySelector(".kpt-tabbar .kpt-tab.is-active");
        if (!active || active.getAttribute("data-tab") !== key) {
          setActive(key);
          revealActiveMobileTab();
        }
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Tabs with a #hash scroll smoothly to that block on this page.
    document.addEventListener("click", (e) => {
      const tab = e.target.closest ? e.target.closest(".kpt-tab") : null;
      if (!tab) return;
      const href = tab.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return; // Profile opens the brochure page
      e.preventDefault();

      const key = tab.getAttribute("data-tab");
      const id = href.slice(1);
      const target = id === "top" ? null : document.getElementById(id);

      setActive(key);
      revealActiveMobileTab();
      closeMobileSheet();

      if (id === "top" || !target) {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      } else {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }

      if (history.replaceState) {
        history.replaceState(null, "", id === "top" ? window.location.pathname + window.location.search : href);
      }
    });
  }

  positionLamps();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionLamps);
  window.addEventListener("resize", positionLamps);
  window.addEventListener("load", positionLamps);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(positionLamps);
    bars.forEach((bar) => ro.observe(bar));
  }

  if (isHome) {
    const hashMap = { top: "home", "find-system": "home", systems: "products", "why-kpt": "about", customers: "customers", contact: "contact" };
    const startKey = hashMap[(window.location.hash || "").replace("#", "")] || "home";
    setActive(startKey);
    revealActiveMobileTab();
  }
}

// 15. LIGHT TEXT FOR COPY THAT SITS DIRECTLY ON THE DARK WATER
function markTextOnWater() {
  if (!document.body.classList.contains("kpt-dark-bg")) return;

  const lightHost = ".glass, .glass-dark, .kpt-card, .kpt-tabbar, .kpt-mobile-sheet, .kpt-cta-panel, .kpt-auth-card, .kpt-mobile-cta, #product-modal, [class*='bg-white'], [class*='bg-blue-50'], [class*='bg-slate-50'], [class*='bg-[#0f2b5c]'], [class*='bg-[#0a1b3a]'], [class*='bg-blue-100'], [class*='bg-blue-950']";
  const skip = ".kpt-eyebrow, .kpt-chip, .kpt-cta, .kpt-btn-soft, .kpt-btn-ghost, .kpt-btn-white, .kpt-btn-ghost-light, .kpt-flow-step, .kpt-tab";

  document.querySelectorAll("section h1, section h2, section h3, section h4, section p, section a, section li").forEach((el) => {
    const host = el.closest(lightHost);
    // The <body> carries the utility class "bg-white" on every page, so ignore it.
    if (host && host !== document.body && host !== document.documentElement) return;
    if (el.closest(skip)) return;
    el.classList.add("kpt-on-water");
  });
}

// 16. INTERACTIVE CHROME (Scroll Progress, Back-to-Top, Card Spotlight)
function setupInteractiveChrome() {
  if (!document.body.classList.contains("kpt-dark-bg")) return;

  // Top scroll progress bar
  if (!document.getElementById("kpt-scroll-progress")) {
    const bar = document.createElement("div");
    bar.id = "kpt-scroll-progress";
    bar.className = "kpt-scroll-progress";
    document.body.appendChild(bar);
  }

  // Floating back-to-top button
  if (!document.getElementById("kpt-back-top")) {
    const btn = document.createElement("button");
    btn.id = "kpt-back-top";
    btn.type = "button";
    btn.className = "kpt-back-top";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = `<i data-lucide="arrow-up" class="w-4 h-4"></i>`;
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(btn);
    if (window.lucide) window.lucide.createIcons();
  }

  const updateScrollUI = () => {
    const doc = document.documentElement;
    const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    const bar = document.getElementById("kpt-scroll-progress");
    const topBtn = document.getElementById("kpt-back-top");
    if (bar) bar.style.width = pct.toFixed(1) + "%";
    if (topBtn) topBtn.classList.toggle("is-visible", window.scrollY > 420);
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Subtle pointer spotlight on cards
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest ? e.target.closest(".kpt-card") : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }, { passive: true });
  }
}
