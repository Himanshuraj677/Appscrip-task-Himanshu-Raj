// app/(store)/plp/data/products.ts
export type Product = {
  id: number;
  title: string;
  image: string;
  category: string;
  price?: number;
};

const IMAGES = [
  "/products/toy.jpg",
  "/products/bag.jpg",
  "/products/keychain.avif",
];

function randomImg() {
  return IMAGES[Math.floor(Math.random() * IMAGES.length)];
}

export const PRODUCTS: Product[] = [
  { id: 1, title: "Ppxoc Milkyway Dress Bag", image: randomImg(), category: "Bags", price: 79 },
  { id: 2, title: "Ppxoc Milkyway Soft Toy", image: randomImg(), category: "Toys", price: 29 },
  { id: 3, title: "Leather Strap Key Holder", image: randomImg(), category: "Accessories", price: 19 },
  { id: 4, title: "Recycled Backpack", image: randomImg(), category: "Bags", price: 99 },
  { id: 5, title: "Knitted Dinosaur Toy", image: randomImg(), category: "Toys", price: 25 },
  { id: 6, title: "Cotton Baseball Cap", image: randomImg(), category: "Caps", price: 15 },
  { id: 7, title: "Ppxoc Milkyway Dress Bag", image: randomImg(), category: "Bags", price: 79 },
  { id: 8, title: "Ppxoc Milkyway Soft Toy", image: randomImg(), category: "Toys", price: 29 },
  { id: 9, title: "Leather Strap Key Holder", image: randomImg(), category: "Accessories", price: 19 },
  { id: 10, title: "Recycled Backpack", image: randomImg(), category: "Bags", price: 99 },
  { id: 11, title: "Knitted Dinosaur Toy", image: randomImg(), category: "Toys", price: 25 },
  { id: 12, title: "Cotton Baseball Cap", image: randomImg(), category: "Caps", price: 15 },
  { id: 13, title: "Ppxoc Milkyway Dress Bag", image: randomImg(), category: "Bags", price: 79 },
  { id: 14, title: "Ppxoc Milkyway Soft Toy", image: randomImg(), category: "Toys", price: 29 },
  { id: 15, title: "Leather Strap Key Holder", image: randomImg(), category: "Accessories", price: 19 },
  { id: 16, title: "Recycled Backpack", image: randomImg(), category: "Bags", price: 99 },
  { id: 17, title: "Knitted Dinosaur Toy", image: randomImg(), category: "Toys", price: 25 },
  { id: 18, title: "Cotton Baseball Cap", image: randomImg(), category: "Caps", price: 15 },
];
