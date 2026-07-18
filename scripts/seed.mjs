import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase credentials. Make sure you have set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// We define the products here to ensure a clean migration without Next.js import issues
const rawData = [
  ["TH-001", "Marigold Thinner", "Marigold", "thinners", "1 Litre", 18],
  ["TH-002", "Marigold Thinner", "Marigold", "thinners", "5 Litre", 18],
  ["TH-003", "Marigold Thinner", "Marigold", "thinners", "20 Litre", 18],
  ["TH-004", "Jivanjor Thinner", "Jivanjor", "thinners", "1 Litre", 18],
  ["TH-005", "Jivanjor Thinner", "Jivanjor", "thinners", "5 Litre", 18],
  ["TH-006", "Jivanjor Thinner", "Jivanjor", "thinners", "20 Litre", 18],
  ["TH-007", "Murga Thinner", "Murga", "thinners", "1 Litre", 18],
  ["TH-008", "Murga Thinner", "Murga", "thinners", "5 Litre", 18],
  ["TH-009", "Murga Thinner", "Murga", "thinners", "20 Litre", 18],
  ["SEL-001", "Marigold Sanding Sealer", "Marigold", "sealers", "1 Litre", 18],
  ["SEL-002", "Marigold Sanding Sealer", "Marigold", "sealers", "4 Litre", 18],
  ["SEL-003", "Marigold Sanding Sealer", "Marigold", "sealers", "20 Litre", 18],
  ["SEL-004", "Jivanjor Sanding Sealer", "Jivanjor", "sealers", "1 Litre", 18],
  ["SEL-005", "Jivanjor Sanding Sealer", "Jivanjor", "sealers", "4 Litre", 18],
  ["SEL-006", "Jivanjor Sanding Sealer", "Jivanjor", "sealers", "20 Litre", 18],
  ["SEL-007", "Murga Sanding Sealer", "Murga", "sealers", "1 Litre", 18],
  ["SEL-008", "Murga Sanding Sealer", "Murga", "sealers", "4 Litre", 18],
  ["SEL-009", "Murga Sanding Sealer", "Murga", "sealers", "20 Litre", 18],
  ["SEL-010", "Vanto Sanding Sealer", "Vanto", "sealers", "1 Litre", 18],
  ["SEL-011", "Vanto Sanding Sealer", "Vanto", "sealers", "4 Litre", 18],
  ["SEL-012", "Vanto Sanding Sealer", "Vanto", "sealers", "20 Litre", 18],
  ["NCP-001", "Marigold NC Paint", "Marigold", "nc-paint", "1 Litre", 18],
  ["NCP-002", "Marigold NC Paint", "Marigold", "nc-paint", "4 Litre", 18],
  ["NCP-003", "Marigold NC Paint", "Marigold", "nc-paint", "20 Litre", 18],
  ["NCP-004", "Jivanjor NC Paint", "Jivanjor", "nc-paint", "1 Litre", 18],
  ["NCP-005", "Jivanjor NC Paint", "Jivanjor", "nc-paint", "4 Litre", 18],
  ["NCP-006", "Jivanjor NC Paint", "Jivanjor", "nc-paint", "20 Litre", 18],
  ["NCP-007", "Vanto NC Paint", "Vanto", "nc-paint", "1 Litre", 18],
  ["NCP-008", "Vanto NC Paint", "Vanto", "nc-paint", "4 Litre", 18],
  ["NCP-009", "Vanto NC Paint", "Vanto", "nc-paint", "20 Litre", 18],
  ["NCP-010", "Murga NC Paint", "Murga", "nc-paint", "1 Litre", 18],
  ["NCP-011", "Murga NC Paint", "Murga", "nc-paint", "4 Litre", 18],
  ["NCP-012", "Murga NC Paint", "Murga", "nc-paint", "20 Litre", 18],
  ["PRI-001", "Murga Red Oxide Primer", "Murga", "primer", "1 Litre", 18],
  ["PRI-002", "Murga Red Oxide Primer", "Murga", "primer", "4 Litre", 18],
  ["PRI-003", "Murga Red Oxide Primer", "Murga", "primer", "20 Litre", 18],
  ["PRI-004", "British Paints Red Oxide Primer", "British Paints", "primer", "1 Litre", 18],
  ["PRI-005", "British Paints Red Oxide Primer", "British Paints", "primer", "4 Litre", 18],
  ["PRI-006", "British Paints Red Oxide Primer", "British Paints", "primer", "20 Litre", 18],
  ["PRI-007", "Marigold Red Oxide Primer", "Marigold", "primer", "1 Litre", 18],
  ["PRI-008", "Marigold Red Oxide Primer", "Marigold", "primer", "4 Litre", 18],
  ["PRI-009", "Marigold Red Oxide Primer", "Marigold", "primer", "20 Litre", 18],
  ["PU-001", "Jivanjor PU", "Jivanjor", "pu-coating", "1 Litre", 18],
  ["PU-002", "Jivanjor PU", "Jivanjor", "pu-coating", "4 Litre", 18],
  ["PU-003", "Jivanjor PU", "Jivanjor", "pu-coating", "20 Litre", 18],
  ["MT-001", "Masking Tape", "3M", "masking-tape", "½ Inch", 18],
  ["MT-002", "Masking Tape", "3M", "masking-tape", "¾ Inch", 18],
  ["MT-003", "Masking Tape", "3M", "masking-tape", "1 Inch", 18],
  ["MT-004", "Masking Tape", "3M", "masking-tape", "2 Inch", 18],
  ["MT-005", "Masking Tape", "3M", "masking-tape", "3 Inch", 18],
  ["GL-001", "TATA Bond Glue", "TATA Bond", "adhesive", "125 Gram", 18],
  ["GL-002", "TATA Bond Glue", "TATA Bond", "adhesive", "250 Gram", 18],
  ["GL-003", "TATA Bond Glue", "TATA Bond", "adhesive", "500 Gram", 18],
  ["GL-004", "TATA Bond Glue", "TATA Bond", "adhesive", "1 Kg", 18],
  ["GL-005", "TATA Bond Glue", "TATA Bond", "adhesive", "2 Kg", 18],
  ["GL-006", "TATA Bond Glue", "TATA Bond", "adhesive", "5 Kg", 18],
  ["GL-007", "TATA Bond Glue", "TATA Bond", "adhesive", "10 Kg", 18],
  ["GL-008", "TATA Bond Glue", "TATA Bond", "adhesive", "20 Kg", 18],
  ["GL-009", "TATA Bond Glue", "TATA Bond", "adhesive", "25 Kg", 18],
  ["WF-001", "Jivanjor Wood Filler", "Jivanjor", "wood-filler", "1 Kg", 18],
  ["WF-002", "Jivanjor Wood Filler", "Jivanjor", "wood-filler", "5 Kg", 18],
  ["WS-001", "Jivanjor Wood Stainer", "Jivanjor", "wood-stainer", "100 ml", 18],
  ["WS-002", "Jivanjor Wood Stainer", "Jivanjor", "wood-stainer", "1 Litre", 18],
  ["WS-003", "Jivanjor Wood Stainer", "Jivanjor", "wood-stainer", "25 Litre", 18],
  ["WS-004", "Murga Wood Stainer", "Murga", "wood-stainer", "100 ml", 18],
  ["WS-005", "Murga Wood Stainer", "Murga", "wood-stainer", "1 Litre", 18],
  ["WS-006", "Murga Wood Stainer", "Murga", "wood-stainer", "5 Litre", 18],
  ["WS-007", "Murga Wood Stainer", "Murga", "wood-stainer", "20 Litre", 18],
  ["APR-001", "Abrasive Paper Roll", "Commando", "abrasives", "4 Inch Roll", 18],
  ["APR-002", "Abrasive Paper Roll", "SandX", "abrasives", "4 Inch Roll", 18],
  ["APR-003", "Abrasive Paper Roll", "WolCut", "abrasives", "4 Inch Roll", 18],
  ["APR-004", "Abrasive Paper Roll", "Deerfos", "abrasives", "4 Inch Roll", 18],
  ["WAP-001", "Waterproof Abrasive Paper", "3M", "abrasives", "Sheet", 18],
  ["WAP-002", "Waterproof Abrasive Paper", "Loman", "abrasives", "Sheet", 18],
  ["WAP-003", "Waterproof Abrasive Paper", "CAT", "abrasives", "Sheet", 18],
  ["WAP-004", "Waterproof Abrasive Paper", "Deerfos", "abrasives", "Sheet", 18],
  ["VSD-001", "Velcro Disc", "Flex", "abrasives", "5 Inch", 18],
  ["VSD-002", "Velcro Disc", "Flex", "abrasives", "7 Inch", 18],
  ["VSD-003", "Velcro Disc", "Flex", "abrasives", "9 Inch", 18],
  ["VSD-004", "Velcro Disc", "WolCut", "abrasives", "5 Inch", 18],
  ["VSD-005", "Velcro Disc", "WolCut", "abrasives", "7 Inch", 18],
  ["VSD-006", "Velcro Disc", "WolCut", "abrasives", "9 Inch", 18],
  ["FD-001", "Fibre Disc", "Flex", "abrasives", "5 Inch", 18],
  ["FD-002", "Fibre Disc", "Flex", "abrasives", "7 Inch", 18],
  ["FD-003", "Fibre Disc", "Flex", "abrasives", "9 Inch", 18],
  ["FD-004", "Fibre Disc", "WolCut", "abrasives", "5 Inch", 18],
  ["FD-005", "Fibre Disc", "WolCut", "abrasives", "7 Inch", 18],
  ["FD-006", "Fibre Disc", "WolCut", "abrasives", "9 Inch", 18],
  ["SP-001", "Sandpaper", "CAT", "abrasives", "Sheet", 18],
  ["FP-001", "Flint Paper", "CAT", "abrasives", "Sheet", 18],
  ["CR-001", "Cloth Roll", "Chemistry", "abrasives", "Roll", 18],
  ["WAX-001", "Industrial Wax", "Generic", "wax", "Kg", 18],
  ["OX-001", "Oxide Pigments", "Super", "pigments", "Kg", 18],
  ["OX-002", "Oxide Pigments", "Sonika", "pigments", "Kg", 18],
  ["OX-003", "Oxide Pigments", "Shodar", "pigments", "Kg", 18],
  ["OX-004", "Oxide Pigments", "Granite", "pigments", "Kg", 18],
  ["OX-005", "Oxide Pigments", "MarbleGuard", "pigments", "Kg", 18],
  ["MC-001", "Muslin Cloth", "Generic", "accessories", "Kg", 18],
  ["MK-001", "Markin Sheet", "Generic", "accessories", "Piece", 18],
  ["SOL-001", "Mix Solvent", "Generic", "solvent", "1 Litre", 18],
  ["SOL-002", "Mix Solvent", "Generic", "solvent", "5 Litre", 18],
  ["SOL-003", "Mix Solvent", "Generic", "solvent", "20 Litre", 18],
  ["SOL-004", "Enamel Solvent", "Generic", "solvent", "200 ml", 18],
  ["SOL-005", "Enamel Solvent", "Generic", "solvent", "400 ml", 18],
  ["SOL-006", "Enamel Solvent", "Generic", "solvent", "600 ml", 18],
  ["SOL-007", "Enamel Solvent", "Generic", "solvent", "800 ml", 18],
  ["SOL-008", "Enamel Solvent", "Generic", "solvent", "1 Litre", 18],
  ["SOL-009", "Enamel Solvent", "Generic", "solvent", "5 Litre", 18],
  ["SOL-010", "Enamel Solvent", "Generic", "solvent", "20 Litre", 18],
  ["LD-001", "Lac Dana - Single Wash", "Generic", "lac-dana", "Kg", 18],
  ["LD-002", "Lac Dana - Double Wash", "Generic", "lac-dana", "Kg", 18],
  ["LD-003", "Lac Dana - Special", "Generic", "lac-dana", "Kg", 18],
  ["LD-004", "Lac Dana - Chana", "Generic", "lac-dana", "Kg", 18],
  ["LD-005", "Lac Dana Button - Red", "Generic", "lac-dana", "Kg", 18],
  ["LD-006", "Lac Dana Button - Yellow", "Generic", "lac-dana", "Kg", 18],
  ["SL-001", "Shellac - Red Fine", "Generic", "shellac", "Kg", 18],
  ["SL-002", "Shellac - Yellow Fine", "Generic", "shellac", "Kg", 18],
  ["SL-003", "Shellac - White Slab", "Generic", "shellac", "Kg", 18],
  ["GC-001", "Gum Copal - DBB Medium", "Generic", "gum-copal", "Kg", 18],
  ["GC-002", "Gum Copal - DBB No. 1", "Generic", "gum-copal", "Kg", 18],
  ["GC-003", "Gum Copal - DBB PWS", "Generic", "gum-copal", "Kg", 18]
];

async function seedDatabase() {
  console.log("Seeding database...");
  
  const formattedProducts = rawData.map(p => ({
    id: p[0],
    name: p[1],
    brand: p[2],
    category: p[3],
    unit: p[4],
    stock: 50,
    hsn: "N/A",
    gst: p[5],
    description: `${p[1]} by ${p[2]}. Premium quality wholesale supply.`,
    tags: [p[3], String(p[2]).toLowerCase()],
    origin: "India",
    image_url: "/placeholder-product.jpg",
    active: true,
  }));

  const { data, error } = await supabase
    .from('products')
    .upsert(formattedProducts, { onConflict: 'id' });

  if (error) {
    console.error("Error seeding data:", error);
  } else {
    console.log(`Successfully seeded ${formattedProducts.length} products!`);
  }
}

seedDatabase();
