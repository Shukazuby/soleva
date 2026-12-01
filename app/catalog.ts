export const categories = ["Clogs", "Ballet Flats", "Loafers", "Sandals", "Slip-ons", "Mules", "Comfort Collection"] as const;

const families = [
  { category: "Clogs", material: "Lightweight molded EVA", description: "A sculptural, ventilated upper and a cushioned footbed make long days feel a little lighter.", names: ["The Drift Clog", "The Sunroom Clog"], colors: ["Oxblood", "Butter"], tones: ["#713541", "#dfcc79"], prices: [28500, 28500] },
  { category: "Ballet Flats", material: "Supple leather with textile lining", description: "A softly squared toe and slim instep strap make this flat an easy partner for tailored trousers or a flowing skirt.", names: ["The Nina Flat", "The Petal Flat"], colors: ["Oxblood", "Cream"], tones: ["#713541", "#ede3cc"], prices: [38500, 38500] },
  { category: "Loafers", material: "Polished leather with a rubber outsole", description: "A classic penny strap, flexible rubber sole and padded insole carry you from the office to dinner.", names: ["The Daymark Loafer", "The After Hours Loafer"], colors: ["Espresso", "Black"], tones: ["#47332a", "#22201e"], prices: [54500, 56000] },
  { category: "Sandals", material: "Soft synthetic straps with a molded footbed", description: "Two broad straps and a contoured footbed give this open sandal an easy, grounded feel.", names: ["The Slowdown Sandal", "The Dune Sandal"], colors: ["Olive", "Sand"], tones: ["#788064", "#cbb092"], prices: [32000, 32000] },
  { category: "Slip-ons", material: "Cotton canvas with a flexible rubber sole", description: "Breathable canvas and elastic side panels make it easy to slip out the door and stay comfortable all day.", names: ["The Easy Pace Slip-on", "The Greenway Slip-on"], colors: ["Sand", "Olive"], tones: ["#cbb092", "#788064"], prices: [34500, 34500] },
  { category: "Mules", material: "Suede upper with a cushioned insole", description: "A soft suede upper and open heel give this quietly polished mule a relaxed fit.", names: ["The Offbeat Mule", "The First Light Mule"], colors: ["Espresso", "Sand"], tones: ["#47332a", "#cbb092"], prices: [42000, 42000] },
];

const secondStyles = [
  { material: "Lightweight molded EVA", description: "Oversized oval cutouts give this low-profile clog a breezy feel. The rounded footbed and smooth slip-on shape suit easy weekend plans." },
  { material: "Soft leather with a flexible outsole", description: "An almond toe and a tiny tied bow keep this low-cut ballet flat simple, with soft leather that moves easily as you walk." },
  { material: "Polished leather, metal hardware and a rubber lug sole", description: "A gold-tone horsebit and a substantial lug sole give this polished loafer a little more presence." },
  { material: "Synthetic crossover straps with a cork-blend footbed", description: "Smooth crossover straps sit over a thick, textured footbed for an easy sandal with a little lift." },
  { material: "Cotton canvas and braided jute with a rubber outsole", description: "An espadrille-inspired braided sole and gathered stitching bring texture to a relaxed canvas slip-on." },
  { material: "Suede, brushed-metal buckle and a cushioned insole", description: "A discreet buckle adds definition to this rounded suede mule, finished with an easy open heel." },
];

export const products = families.flatMap((family, group) => family.names.map((name, variant) => ({
  category: family.category,
  material: variant === 0 ? family.material : secondStyles[group].material,
  description: variant === 0 ? family.description : secondStyles[group].description,
  name,
  slug: name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-"),
  price: family.prices[variant],
  variants: [variant, 1 - variant].map(index => ({
    name: family.colors[index],
    tone: family.tones[index],
    image: `/soleva/shoe-${variant * 12 + group * 2 + index}.webp`,
    alternate: `/soleva/angle-${variant * 12 + group * 2 + index}.webp`,
  })),
  sizes: variant === 0 ? [36, 37, 38, 39, 40, 41, 42] : [37, 38, 39, 40, 41],
  available: group !== 5 || variant === 0,
  newArrival: [1, 3, 8, 10].includes(group * 2 + variant),
  bestseller: [0, 2, 4, 6].includes(group * 2 + variant),
})));

export type Product = typeof products[number];
export const money = (value: number) => `₦${value.toLocaleString("en-NG")}`;
export const allColors = [...new Set(families.flatMap(family => family.colors))];
