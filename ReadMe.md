This is a simple codebase that exports a function named "itemizer" from the transformItem.js file and imports in the index.js file. 

Itemizer Function:
A JavaScript function that transforms product data by applying discounts, calculating tax, and returning a final price.

Usage
import itemizer from './transformItem.js';

const product = {
  id: 101,
  name: "Product Name",
  price: number,
  discount: true || false (Boolean),
  category: {
    type: "Category Type",
    taxRate: number (in %),
  },
  // other properties...
};


The itemizer function:
- Applies a 15% discount if discount is true
- Calculates tax based on the taxRate in the category object
- Returns a new object with:
    - type (from category)
    - discountedPrice
    - taxAmount
    - finalPrice
    - Other original properties (except internalCode, createdAt, updatedAt)

Example Output
{
  "id": 101,
  "name": "Wireless Mouse",
  "price": 8500,
  "discount": true,
  "stock": 25,
  "category": {
    "type": "Accessories",
    "taxRate": 20
  },
  "supplier": {
    "company": "TechWorld Ltd",
    "location": "Lagos"
  },
  "type": "Accessories",
  "discountedPrice": 7225,
  "taxAmount": 1445,
  "finalPrice": 8670
}


Notes
- Tax calculation uses (price * (taxRate / 100)) and rounds to 2 decimal places
- discountedPrice is price if discount is false