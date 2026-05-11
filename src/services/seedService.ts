import { collection, getDocs, setDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';

const INITIAL_PRODUCTS: Partial<Product>[] = [
  {
    name: "Ar Condicionado Split HQ Inverter 12.000 BTU",
    price: 1569.00,
    originalPrice: 2307.35,
    discount: 32,
    imageUrl: "https://images.unsplash.com/photo-1631541490218-12965313936a?auto=format&fit=crop&q=80&w=400",
    category: "Eletrodomésticos",
    salesCount: 10000,
    rating: 4.8,
    isFlashDeal: true,
    isBestSeller: true,
    affiliateUrl: "#"
  },
  {
    name: "Robô Aspirador Inteligente",
    price: 42.99,
    originalPrice: 84.29,
    discount: 49,
    imageUrl: "https://images.unsplash.com/photo-1590481284587-4aa79685a722?auto=format&fit=crop&q=80&w=400",
    category: "Utilidades Domésticas",
    salesCount: 8000,
    rating: 4.5,
    isFlashDeal: true,
    isBestSeller: true,
    affiliateUrl: "#"
  },
  {
    name: "Fita Nano Gel",
    price: 7.80,
    originalPrice: 9.75,
    discount: 20,
    imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400",
    category: "Organização",
    salesCount: 100000,
    rating: 4.7,
    isFlashDeal: true,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Panela de Pressão Elétrica Electrolux 6L",
    price: 487.51,
    originalPrice: 826.28,
    discount: 41,
    imageUrl: "https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?auto=format&fit=crop&q=80&w=400",
    category: "Utilidades Domésticas",
    salesCount: 4000,
    rating: 4.9,
    isFlashDeal: true,
    isBestSeller: true,
    affiliateUrl: "#"
  },
  {
    name: "Geladeira Frost Free Inverter 426L",
    price: 3399.01,
    originalPrice: 5482.27,
    discount: 38,
    imageUrl: "https://images.unsplash.com/photo-1571175432248-ef224c32d43e?auto=format&fit=crop&q=80&w=400",
    category: "Eletrodomésticos",
    salesCount: 2000,
    rating: 4.8,
    isFlashDeal: false,
    isBestSeller: true,
    affiliateUrl: "#"
  },
  {
    name: "Conjunto Mesa de Jantar com 4 Cadeiras",
    price: 590.00,
    originalPrice: 799.00,
    discount: 26,
    imageUrl: "https://images.unsplash.com/photo-1617806118233-f8e187c42b94?auto=format&fit=crop&q=80&w=400",
    category: "Móveis",
    salesCount: 7000,
    rating: 4.4,
    isFlashDeal: false,
    isBestSeller: false,
    affiliateUrl: "https://shopee.com.br/Conjunto-Mesa-com-4-Cadeiras-Milano-Poliman-M%C3%B3veis"
  },
  {
    name: "Caixas Organizadoras Dobráveis",
    price: 19.99,
    originalPrice: 29.84,
    discount: 33,
    imageUrl: "https://images.unsplash.com/photo-1594404322491-59463954f592?auto=format&fit=crop&q=80&w=400",
    category: "Organização",
    salesCount: 4000,
    rating: 4.6,
    isFlashDeal: true,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Coberdrom Sherpa Queen",
    price: 104.36,
    originalPrice: 217.42,
    discount: 52,
    imageUrl: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=400",
    category: "Cama, Mesa e Banho",
    salesCount: 1000,
    rating: 4.7,
    isFlashDeal: false,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Bolsa Feminina Crossbody",
    price: 81.70,
    originalPrice: 302.59,
    discount: 73,
    imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400",
    category: "Moda Feminina",
    salesCount: 496,
    rating: 4.8,
    isFlashDeal: true,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Carrinho de Bebê Rosa",
    price: 464.84,
    originalPrice: 693.79,
    discount: 33,
    imageUrl: "https://images.unsplash.com/photo-1591011111306-0371302829ec?auto=format&fit=crop&q=80&w=400",
    category: "Utilidades Domésticas",
    salesCount: 877,
    rating: 4.9,
    isFlashDeal: false,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Kit Rosas Artificiais Decorativas",
    price: 33.93,
    originalPrice: 44.06,
    discount: 23,
    imageUrl: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400",
    category: "Decoração",
    salesCount: 5000,
    rating: 4.6,
    isFlashDeal: false,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Base Amaciante Concentrada",
    price: 25.90,
    originalPrice: 32.78,
    discount: 21,
    imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
    category: "Limpeza",
    salesCount: 10000,
    rating: 4.9,
    isFlashDeal: false,
    isBestSeller: true,
    affiliateUrl: "#"
  },
  {
    name: "Kit Pano de Limpeza Metálico",
    price: 13.75,
    originalPrice: 21.82,
    discount: 37,
    imageUrl: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=400",
    category: "Utilidades Domésticas",
    salesCount: 4000,
    rating: 4.5,
    isFlashDeal: false,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Touca Mágica de Microfibra",
    price: 9.99,
    originalPrice: 15.00,
    discount: 33,
    imageUrl: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=400",
    category: "Beleza",
    salesCount: 10000,
    rating: 4.7,
    isFlashDeal: true,
    isBestSeller: false,
    affiliateUrl: "#"
  },
  {
    name: "Miniatura Toyota Hilux 2021",
    price: 35.99,
    originalPrice: 49.98,
    discount: 28,
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400",
    category: "Brinquedos",
    salesCount: 4000,
    rating: 4.8,
    isFlashDeal: false,
    isBestSeller: false,
    affiliateUrl: "#"
  }
];

export async function seedProducts() {
  const productsRef = collection(db, 'products');
  try {
    const snapshot = await getDocs(productsRef);

    if (snapshot.empty) {
      console.log('Seeding products...');
      for (const prod of INITIAL_PRODUCTS) {
        const id = prod.name?.toLowerCase().replace(/\s+/g, '-');
        if (id) {
          try {
            await setDoc(doc(db, 'products', id), {
              ...prod,
              id,
              updatedAt: Date.now()
            });
          } catch (writeError) {
            console.warn('Seeding failed for product:', id, writeError);
          }
        }
      }
    }
  } catch (error) {
    console.error('Error checking products collection:', error);
  }
}
