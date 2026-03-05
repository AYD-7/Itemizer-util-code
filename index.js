import itemizer from './transformItem.js';

const shopItem1 = {
  id: 101,
  name: "Wireless Mouse",
  price: 8500,
  discount: true,
  stock: 25,
  category: {
    type: "Accessories",
    taxRate: 20,
  },
  supplier: {
    company: "TechWorld Ltd",
    location: "Lagos"
  },
  internalCode: "TW-MSE-001",
  createdAt: "2026-01-22",
  updatedAt: "2026-01-23",
};

console.log(`${shopItem1.name} Product details:`, itemizer(shopItem1));

const shopItem2 = {
  id: 102,
  name: "Dell Laptop",
  price: 545500,
  discount: true,
  stock: 18,
  category: {
    type: "Gadget",
    taxRate: 15,
  },
  supplier: {
    company: "TechCrush Ltd",
    location: "Abuja"
  },
  internalCode: "TC-MSE-001",
  createdAt: "2026-01-22",
  updatedAt: "2026-01-24",
};

console.log(`${shopItem2.name} Product details:`, itemizer(shopItem2));

const shopItem3 = {
  id: 103,
  name: "Bicycle",
  price: 62000,
  discount: false,
  stock: 20,
  category: {
    type: "Locomotive",
    taxRate: 21,
  },
  supplier: {
    company: "Oluwatobi FRN Ltd",
    location: "FRN"
  },
  internalCode: "OT-MSE-001",
  createdAt: "2026-01-23",
  updatedAt: "2026-01-25",
};

console.log(`${shopItem3.name} Product details:`, itemizer(shopItem3));



