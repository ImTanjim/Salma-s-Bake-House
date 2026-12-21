export const demoCakes = [
  {
    id: 1,
    name: "Red Velvet Delight",
    category: "Birthday",
    price: 1250,
    details: "Cream cheese frosting, 1 lb, serves 6–8",
    image_path: "/images/bakehouse-hero.jpg",
    is_available: true,
    created_at: "2026-12-01T00:00:00Z",
    updated_at: "2026-12-01T00:00:00Z",
  },
  {
    id: 2,
    name: "Chocolate Truffle Cake",
    category: "Birthday",
    price: 1500,
    details: "Dark chocolate ganache, 2 lb, serves 10",
    image_path: "/images/OIP.jpg",
    is_available: true,
    created_at: "2026-12-02T00:00:00Z",
    updated_at: "2026-12-02T00:00:00Z",
  },
  {
    id: 3,
    name: "Wedding Tier Cake",
    category: "Wedding",
    price: 8500,
    details: "3-tier fondant, custom design, serves 50+",
    image_path: "/images/Cake-PNG-Picture.png",
    is_available: true,
    created_at: "2026-12-03T00:00:00Z",
    updated_at: "2026-12-03T00:00:00Z",
  },
  {
    id: 4,
    name: "Vanilla Cupcakes (6 pcs)",
    category: "Cupcake",
    price: 450,
    details: "Buttercream swirl, assorted colors",
    image_path: "/cake-demo.svg",
    is_available: true,
    created_at: "2026-12-04T00:00:00Z",
    updated_at: "2026-12-04T00:00:00Z",
  },
  {
    id: 5,
    name: "Mango Mousse Cake",
    category: "Pastry",
    price: 950,
    details: "Fresh mango, light sponge, 1 lb",
    image_path: "/images/bakehouse-hero.jpg",
    is_available: true,
    created_at: "2026-12-05T00:00:00Z",
    updated_at: "2026-12-05T00:00:00Z",
  },
  {
    id: 6,
    name: "Strawberry Shortcake",
    category: "Birthday",
    price: 1350,
    details: "Vanilla sponge, fresh strawberries, serves 8",
    image_path: "/images/Cake-PNG-Picture.png",
    is_available: true,
    created_at: "2026-12-06T00:00:00Z",
    updated_at: "2026-12-06T00:00:00Z",
  },
  {
    id: 7,
    name: "Lemon Drizzle Cake",
    category: "Pastry",
    price: 800,
    details: "Soft lemon sponge with a bright citrus glaze",
    image_path: "/images/OIP.jpg",
    is_available: true,
    created_at: "2026-12-07T00:00:00Z",
    updated_at: "2026-12-07T00:00:00Z",
  },
  {
    id: 8,
    name: "Red Velvet Cupcakes (6 pcs)",
    category: "Cupcake",
    price: 600,
    details: "Red velvet cupcakes topped with cream cheese frosting",
    image_path: "/cake-demo.svg",
    is_available: true,
    created_at: "2026-12-08T00:00:00Z",
    updated_at: "2026-12-08T00:00:00Z",
  },
  {
    id: 9,
    name: "Pistachio Rose Cake",
    category: "Custom",
    price: 2200,
    details: "Pistachio sponge with rose cream, serves 10",
    image_path: "/images/Cake-PNG-Picture.png",
    is_available: true,
    created_at: "2026-12-09T00:00:00Z",
    updated_at: "2026-12-09T00:00:00Z",
  },
  {
    id: 10,
    name: "Caramel Cheesecake",
    category: "Pastry",
    price: 1100,
    details: "Creamy baked cheesecake finished with salted caramel",
    image_path: "/images/bakehouse-hero.jpg",
    is_available: true,
    created_at: "2026-12-10T00:00:00Z",
    updated_at: "2026-12-10T00:00:00Z",
  },
  {
    id: 11,
    name: "Caramel Cheesecake",
    category: "Pastry",
    price: 1250,
    details: "Creamy baked cheesecake finished with salted caramel",
    image_path: "/images/48748(1).jpg",
    is_available: true,
    created_at: "2026-12-10T00:00:00Z",
    updated_at: "2026-12-10T00:00:00Z",
  },
];

const DEMO_CAKES_STORAGE_KEY = 'bakehouse-demo-cakes';
const LEGACY_DEMO_IMAGES = new Set([
  '/cake-demo.svg',
  '/images/bakehouse-hero.jpg',
  '/images/OIP.jpg',
  '/images/Cake-PNG-Picture.png',
  '/images/48748(1).jpg',
  '/images/OI364854F.jpg',
  '/images/O6484IP%20(1).jpg',
]);

export const loadDemoCakes = () => {
  const savedCakes = localStorage.getItem(DEMO_CAKES_STORAGE_KEY);
  if (!savedCakes) {
    return [...demoCakes];
  }

  const cakes = JSON.parse(savedCakes);
  if (!Array.isArray(cakes)) {
    throw new Error('Saved demo cake data is invalid.');
  }

  let migrated = false;
  const updatedCakes = cakes.map((cake) => {
    const defaultCake = demoCakes.find((item) => item.id === cake.id);
    const legacyImage = LEGACY_DEMO_IMAGES.has(cake.image_path);
    if (
      defaultCake
      && cake.name === defaultCake.name
      && cake.updated_at === defaultCake.updated_at
      && legacyImage
      && cake.image_path !== defaultCake.image_path
    ) {
      migrated = true;
      return { ...cake, image_path: defaultCake.image_path };
    }
    return cake;
  });

  if (migrated) {
    saveDemoCakes(updatedCakes);
  }
  return updatedCakes;
};

export const saveDemoCakes = (cakes) => {
  localStorage.setItem(DEMO_CAKES_STORAGE_KEY, JSON.stringify(cakes));
};

export const getDemoCake = (id) =>
  loadDemoCakes().find((cake) => cake.id === Number(id)) || null;

