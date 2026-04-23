import { 
  Sparkles, 
  Umbrella, 
  Wind, 
  Sun, 
  Heart, 
  Droplets,
  Layers,
  Scissors
} from 'lucide-react';
import { ReactNode } from 'react';

export interface StyleCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  tips: string[];
}

export interface FabricInfo {
  id: string;
  name: string;
  characteristics: string;
  icon: ReactNode;
  careInstructions: {
    washing: string;
    drying: string;
    ironing: string;
  };
}

export const HIJAB_STYLES: StyleCategory[] = [
  {
    id: 'turban',
    name: 'Turban Style',
    description: 'A modern, clean look that focuses on the wrap around the head, leaving the neck exposed. Perfect for formal events or showing off statement earrings.',
    image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?q=80&w=800&auto=format&fit=crop',
    tips: ['Use a high-quality underscarf', 'Secure with discreet pins', 'Ideal for oval and heart face shapes']
  },
  {
    id: 'pashmina',
    name: 'Pashmina Wrap',
    description: 'The classic, elegant drape using long rectangular scarves. It offers versatility and modest coverage with a graceful flow.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    tips: ['Keep one side longer than the other', 'Drape the longer side over the opposite shoulder', 'Great for colder months']
  },
  {
    id: 'square',
    name: 'Square (Bawal)',
    description: 'A traditional style that is structured and neat. Often folded into a triangle before wrapping.',
    image: 'https://images.unsplash.com/photo-1549439602-43ebcb232811?q=80&w=800&auto=format&fit=crop',
    tips: ['Iron the fold for a sharp look', 'Use magnetic pins to avoid fabric damage', 'Best for casual outings']
  },
  {
    id: 'shawl',
    name: 'Flowy Shawl',
    description: 'Soft, airy fabrics like chiffon or georgette draped loosely for a contemporary, feminine aesthetic.',
    image: 'https://images.unsplash.com/photo-1621346061329-847e30737a2f?q=80&w=800&auto=format&fit=crop',
    tips: ['Use a cotton underscarf to prevent slipping', 'Layer for extra volume', 'Perfect for daily wear']
  }
];

export const FABRIC_CARE: FabricInfo[] = [
  {
    id: 'silk',
    name: 'Silk',
    characteristics: 'Luxurious, delicate, and has a beautiful sheen. Extremely sensitive to heat and friction.',
    icon: <Sparkles className="w-5 h-5" />,
    careInstructions: {
      washing: 'Hand wash in cold water with silk-specific detergent. Never wring.',
      drying: 'Lay flat on a clean towel in the shade. Avoid direct sunlight.',
      ironing: 'Use the lowest silk setting. Iron on the reverse side while slightly damp.'
    }
  },
  {
    id: 'chiffon',
    name: 'Chiffon',
    characteristics: 'Sheer, lightweight, and prone to snagging. Highly breathable but slippery.',
    icon: <Wind className="w-5 h-5" />,
    careInstructions: {
      washing: 'Gentle hand wash. If using a machine, use a mesh laundry bag.',
      drying: 'Hung dry out of direct sunlight to prevent color fading.',
      ironing: 'Very low heat or steam. Use a pressing cloth to avoid burn marks.'
    }
  },
  {
    id: 'cotton',
    name: 'Cotton / Jersey',
    characteristics: 'Durable, absorbent, and comfortable. Prone to shrinking and wrinkling but very easy to style.',
    icon: <Layers className="w-5 h-5" />,
    careInstructions: {
      washing: 'Machine washable in cool water. Wash with similar colors.',
      drying: 'Tumble dry on low or air dry. Reshape while damp.',
      ironing: 'Medium to high heat. Steam is helpful for jersey fabrics.'
    }
  }
];
