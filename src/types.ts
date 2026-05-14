export interface Product {
  id: string;
  name: string;
  price: string;
  category: 'Mirrors' | 'Lamps' | 'Wall decor' | 'Decorative accents' | 'Storage pieces' | 'Tables';
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  role?: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
}
