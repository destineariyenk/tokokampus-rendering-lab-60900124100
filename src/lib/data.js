// Data simulasi destinasi wisata untuk WisataNusa
export const PRODUCTS = [
  {
    id: 1,
    name: "Pantai Losari",
    category: "Wisata Pantai",
    location: "Makassar, Sulawesi Selatan",
    price: 15000,
    stock: 120,
    rating: 4.8,
    summary: "Nikmati pemandangan matahari terbenam dan suasana ikonik Kota Makassar."
  },
  {
    id: 2,
    name: "Rammang-Rammang",
    category: "Wisata Alam",
    location: "Maros, Sulawesi Selatan",
    price: 25000,
    stock: 80,
    rating: 4.9,
    summary: "Jelajahi kawasan karst, sungai, dan pemandangan alam yang menakjubkan."
  },
  {
    id: 3,
    name: "Tana Toraja",
    category: "Wisata Budaya",
    location: "Toraja, Sulawesi Selatan",
    price: 50000,
    stock: 65,
    rating: 4.9,
    summary: "Kenali budaya Toraja, rumah adat Tongkonan, dan keindahan alam pegunungan."
  },
  {
    id: 4,
    name: "Taman Nasional Bantimurung",
    category: "Wisata Alam",
    location: "Maros, Sulawesi Selatan",
    price: 30000,
    stock: 100,
    rating: 4.7,
    summary: "Kunjungi air terjun, kawasan karst, dan habitat kupu-kupu."
  },
  {
    id: 5,
    name: "Pulau Samalona",
    category: "Wisata Bahari",
    location: "Makassar, Sulawesi Selatan",
    price: 75000,
    stock: 45,
    rating: 4.8,
    summary: "Nikmati wisata bahari, snorkeling, dan keindahan bawah laut."
  },
  {
    id: 6,
    name: "Malino",
    category: "Wisata Pegunungan",
    location: "Gowa, Sulawesi Selatan",
    price: 35000,
    stock: 90,
    rating: 4.8,
    summary: "Rasakan udara sejuk, perkebunan teh, dan panorama pegunungan."
  }
];

export const REVIEWS = [
  {
    id: 101,
    user: "Andi P.",
    rating: 5,
    comment: "Pemandangan Pantai Losari sangat indah, terutama saat matahari terbenam."
  },
  {
    id: 102,
    user: "Siti R.",
    rating: 5,
    comment: "Rammang-Rammang memiliki pemandangan alam yang luar biasa."
  },
  {
    id: 103,
    user: "Budi W.",
    rating: 4,
    comment: "Perjalanan wisata sangat menyenangkan dan pengalaman budayanya menarik."
  }
];

export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

export async function simulateDelay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProductsWithDelay(ms = 600) {
  await simulateDelay(ms);

  return {
    generatedAt: new Date().toISOString(),
    items: PRODUCTS.map((p) => ({
      ...p,
      liveStock: Math.max(
        1,
        p.stock - Math.floor(Math.random() * 3)
      )
    }))
  };
}

export async function getReviewsWithDelay(ms = 1800) {
  await simulateDelay(ms);

  return {
    fetchedAt: new Date().toISOString(),
    reviews: REVIEWS
  };
}
