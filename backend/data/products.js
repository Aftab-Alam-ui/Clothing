const products=[
  {
    "name": "Classic Polo T-Shirt",
    "description": "A timeless polo t-shirt made from soft cotton with a comfortable slim fit and ribbed collar.",
    "price": 24.99,
    "discountPrice": 19.99,
    "countInStock": 50,
    "sku": "POLO-TSH-001",
    "category": "Top Wear",
    "brand": "Polo Classics",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Navy", "Red"],
    "collections": "Casual Wear",
    "materials": ["Cotton"],
    "gender": "Men",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1625910513399-c9fcba54338c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Classic Polo T-Shirt Front"
      },
      {
        "url": "https://images.unsplash.com/photo-1625910513413-c23b8bb81cba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Classic Polo T-Shirt Back"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.5,
    "numReviews": 32,
    "tags": ["polo", "tshirt", "cotton", "casual"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    },
    "metaTitle": "Classic Polo T-Shirt",
    "metaDescription": "Shop our classic cotton polo t-shirt.",
    "metaKeywords": ["polo", "tshirt", "mens fashion", "cotton"]
  },
  {
    "name": "Slim Fit Oxford Shirt",
    "description": "A sophisticated Oxford shirt designed with a slim silhouette and breathable cotton fabric.",
    "price": 39.99,
    "discountPrice": 34.99,
    "countInStock": 35,
    "sku": "OXFORD-SHT-002",
    "category": "Top Wear",
    "brand": "Urban Classic",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["White", "Blue", "Black"],
    "collections": "Formal Wear",
    "materials": ["Cotton"],
    "gender": "Men",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1604695573706-53170668f6a6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Slim Fit Oxford Shirt"
      },
      {
        "url": "https://images.unsplash.com/photo-1732605559386-bc59426d1b16?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Oxford Shirt Detail"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.7,
    "numReviews": 41,
    "tags": ["shirt", "oxford", "formal", "mens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    },
    "metaTitle": "Slim Fit Oxford Shirt",
    "metaDescription": "Premium slim fit Oxford shirt for men.",
    "metaKeywords": ["oxford shirt", "formal shirt", "mens shirt"]
  },
  {
    "name": "Relaxed Linen Shirt",
    "description": "Lightweight linen shirt with a relaxed silhouette, perfect for warm weather and casual occasions.",
    "price": 44.99,
    "discountPrice": 39.99,
    "countInStock": 28,
    "sku": "LINEN-SHT-003",
    "category": "Top Wear",
    "brand": "Summer Studio",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Beige", "Green"],
    "collections": "Summer Collection",
    "materials": ["linen"],
    "gender": "Men",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1763293203875-4883b6716a8c?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Relaxed Linen Shirt"
      },
      {
        "url": "https://images.unsplash.com/photo-1763293203882-ce3ba78b54d7?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Linen Shirt Side View"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.4,
    "numReviews": 19,
    "tags": ["linen", "shirt", "summer", "casual"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Premium Denim Jacket",
    "description": "A versatile denim jacket crafted from durable denim with a modern regular fit.",
    "price": 69.99,
    "discountPrice": 59.99,
    "countInStock": 22,
    "sku": "DENIM-JKT-004",
    "category": "Top Wear",
    "brand": "Urban Denim",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Blue", "Black"],
    "collections": "Street Style",
    "materials": ["Denim"],
    "gender": "Men",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1555583743-991174c11425?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Premium Denim Jacket"
      },
      {
        "url": "https://images.unsplash.com/photo-1684778243737-bd5b1d4c1b75?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Denim Jacket Back"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.8,
    "numReviews": 55,
    "tags": ["denim", "jacket", "streetwear"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Essential Cotton T-Shirt",
    "description": "A clean everyday t-shirt made from breathable cotton with a soft finish.",
    "price": 18.99,
    "discountPrice": 14.99,
    "countInStock": 80,
    "sku": "COTTON-TSH-005",
    "category": "Top Wear",
    "brand": "Everyday Basics",
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
    "colors": ["Black", "White", "Gray", "Blue"],
    "collections": "Basics",
    "materials": ["Cotton"],
    "gender": "unisex",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Essential Cotton T-Shirt"
      },
      {
        "url": "https://images.unsplash.com/photo-1688990982651-a5d751773eff?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Cotton T-Shirt Detail"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.6,
    "numReviews": 67,
    "tags": ["tshirt", "basic", "cotton", "unisex"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "High Waist Wide Leg Jeans",
    "description": "Contemporary wide-leg jeans with a flattering high waist and premium stretch denim.",
    "price": 59.99,
    "discountPrice": 49.99,
    "countInStock": 40,
    "sku": "WIDE-JNS-006",
    "category": "Bottom Wear",
    "brand": "Modern Fit",
    "sizes": ["XS", "S", "M", "L", "XL"],
    "colors": ["Blue", "Black"],
    "collections": "Denim Collection",
    "materials": ["Denim", "Cotton"],
    "gender": "Women",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "High Waist Wide Leg Jeans"
      },
      {
        "url": "https://images.unsplash.com/photo-1779153457047-f8ea1653f517?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
        "altText": "Wide Leg Jeans Back"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.7,
    "numReviews": 48,
    "tags": ["jeans", "denim", "wide-leg", "womens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Classic Chino Trousers",
    "description": "Versatile chino trousers with a tailored fit, suitable for both casual and smart outfits.",
    "price": 45.99,
    "discountPrice": 39.99,
    "countInStock": 45,
    "sku": "CHINO-TRS-007",
    "category": "Bottom Wear",
    "brand": "Urban Classic",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Beige", "Navy", "Black"],
    "collections": "Casual Wear",
    "materials": ["Cotton", "Polyester"],
    "gender": "Men",
    "image": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1689977493146-ed929d07d97e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Classic Chino Trousers"
      },
      {
        "url": "https://plus.unsplash.com/premium_photo-1675034815210-482e925c6ee1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
        "altText": "Chino Trousers Detail"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.3,
    "numReviews": 25,
    "tags": ["chinos", "trousers", "mens", "casual"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Relaxed Cargo Pants",
    "description": "Functional cargo pants featuring multiple pockets and a relaxed streetwear-inspired fit.",
    "price": 49.99,
    "discountPrice": 42.99,
    "countInStock": 33,
    "sku": "CARGO-PNT-008",
    "category": "Bottom Wear",
    "brand": "Street Lab",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "Green", "Beige"],
    "collections": "Street Style",
    "materials": ["Cotton"],
    "gender": "unisex",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1785088560094-6c4760b54401?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Relaxed Cargo Pants"
      },
      {
        "url": "https://images.unsplash.com/photo-1700676195086-81b936390de4?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Cargo Pants Side View"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.5,
    "numReviews": 36,
    "tags": ["cargo", "pants", "streetwear", "unisex"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Satin Wrap Dress",
    "description": "Elegant satin wrap dress with a flattering silhouette, designed for evening occasions.",
    "price": 79.99,
    "discountPrice": 69.99,
    "countInStock": 18,
    "sku": "SATIN-DRS-009",
    "category": "Top Wear",
    "brand": "Luna Fashion",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Red", "Black", "Pink"],
    "collections": "Evening Wear",
    "materials": ["Silk", "Polyester"],
    "gender": "Women",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1704775985599-3518cbc459bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Satin Wrap Dress"
      },
      {
        "url": "https://images.unsplash.com/photo-1704775990154-b87562565d4c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Satin Dress Back"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.9,
    "numReviews": 72,
    "tags": ["dress", "satin", "evening", "womens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Oversized Knit Sweater",
    "description": "A cozy oversized sweater crafted from soft knit fabric for effortless everyday styling.",
    "price": 54.99,
    "discountPrice": 44.99,
    "countInStock": 26,
    "sku": "KNIT-SWT-010",
    "category": "Top Wear",
    "brand": "Cozy Studio",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Cream", "Gray", "Black"],
    "collections": "Winter Collection",
    "materials": ["Wool", "Polyester"],
    "gender": "Women",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1580331451062-99ff652288d7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Oversized Knit Sweater"
      },
      {
        "url": "https://images.unsplash.com/photo-1586250890303-622708245b2e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
        "altText": "Knit Sweater Detail"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.6,
    "numReviews": 31,
    "tags": ["sweater", "knit", "winter", "womens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Straight Fit Formal Pants",
    "description": "Clean-cut formal trousers with a straight fit and polished finish for office wear.",
    "price": 52.99,
    "discountPrice": 45.99,
    "countInStock": 30,
    "sku": "FORMAL-PNT-011",
    "category": "Bottom Wear",
    "brand": "Executive Wear",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Black", "Gray", "Navy"],
    "collections": "Formal Wear",
    "materials": ["Polyester", "Viscose"],
    "gender": "Men",
    "image": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1786947409407-c695bb4e5ef6?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Straight Fit Formal Pants"
      },
      {
        "url": "https://plus.unsplash.com/premium_photo-1783318941521-9ec10013a55d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Formal Pants Detail"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.4,
    "numReviews": 21,
    "tags": ["formal", "pants", "office", "mens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Minimal Leather Sneakers",
    "description": "Minimal low-top sneakers with a clean silhouette and comfortable everyday construction.",
    "price": 89.99,
    "discountPrice": 74.99,
    "countInStock": 24,
    "sku": "LEATHER-SNK-012",
    "category": "Footwear",
    "brand": "Urban Steps",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Black"],
    "collections": "Street Style",
    "materials": ["leather"],
    "gender": "unisex",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1723295636730-58c8db5f657b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Minimal Leather Sneakers"
      },
      {
        "url": "https://images.unsplash.com/photo-1723295635712-dc88937dc9a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
        "altText": "Leather Sneakers Side View"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.8,
    "numReviews": 63,
    "tags": ["sneakers", "leather", "shoes", "unisex"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Classic Running Sneakers",
    "description": "Lightweight running sneakers designed for daily workouts, walking, and active lifestyles.",
    "price": 74.99,
    "discountPrice": 64.99,
    "countInStock": 37,
    "sku": "RUN-SNK-013",
    "category": "Footwear",
    "brand": "Active Motion",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "Blue", "White"],
    "collections": "Activewear",
    "materials": ["Polyester", "Spandex"],
    "gender": "Men",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1630497970947-a11d1c809fd1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Classic Running Sneakers"
      },
      {
        "url": "https://images.unsplash.com/photo-1630497970529-bcbb23fb118e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
        "altText": "Running Sneakers Side"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.5,
    "numReviews": 44,
    "tags": ["running", "sneakers", "sports", "mens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Canvas Casual Sneakers",
    "description": "Classic canvas sneakers with a simple design that works perfectly with everyday outfits.",
    "price": 49.99,
    "discountPrice": 39.99,
    "countInStock": 42,
    "sku": "CANVAS-SNK-014",
    "category": "Footwear",
    "brand": "Daily Steps",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Black", "Red"],
    "collections": "Casual Wear",
    "materials": ["Cotton"],
    "gender": "Women",
    "image": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1665664276816-9e40bbc67f1f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Canvas Casual Sneakers"
      },
      {
        "url": "https://plus.unsplash.com/premium_photo-1665664652418-91f260a84842?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
        "altText": "Canvas Sneakers Side"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.3,
    "numReviews": 28,
    "tags": ["canvas", "sneakers", "casual", "womens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Classic Leather Belt",
    "description": "A timeless leather belt with a polished metal buckle and versatile everyday styling.",
    "price": 29.99,
    "discountPrice": 24.99,
    "countInStock": 60,
    "sku": "LEATHER-BLT-015",
    "category": "Accessories",
    "brand": "Leather Craft",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "Brown"],
    "collections": "Accessories",
    "materials": ["leather"],
    "gender": "Men",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1711443982852-b3df5c563448?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Classic Leather Belt"
      },
      {
        "url": "https://plus.unsplash.com/premium_photo-1786862337765-a7be9ba4abd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D",
        "altText": "Leather Belt Buckle"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.4,
    "numReviews": 17,
    "tags": ["belt", "leather", "accessories", "mens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Minimalist Crossbody Bag",
    "description": "A compact crossbody bag with a clean minimalist design and adjustable strap.",
    "price": 64.99,
    "discountPrice": 54.99,
    "countInStock": 25,
    "sku": "CROSS-BAG-016",
    "category": "Accessories",
    "brand": "Luna Fashion",
    "sizes": ["S", "M"],
    "colors": ["Black", "Brown", "Beige"],
    "collections": "Accessories",
    "materials": ["leather"],
    "gender": "Women",
    "image": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1723826751056-6523b0b7c47c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Minimalist Crossbody Bag"
      },
      {
        "url": "https://plus.unsplash.com/premium_photo-1695604460849-d9a4ad43dcee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
        "altText": "Crossbody Bag Detail"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.8,
    "numReviews": 52,
    "tags": ["bag", "crossbody", "leather", "womens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Premium Wool Coat",
    "description": "A refined wool coat with a structured silhouette, designed for sophisticated winter styling.",
    "price": 129.99,
    "discountPrice": 109.99,
    "countInStock": 15,
    "sku": "WOOL-COAT-017",
    "category": "Top Wear",
    "brand": "Executive Wear",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "Gray", "Camel"],
    "collections": "Winter Collection",
    "materials": ["Wool"],
    "gender": "Women",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Premium Wool Coat"
      },
      {
        "url": "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
        "altText": "Wool Coat Back"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.9,
    "numReviews": 39,
    "tags": ["coat", "wool", "winter", "womens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Oversized Graphic Hoodie",
    "description": "A relaxed oversized hoodie with a contemporary graphic design and soft fleece interior.",
    "price": 59.99,
    "discountPrice": 49.99,
    "countInStock": 48,
    "sku": "GRAPH-HOD-018",
    "category": "Top Wear",
    "brand": "Street Lab",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Black", "Gray", "White"],
    "collections": "Street Style",
    "materials": ["Cotton", "Polyester"],
    "gender": "unisex",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1708533476075-5ca8f346d09d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Oversized Graphic Hoodie"
      },
      {
        "url": "https://images.unsplash.com/photo-1708533475954-d14ceae39903?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
        "altText": "Graphic Hoodie Back"
      }
    ],
    "isFeatured": true,
    "isPublished": true,
    "rating": 4.7,
    "numReviews": 58,
    "tags": ["hoodie", "streetwear", "graphic", "unisex"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Pleated Midi Skirt",
    "description": "An elegant pleated midi skirt with a flowing silhouette and comfortable waistband.",
    "price": 49.99,
    "discountPrice": 42.99,
    "countInStock": 27,
    "sku": "PLEAT-SKT-019",
    "category": "Bottom Wear",
    "brand": "Luna Fashion",
    "sizes": ["XS", "S", "M", "L"],
    "colors": ["Black", "Pink", "Green", "Beige"],
    "collections": "Casual Wear",
    "materials": ["Polyester"],
    "gender": "Women",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1533659828870-95ee305cee3e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Pleated Midi Skirt"
      },
      {
        "url": "https://images.unsplash.com/photo-1702579450298-64d0c9f75a2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8",
        "altText": "Pleated Skirt Detail"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.5,
    "numReviews": 34,
    "tags": ["skirt", "pleated", "midi", "womens"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  },
  {
    "name": "Essential Unisex Sweatpants",
    "description": "Comfortable relaxed-fit sweatpants made from soft cotton blend fabric for everyday wear.",
    "price": 39.99,
    "discountPrice": 32.99,
    "countInStock": 55,
    "sku": "SWEAT-PNT-020",
    "category": "Bottom Wear",
    "brand": "Everyday Basics",
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "colors": ["Black", "Gray", "Navy"],
    "collections": "Basics",
    "materials": ["Cotton", "Polyester"],
    "gender": "unisex",
    "image": [
      {
        "url": "https://images.unsplash.com/photo-1638108413800-92d20ac46c69?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Essential Unisex Sweatpants"
      },
      {
        "url": "https://images.unsplash.com/photo-1638108413586-8c049f6826db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
        "altText": "Sweatpants Detail"
      }
    ],
    "isFeatured": false,
    "isPublished": true,
    "rating": 4.6,
    "numReviews": 46,
    "tags": ["sweatpants", "basics", "cotton", "unisex"],
    "user": {
      "$oid": "6a6c9970038f71d1c9a44c95"
    }
  }
];

module.exports = products;