export const products = [
  // Dog Products
  {
    id: 1,
    name: "Premium Dog Food - Chicken & Rice",
    category: "food",
    petType: "dog",
    price: 1899,
    originalPrice: 2199,
    image:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 156,
    description:
      "High-quality dry dog food made with real chicken and brown rice. Perfect for adult dogs of all sizes.",
    inStock: true,
    brand: "PetNutrition Pro",
    weight: "15 lbs",
  },
  {
    id: 2,
    name: "Interactive Dog Toy Ball",
    category: "toys",
    petType: "dog",
    price: 799,
    originalPrice: 999,
    image:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 89,
    description:
      "Durable rubber ball that keeps dogs entertained for hours. Perfect for fetch and solo play.",
    inStock: true,
    brand: "PlayTime",
    size: "Medium",
  },
  {
    id: 3,
    name: "Dog Grooming Kit",
    category: "grooming",
    petType: "dog",
    price: 1399,
    originalPrice: 1599,
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 124,
    description:
      "Complete grooming set including brush, nail clippers, and shampoo for professional grooming at home.",
    inStock: true,
    brand: "GroomMaster",
    includes: "Brush, Nail Clippers, Shampoo",
  },

  // Cat Products
  {
    id: 4,
    name: "Premium Cat Food - Salmon & Tuna",
    category: "food",
    petType: "cat",
    price: 1199,
    originalPrice: 1399,
    image:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 203,
    description:
      "Nutritious wet cat food with real salmon and tuna. Rich in omega-3 fatty acids for healthy coat.",
    inStock: true,
    brand: "FelineChoice",
    weight: "12 cans",
  },
  {
    id: 5,
    name: "Cat Scratching Post Tower",
    category: "accessories",
    petType: "cat",
    price: 3599,
    originalPrice: 4399,
    image:
      "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 67,
    description:
      "Multi-level scratching post with sisal rope and cozy perches. Perfect for cats who love to climb.",
    inStock: true,
    brand: "CatTower Pro",
    height: "48 inches",
  },
  {
    id: 6,
    name: "Automatic Cat Litter Box",
    category: "accessories",
    petType: "cat",
    price: 7999,
    originalPrice: 9999,
    image:
      "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&h=400&fit=crop",
    rating: 4.4,
    reviews: 45,
    description:
      "Self-cleaning litter box with odor control and waste disposal system. Makes cat care effortless.",
    inStock: true,
    brand: "CleanPaws",
    features: "Self-cleaning, Odor control",
  },

  // Bird Products
  {
    id: 7,
    name: "Premium Bird Seed Mix",
    category: "food",
    petType: "bird",
    price: 699,
    originalPrice: 799,
    image:
      "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 78,
    description:
      "Nutritious seed blend for all types of birds. Contains sunflower seeds, millet, and dried fruits.",
    inStock: true,
    brand: "BirdLife",
    weight: "5 lbs",
  },
  {
    id: 8,
    name: "Large Bird Cage",
    category: "accessories",
    petType: "bird",
    price: 5999,
    originalPrice: 7199,
    image:
      "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 34,
    description:
      "Spacious bird cage with multiple perches and feeding stations. Perfect for medium to large birds.",
    inStock: true,
    brand: "AvianHome",
    dimensions: '32" x 18" x 64"',
  },

  // Fish Products
  {
    id: 9,
    name: "Tropical Fish Food Flakes",
    category: "food",
    petType: "fish",
    price: 519,
    originalPrice: 639,
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 92,
    description:
      "High-quality flake food for tropical fish. Enhanced with vitamins and minerals for vibrant colors.",
    inStock: true,
    brand: "AquaNutrition",
    weight: "2.2 oz",
  },
  {
    id: 10,
    name: "Aquarium Filter System",
    category: "accessories",
    petType: "fish",
    price: 3199,
    originalPrice: 3799,
    image:
      "https://images.unsplash.com/photo-1579967327980-2a4117da0e4a?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 156,
    description:
      "3-stage filtration system for crystal clear water. Suitable for tanks up to 55 gallons.",
    inStock: true,
    brand: "ClearWater",
    capacity: "Up to 55 gallons",
  },

  // Small Pets Products
  {
    id: 11,
    name: "Hamster Cage Deluxe",
    category: "accessories",
    petType: "small-pets",
    price: 2799,
    originalPrice: 3399,
    image:
      "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 43,
    description:
      "Multi-level hamster cage with tubes, wheel, and feeding area. Perfect starter home for small pets.",
    inStock: true,
    brand: "SmallPet Haven",
    levels: "3 levels",
  },
  {
    id: 12,
    name: "Small Pet Food Mix",
    category: "food",
    petType: "small-pets",
    price: 599,
    originalPrice: 719,
    image:
      "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop",
    rating: 4.4,
    reviews: 67,
    description:
      "Balanced nutrition for rabbits, guinea pigs, and hamsters. Contains pellets, seeds, and dried vegetables.",
    inStock: true,
    brand: "TinyTreats",
    weight: "3 lbs",
  },
];

export const categories = [
  { id: "all", name: "All Products", icon: "bi-grid" },
  { id: "food", name: "Food & Treats", icon: "bi-cup-straw" },
  { id: "toys", name: "Toys", icon: "bi-balloon" },
  { id: "grooming", name: "Grooming", icon: "bi-scissors" },
  { id: "accessories", name: "Accessories", icon: "bi-bag" },
];

export const petTypes = [
  { id: "all", name: "All Pets", icon: "bi-heart" },
  { id: "dog", name: "Dogs", icon: "bi-heart-fill" },
  { id: "cat", name: "Cats", icon: "bi-heart-fill" },
  { id: "bird", name: "Birds", icon: "bi-heart-fill" },
  { id: "fish", name: "Fish", icon: "bi-heart-fill" },
  { id: "small-pets", name: "Small Pets", icon: "bi-heart-fill" },
];

export const services = [
  {
    id: 1,
    name: "Professional Pet Grooming",
    description:
      "Full grooming service including bath, haircut, nail trimming, and ear cleaning",
    price: 2600,
    duration: "2-3 hours",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    petTypes: ["dog", "cat"],
  },
  {
    id: 2,
    name: "Veterinary Checkup",
    description: "Comprehensive health examination with vaccination updates",
    price: 3400,
    duration: "45 minutes",
    image:
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&h=400&fit=crop",
    petTypes: ["dog", "cat", "bird", "small-pets"],
  },
  {
    id: 3,
    name: "Pet Training Session",
    description:
      "Professional training for basic commands and behavioral issues",
    price: 3000,
    duration: "1 hour",
    image:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop",
    petTypes: ["dog"],
  },
];
