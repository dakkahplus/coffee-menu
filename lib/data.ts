export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: "hot-coffee",
    name: "Hot Coffee",
    slug: "hot-coffee",
    description: "Warm and comforting classics",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80",
  },
  {
    id: "iced-coffee",
    name: "Iced Coffee",
    slug: "iced-coffee",
    description: "Refreshing cold brews",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
  },
  {
    id: "signature-drinks",
    name: "Signature Drinks",
    slug: "signature-drinks",
    description: "Our unique creations",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
  },
  {
    id: "desserts",
    name: "Desserts",
    slug: "desserts",
    description: "Sweet treats to pair",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",
  },
];

export const menuItems: MenuItem[] = [
  // Hot Coffee (5 items)
  {
    id: "espresso",
    name: "Espresso",
    description: "Rich and bold single shot of our finest Arabica beans",
    price: 3.50,
    image: "https://images.unsplash.com/photo-1510707577718-90c3e2cc2b2a?w=600&q=80",
    category: "hot-coffee",
  },
  {
    id: "americano",
    name: "Americano",
    description: "Smooth espresso diluted with hot water for a clean finish",
    price: 4.00,
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600&q=80",
    category: "hot-coffee",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Perfect balance of espresso, steamed milk, and velvety foam",
    price: 5.25,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80",
    category: "hot-coffee",
  },
  {
    id: "latte",
    name: "Caffè Latte",
    description: "Creamy espresso with steamed milk and a touch of foam",
    price: 5.50,
    image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&q=80",
    category: "hot-coffee",
  },
  {
    id: "mocha",
    name: "Mocha",
    description: "Espresso blended with rich chocolate and steamed milk",
    price: 6.00,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80",
    category: "hot-coffee",
  },
  // Iced Coffee (5 items)
  {
    id: "iced-americano",
    name: "Iced Americano",
    description: "Refreshing double shot over ice with cold water",
    price: 4.50,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80",
    category: "iced-coffee",
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    description: "Smooth espresso and cold milk over ice",
    price: 5.75,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
    category: "iced-coffee",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description: "Slow-steeped for 18 hours, smooth and low acidity",
    price: 5.50,
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&q=80",
    category: "iced-coffee",
  },
  {
    id: "iced-mocha",
    name: "Iced Mocha",
    description: "Chilled espresso with chocolate and milk over ice",
    price: 6.25,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80",
    category: "iced-coffee",
  },
  {
    id: "nitro-cold-brew",
    name: "Nitro Cold Brew",
    description: "Our cold brew infused with nitrogen for a silky texture",
    price: 6.50,
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&q=80",
    category: "iced-coffee",
  },
  // Signature Drinks (5 items)
  {
    id: "dakkah-special",
    name: "Dakkah Special",
    description: "Our signature blend with cardamom, saffron, and rose water",
    price: 7.50,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    category: "signature-drinks",
  },
  {
    id: "honey-lavender",
    name: "Honey Lavender Latte",
    description: "Earl grey infused latte with wildflower honey and lavender",
    price: 6.75,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    category: "signature-drinks",
  },
  {
    id: "salted-caramel",
    name: "Salted Caramel Macchiato",
    description: "Espresso with caramel drizzle and a hint of sea salt",
    price: 6.50,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80",
    category: "signature-drinks",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    description: "Premium ceremonial matcha with oat milk and vanilla",
    price: 6.25,
    image: "https://images.unsplash.com/photo-1536256266368-3a362c22cdc5?w=600&q=80",
    category: "signature-drinks",
  },
  {
    id: "chai-spice",
    name: "Chai Spice Latte",
    description: "House-made chai blend with steamed milk and warming spices",
    price: 5.75,
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80",
    category: "signature-drinks",
  },
  // Desserts (3 items)
  {
    id: "croissant",
    name: "Butter Croissant",
    description: "Freshly baked flaky croissant with European butter",
    price: 4.50,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80",
    category: "desserts",
  },
  {
    id: "chocolate-cake",
    name: "Chocolate Lava Cake",
    description: "Warm molten chocolate cake with vanilla ice cream",
    price: 8.00,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=80",
    category: "desserts",
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    description: "Classic Italian mascarpone with espresso-soaked ladyfingers",
    price: 7.50,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80",
    category: "desserts",
  },
];

export function getItemsByCategory(categorySlug: string): MenuItem[] {
  return menuItems.filter((item) => item.category === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
