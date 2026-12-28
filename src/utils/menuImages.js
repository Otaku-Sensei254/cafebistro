import heroImg from '../images/hero.jpeg';
import menuHeroImg from '../images/menu-hero.jpeg';
import logoImg from '../images/logo.jpg';

import aifunghipasta from '../images/menuItems/aifunghipasta.jpeg';
import anotherwrap from '../images/menuItems/anotherwrap.jpeg';
import bananajuice from '../images/menuItems/bananajuice.jpeg';
import burger from '../images/menuItems/burger.jpeg';
import burger2 from '../images/menuItems/burger2.jpeg';
import chickenburger from '../images/menuItems/chickenburger.jpeg';
import chickenpasta from '../images/menuItems/chickenpasta.jpeg';
import chickenrice from '../images/menuItems/chickenrice.jpeg';
import chickenwrap from '../images/menuItems/chickenwrap.jpeg';
import coffee from '../images/menuItems/coffee.jpeg';
import creamcoffee from '../images/menuItems/creamcoffee.jpeg';
import eggveggie from '../images/menuItems/eggveggie.jpeg';
import eggworld from '../images/menuItems/eggworld.jpeg';
import espresso from '../images/menuItems/espresso.jpeg';
import fishburger from '../images/menuItems/fishburger.jpeg';
import friesandsauce from '../images/menuItems/friesandsauce.jpeg';
import ham from '../images/menuItems/ham.jpeg';
import honeygarlicchicken from '../images/menuItems/honeygarlicchicken.jpeg';
import honeygarlichickenrice from '../images/menuItems/honeygarlichickenrice.jpeg';
import hotchickenburger from '../images/menuItems/hotchickenburger.jpeg';
import hotchocolate from '../images/menuItems/hotchocolate.jpeg';
import icecoffee from '../images/menuItems/icecoffee.jpeg';
import kebabpizza from '../images/menuItems/kebabpizza.jpeg';
import kukupaka from '../images/menuItems/kukupaka.jpeg';
import kukupaka2 from '../images/menuItems/kukupaka2.jpeg';
import margherita from '../images/menuItems/margherita.jpeg';
import oreoshake from '../images/menuItems/oreoshake.jpeg';
import pancakes from '../images/menuItems/pancakes.jpeg';
import passionjuice from '../images/menuItems/passionjuice.jpeg';
import pasta from '../images/menuItems/pasta.jpeg';
import pasta2 from '../images/menuItems/pasta2.jpeg';
import pasta3 from '../images/menuItems/pasta3.jpeg';
import pizza from '../images/menuItems/pizza.jpeg';
import spaghetti from '../images/menuItems/spaghetti.jpeg';
import strawberryjuice from '../images/menuItems/strawberryjuice.jpeg';
import tea from '../images/menuItems/tea.jpeg';
import toast from '../images/menuItems/toast.jpeg';
import ugalichicken from '../images/menuItems/ugalichicken.jpeg';
import ugalinyamagreens from '../images/menuItems/ugalinyamagreens.jpeg';
import wings from '../images/menuItems/wings.jpeg';
import wrap from '../images/menuItems/wrap.jpeg';
import yum from '../images/menuItems/yum.jpeg';

export const HERO_IMAGE = heroImg;
export const MENU_HERO_IMAGE = menuHeroImg;
export const LOGO_IMAGE = logoImg;

export const PAGE_BANNERS = {
  reservations: heroImg,
  ourStory: menuHeroImg,
  gallery: creamcoffee,
  ourTeam: espresso,
  contact: heroImg,
  careers: menuHeroImg,
};

export const ITEM_IMAGES = {
  // All Day Breakfast
  'full-english-breakfast': eggworld,
  'hungry-mans-breakfast': eggworld,
  'all-american-breakfast': eggworld,
  'egg-world': yum,
  'spanish-omelette': yum,
  'spinach-mushroom-omelette': yum,
  'leek-beef-bacon-omelette': yum,
  'feta-basil-omelette': yum,
  'sundried-feta-omelette': yum,
  'original-pancakes': pancakes,
  'strawberry-blueberry-pancakes': pancakes,
  'chicken-pancakes': pancakes,
  'french-toast': toast,
  'savoury-french-toast': toast,
  'breakfast-quesadillas': chickenwrap,

  // Coffee & Hot Beverages
  'house-coffee': coffee,
  'americano': coffee,
  'flat-white': coffee,
  'caffe-latte': coffee,
  'latte-macchiato': coffee,
  'cappuccino': creamcoffee,
  'cortado': espresso,
  'espresso': espresso,
  'macchiato': espresso,
  'mocha': hotchocolate,
  'cookies-cream': creamcoffee,
  'pumpkin-spice-latte': creamcoffee,
  'spanish-latte': icecoffee,
  'ginger-cinnamon': tea,
  'caramel-cookie-latte': creamcoffee,

  // Sandwiches, Wraps & Quesadillas
  'grilled-chicken-sandwich': toast,
  'chicken-pesto': burger,
  'club-sandwich': toast,
  'french-toast-chicken': toast,
  'bbq-chicken-sandwich': burger,
  'texas-steak-sandwich': burger,
  'steak-cheese-sandwich': burger,
  'chicken-avocado-wrap': wrap,
  'chicken-fajita-wrap': anotherwrap,
  'sweet-chilli-wrap': anotherwrap,
  'steak-fajita-wrap': wrap,
  'chicken-fajita-quesadilla': chickenwrap,
  'bbq-chicken-pineapple-quesadilla': chickenwrap,
  'chicken-wings-platter': wings,
  'original-chicken-wings': friesandsauce,

  // Burgers
  'mighty-double-beef': burger2,
  'cheese-burger': burger2,
  'creamy-mushroom-burger': burger2,
  'hawaiian-burger': burger2,
  'famous-daves-burger': burger2,
  'korean-bbq-chicken-burger': chickenburger,
  'nashville-chicken-burger': hotchickenburger,
  'chicken-cheese-burger': chickenburger,
  'bbq-chicken-burger': hotchickenburger,
  'crispy-fish-burger': fishburger,
  'veggie-cheese-burger': burger,

  // Main Courses
  'swahili-chicken-curry': kukupaka,
  'kuku-dania': kukupaka2,
  'kuku-kienyeji': ugalichicken,
  'grilled-chicken-breast': chickenrice,
  'honey-garlic-chicken': honeygarlicchicken,
  'sweet-sour-chicken': honeygarlichickenrice,
  'sweet-spicy-thai-chicken': honeygarlicchicken,
  'honey-mustard-chicken': honeygarlichickenrice,
  'steak-medallions': ham,
  'pepper-mushroom-steak': ham,
  'beijing-beef': ugalinyamagreens,
  'beef-stroganoff': ham,
  'swahili-fish-curry': chickenrice,

  // Pasta & Comfort Food
  'chicken-mushroom-penne': pasta,
  'parmesan-chicken': aifunghipasta,
  'linguine-carbonara': pasta2,
  'salmon-pasta': spaghetti,
  'lasagne': pasta3,
  'chicken-arrabbiata': spaghetti,
  'chicken-cajun-linguine': chickenpasta,

  // Pizza
  'margherita': margherita,
  'bbq-chicken-pizza': pizza,
  'original-veg': eggveggie,
  'chicken-mushroom-pizza': kebabpizza,
  'chicken-hawaiian': pizza,
  'chicken-supreme': kebabpizza,
  'bbq-steak': pizza,
  'sweet-chilli-chicken-pizza': kebabpizza,

  // Fresh Juices & Cold Beverages
  'mango-passion': passionjuice,
  'punch-pineapple': passionjuice,
  'strawberry-lemonade': strawberryjuice,
  'watermelon': strawberryjuice,
  'watermelon-lime': strawberryjuice,
  'banana-mint-strawberry': strawberryjuice,
  'strawberry-mango-banana': strawberryjuice,
  'peanut-banana-smoothie': bananajuice,
  'mango-banana-passion': bananajuice,
  'oreo-milkshake': oreoshake,
  'chocolate-milkshake': oreoshake,
  'double-espresso-milkshake': icecoffee,
  'mocha-milkshake': icecoffee,
  'marrakesh-iced-tea': tea,
  'passion-iced-tea': passionjuice,
  'blueberry-iced-tea': strawberryjuice,
  'berry-karkade': strawberryjuice,

  // Bites & Sides
  'chips': friesandsauce,
  'masala-chips': friesandsauce,
  'cheesy-chips': friesandsauce,
  'sausages': eggworld,
  'toast': toast,
  'one-egg': yum,
  'home-fries': yum,
};

export const CATEGORY_FALLBACK_IMAGES = {
  'All Day Breakfast': eggworld,
  'Coffee & Hot Beverages': coffee,
  'Sandwiches, Wraps & Quesadillas': wrap,
  Burgers: burger2,
  'Main Courses': chickenrice,
  'Pasta & Comfort Food': pasta,
  Pizza: margherita,
  'Fresh Juices & Cold Beverages': passionjuice,
  'Bites & Sides': friesandsauce,
};

export function getMenuItemImage(item) {
  if (!item) return coffee;
  return ITEM_IMAGES[item.id] || CATEGORY_FALLBACK_IMAGES[item.category] || coffee;
}

export const GALLERY_MEDIA = {
  'gallery-1': {
    src: eggworld,
    caption: 'Warm, hearty breakfasts served from 6:00 AM until close.',
  },
  'gallery-2': {
    src: pancakes,
    caption: 'Fluffy stacks, golden toast and morning favourites.',
  },
  'gallery-3': {
    src: chickenpasta,
    caption: 'Handcrafted burgers, rich pastas and local Kenyan classics.',
  },
  'gallery-4': {
    src: creamcoffee,
    caption: 'Specialty espresso, lattes, fresh juices and milkshakes.',
  },
  'gallery-5': {
    src: menuHeroImg,
    caption: 'A bright, welcoming space to unwind, meet or work.',
  },
  'gallery-6': {
    src: heroImg,
    caption: 'Where Nairobi comes together over great food and stories.',
  },
};
