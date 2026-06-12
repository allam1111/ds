export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  category: "men" | "women";
  images: string[];
  sizes: string[];
  colors: string[];
  description: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Minimalist Suit",
    price: 250,
    oldPrice: 300,
    discount: 16,
    rating: 4.8,
    category: "men",
    images: ["/images/products/1.jpeg", "/images/products/2.jpeg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey"],
    description: "A luxury classic suit perfect for formal events."
  },
  {
    id: "2",
    name: "Elegant Evening Dress",
    price: 320,
    rating: 4.9,
    category: "women",
    images: ["/images/products/3.jpeg", "/images/products/4.jpeg"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "White"],
    description: "Stand out in this gorgeous evening dress with fine details."
  },
  {
    id: "3",
    name: "Casual Luxury Jacket",
    price: 150,
    oldPrice: 200,
    discount: 25,
    rating: 4.5,
    category: "men",
    images: ["/images/products/5.jpeg", "/images/products/6.jpeg"],
    sizes: ["M", "L", "XL"],
    colors: ["Navy", "Olive"],
    description: "Keep warm and stylish with this premium casual jacket."
  },
  {
    id: "4",
    name: "Summer Silk Blouse",
    price: 110,
    rating: 4.7,
    category: "women",
    images: ["/images/products/7.jpeg", "/images/products/8.jpeg"],
    sizes: ["S", "M", "L"],
    colors: ["White", "Gold"],
    description: "A breathable pure silk blouse for the modern woman."
  },
  {
    id: "5",
    name: "Urban Style Coat",
    price: 190,
    oldPrice: 220,
    discount: 13,
    rating: 4.6,
    category: "men",
    images: ["/images/products/9.jpeg", "/images/products/10.jpeg"],
    sizes: ["L", "XL", "XXL"],
    colors: ["Black", "Brown"],
    description: "Stay ahead of the trend with this urban luxury coat."
  },
  {
    id: "6",
    name: "Chic Office Wear",
    price: 140,
    rating: 4.4,
    category: "women",
    images: ["/images/products/11.jpeg", "/images/products/12.jpeg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Navy"],
    description: "The perfect balance of professionalism and high fashion."
  },
  {
    id: "7",
    name: "Premium Leather Jacket",
    price: 450,
    oldPrice: 500,
    discount: 10,
    rating: 5.0,
    category: "men",
    images: ["/images/products/13.jpeg", "/images/products/14.jpeg"],
    sizes: ["M", "L", "XL"],
    colors: ["Black"],
    description: "Genuine leather jacket designed to last a lifetime."
  },
  {
    id: "8",
    name: "Designer Handbag",
    price: 600,
    rating: 4.9,
    category: "women",
    images: ["/images/products/15.jpeg", "/images/products/16.jpeg"],
    sizes: ["One Size"],
    colors: ["Gold", "Black"],
    description: "The ultimate luxury accessory for any occasion."
  }
];
