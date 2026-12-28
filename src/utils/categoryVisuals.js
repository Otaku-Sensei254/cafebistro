import {
  Coffee,
  EggFried,
  Sandwich,
  Beef,
  UtensilsCrossed,
  Soup,
  Pizza,
  CupSoda,
  Cookie,
} from 'lucide-react';

export const CATEGORY_VISUALS = {
  'All Day Breakfast': {
    icon: EggFried,
    gradient: 'linear-gradient(135deg, #f5e6cf 0%, #e5cba8 100%)',
    accent: '#9a5b1e',
  },
  'Coffee & Hot Beverages': {
    icon: Coffee,
    gradient: 'linear-gradient(135deg, #e9ddd0 0%, #cbb49c 100%)',
    accent: '#5a3e2b',
  },
  'Sandwiches, Wraps & Quesadillas': {
    icon: Sandwich,
    gradient: 'linear-gradient(135deg, #eee5d4 0%, #d8c6a8 100%)',
    accent: '#7a5228',
  },
  Burgers: {
    icon: Beef,
    gradient: 'linear-gradient(135deg, #eedfd2 0%, #d7b79e 100%)',
    accent: '#6e3b23',
  },
  'Main Courses': {
    icon: UtensilsCrossed,
    gradient: 'linear-gradient(135deg, #ede5db 0%, #d2c1ae 100%)',
    accent: '#5a3e2b',
  },
  'Pasta & Comfort Food': {
    icon: Soup,
    gradient: 'linear-gradient(135deg, #f3e4cf 0%, #e0c29e 100%)',
    accent: '#a4571c',
  },
  Pizza: {
    icon: Pizza,
    gradient: 'linear-gradient(135deg, #f2dfd2 0%, #dfb99e 100%)',
    accent: '#9c4324',
  },
  'Fresh Juices & Cold Beverages': {
    icon: CupSoda,
    gradient: 'linear-gradient(135deg, #e3eadc 0%, #c6d4b8 100%)',
    accent: '#3d6b28',
  },
  'Bites & Sides': {
    icon: Cookie,
    gradient: 'linear-gradient(135deg, #efe4d5 0%, #dac5a8 100%)',
    accent: '#855320',
  },
};

export function getCategoryVisual(category) {
  return CATEGORY_VISUALS[category] || CATEGORY_VISUALS['Coffee & Hot Beverages'];
}
