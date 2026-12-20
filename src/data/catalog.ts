import type {
  HeroSlide,
  LoyaltyPlan,
  ProductItem,
  SalonUnit,
  ServiceItem,
} from '../types';

export const BRAND_ASSETS = {
  horizontalLogo: '/assets/aistudio/1797710749805_769127c8.png',
  monogram: '/assets/aistudio/1797710755767_358a4fc2.png',
  favicon: '/assets/aistudio/1797710763708_016d5ccc.png',
  ogSalon: '/assets/aistudio/1797710771647_6bdf6067.png',
  heroBridal: '/src/assets/images/hero_bridal_luxury_1797717605228.jpg',
  heroMens: '/src/assets/images/hero_mens_grooming_1797717604057.jpg',
  serviceHair: '/src/assets/images/service_hair_styling_1797717604277.jpg',
  serviceManicure: '/src/assets/images/service_manicure_spa_1797717605089.jpg',
  serviceSkincare: '/src/assets/images/service_skincare_brows_1797717604487.jpg',
  serviceDepilacao: '/src/assets/images/service_depilacao_luxury_1797735865399.jpg',
  productLine: '/src/assets/images/product_space_beauty_line_1797717605319.jpg',
  preloaderStudio: '/src/assets/images/preloader_beauty_studio_1797738012190.jpg',
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'luxury-salon',
    eyebrow: {
      'pt-BR': 'Belém · Três endereços exclusivos',
      'en-US': 'Belém · Three exclusive locations',
      'es-ES': 'Belém · Tres sedes exclusivas',
      'fr-FR': 'Belém · Trois adresses exclusives',
    },
    title: {
      'pt-BR': 'A arte da alta beleza em um refúgio atemporal',
      'en-US': 'The art of haute beauty in a timeless sanctuary',
      'es-ES': 'El arte de la alta belleza en un refugio atemporal',
      'fr-FR': 'L’art de la haute beauté dans un refuge intemporel',
    },
    subtitle: {
      'pt-BR':
        'Curadoria sofisticada de cabelos, estética avançada e autocuidado para mulheres e homens.',
      'en-US':
        'A refined curation of hair artistry, advanced aesthetics, and self-care for women and men.',
      'es-ES':
        'Curaduría sofisticada de cabello, estética avanzada y autocuidado para mujeres y hombres.',
      'fr-FR':
        'Une sélection raffinée de coiffure, esthétique avancée et soins pour femmes et hommes.',
    },
    image: BRAND_ASSETS.ogSalon,
    objectPosition: '68% 42%',
  },
  {
    id: 'bridal-makeup',
    eyebrow: {
      'pt-BR': 'Editorial · Noivas & Alta Maquiagem',
      'en-US': 'Editorial · Bridal & Couture Makeup',
      'es-ES': 'Editorial · Novias & Alta Maquillaje',
      'fr-FR': 'Éditorial · Mariées & Maquillage Couture',
    },
    title: {
      'pt-BR': 'Cabelos esculturais, maquiagem luminosa e dia da noiva',
      'en-US': 'Sculpted hair, luminous makeup, and private bridal suites',
      'es-ES': 'Cabellos esculturales, maquillaje luminoso y día de la novia',
      'fr-FR': 'Coiffures sculpturales, maquillage lumineux et suites nuptiales',
    },
    subtitle: {
      'pt-BR':
        'Produções sob medida para celebrações inesquecíveis, com suíte reservada e atendimento dedicado.',
      'en-US':
        'Bespoke styling for unforgettable occasions, complete with private suites and dedicated artists.',
      'es-ES':
        'Producciones a medida para momentos inolvidables, con suite privada y atención dedicada.',
      'fr-FR':
        'Créations sur mesure pour des instants inoubliables, en suite privée avec artistes dédiés.',
    },
    image: BRAND_ASSETS.heroBridal,
    objectPosition: '50% 35%',
  },
  {
    id: 'aesthetics-men',
    eyebrow: {
      'pt-BR': 'Estética Avançada & Cuidado Masculino',
      'en-US': 'Advanced Aesthetics & Men’s Grooming',
      'es-ES': 'Estética Avanzada & Cuidado Masculino',
      'fr-FR': 'Esthétique Avancée & Soin Masculin',
    },
    title: {
      'pt-BR': 'Precisão estética e rituais executivos sob medida',
      'en-US': 'Precision aesthetics and tailored executive grooming rituals',
      'es-ES': 'Precisión estética y rituales ejecutivos a medida',
      'fr-FR': 'Précision esthétique et rituels exécutifs sur mesure',
    },
    subtitle: {
      'pt-BR':
        'Protocolos faciais de alta performance, corte clássico masculino e barboterapia em ambiente reservado.',
      'en-US':
        'High-performance facial protocols, classic tailoring cuts, and hot-towel beard rituals in privacy.',
      'es-ES':
        'Protocolos faciales de alto rendimiento, corte clásico masculino y barbería de autor.',
      'fr-FR':
        'Protocoles visage haute performance, coupes classiques et rituels barbe en toute discrétion.',
    },
    image: BRAND_ASSETS.heroMens,
    objectPosition: '58% 38%',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'cabelos',
    category: 'hair_makeup',
    name: {
      'pt-BR': 'Cabelos',
      'en-US': 'Hair Artistry',
      'es-ES': 'Cabellos',
      'fr-FR': 'Coiffure',
    },
    description: {
      'pt-BR': 'Corte autoral, coloração de precisão, mechas luminosas, escova modelada e terapia capilar.',
      'en-US': 'Signature cuts, precision color, luminous highlights, sculpted blowouts, and scalp therapy.',
      'es-ES': 'Corte de autor, coloración de precisión, mechas luminosas, brushing y terapia capilar.',
      'fr-FR': 'Coupe signature, coloration précise, balayage lumineux, brushing et soin du cuir chevelu.',
    },
    startingPrice: 120,
    durationMinutes: 60,
    image: { src: BRAND_ASSETS.serviceHair, objectPosition: '55% 40%', scale: 1.02 },
  },
  {
    id: 'maquiagem',
    category: 'hair_makeup',
    name: {
      'pt-BR': 'Maquiagem',
      'en-US': 'Makeup',
      'es-ES': 'Maquillaje',
      'fr-FR': 'Maquillage',
    },
    description: {
      'pt-BR': 'Pele radiante de longa duração para eventos sociais, editoriais, ensaios e festas de gala.',
      'en-US': 'Long-wear radiant complexion artistry for social events, editorials, and gala evenings.',
      'es-ES': 'Piel radiante de larga duración para eventos sociales, editoriales y galas.',
      'fr-FR': 'Teint lumineux longue tenue pour réceptions, shootings éditoriaux et soirées de gala.',
    },
    startingPrice: 180,
    durationMinutes: 60,
    image: { src: BRAND_ASSETS.heroBridal, objectPosition: '50% 42%', scale: 2.35 },
  },
  {
    id: 'manicure_pedicure',
    category: 'nails_spa',
    name: {
      'pt-BR': 'Manicure e Pedicure',
      'en-US': 'Manicure & Pedicure',
      'es-ES': 'Manicura y Pedicura',
      'fr-FR': 'Manucure & Pédicure',
    },
    description: {
      'pt-BR': 'Cutilagem refinada, esmaltação tradicional ou em gel e spa das mãos e pés com óleos botânicos.',
      'en-US': 'Precision cuticle care, classic or gel polish, and botanical oil hand and foot spa.',
      'es-ES': 'Cuticulado refinado, esmaltado clásico o en gel y spa de manos y pies con aceites botánicos.',
      'fr-FR': 'Soin précis des cuticules, vernis classique ou gel et spa des mains aux huiles botaniques.',
    },
    startingPrice: 75,
    durationMinutes: 50,
    image: { src: BRAND_ASSETS.serviceManicure, objectPosition: '36% 58%', scale: 1.04 },
  },
  {
    id: 'sobrancelha',
    category: 'aesthetics',
    name: {
      'pt-BR': 'Design de Sobrancelha',
      'en-US': 'Brow Architecture',
      'es-ES': 'Diseño de Cejas',
      'fr-FR': 'Architecture des Sourcils',
    },
    description: {
      'pt-BR': 'Visagismo personalizado, mapeamento simétrico, brow lamination e coloração sutil natural.',
      'en-US': 'Custom facial mapping, symmetrical sculpting, brow lamination, and natural tinting.',
      'es-ES': 'Visagismo personalizado, mapeo simétrico, brow lamination y tinte natural.',
      'fr-FR': 'Morpho-visagisme sur mesure, épilation symétrique, brow lift et teinture subtile.',
    },
    startingPrice: 65,
    durationMinutes: 35,
    image: { src: BRAND_ASSETS.serviceSkincare, objectPosition: '42% 35%', scale: 1.38 },
  },
  {
    id: 'estetica',
    category: 'aesthetics',
    name: {
      'pt-BR': 'Estética',
      'en-US': 'Aesthetics',
      'es-ES': 'Estética',
      'fr-FR': 'Esthétique',
    },
    description: {
      'pt-BR': 'Limpeza de pele profunda, revitalização facial, drenagem linfática e protocolos dermocosméticos.',
      'en-US': 'Deep facial cleansing, skin revitalization, lymphatic drainage, and clinical protocols.',
      'es-ES': 'Limpieza facial profunda, revitalización, drenaje linfático y protocolos dermocosméticos.',
      'fr-FR': 'Soin visage profond, revitalisation cutanée, drainage lymphatique et rituels experts.',
    },
    startingPrice: 190,
    durationMinutes: 75,
    image: { src: BRAND_ASSETS.serviceSkincare, objectPosition: '56% 52%', scale: 1.02 },
  },
  {
    id: 'depilacao',
    category: 'aesthetics',
    name: {
      'pt-BR': 'Depilação',
      'en-US': 'Waxing & Hair Removal',
      'es-ES': 'Depilación',
      'fr-FR': 'Épilation',
    },
    description: {
      'pt-BR': 'Técnicas delicadas com cera morna hipoalergênica, conforto térmico e finalização calmante.',
      'en-US': 'Gentle hypoallergenic warm-wax techniques with soothing post-treatment botanical care.',
      'es-ES': 'Técnicas delicadas con cera tibia hipoalergénica y acabado calmante botánico.',
      'fr-FR': 'Techniques douces à la cire tiède hypoallergénique et soin apaisant botanique.',
    },
    startingPrice: 55,
    durationMinutes: 30,
    image: { src: BRAND_ASSETS.serviceDepilacao, objectPosition: '50% 50%', scale: 1 },
  },
  {
    id: 'podologia',
    category: 'nails_spa',
    name: {
      'pt-BR': 'Podologia',
      'en-US': 'Podiatry Care',
      'es-ES': 'Podología',
      'fr-FR': 'Podologie',
    },
    description: {
      'pt-BR': 'Atendimento clínico preventivo com esterilização hospitalar, hidratação profunda e reflexologia.',
      'en-US': 'Preventive clinical foot care with medical-grade sterilization, hydration, and reflexology.',
      'es-ES': 'Atención clínica preventiva con esterilización hospitalaria, hidratación y reflexología.',
      'fr-FR': 'Soins cliniques préventifs des pieds avec stérilisation rigoureuse et réflexologie.',
    },
    startingPrice: 130,
    durationMinutes: 60,
    image: { src: BRAND_ASSETS.serviceManicure, objectPosition: '76% 62%', scale: 1.48 },
  },
  {
    id: 'noivas',
    category: 'signature',
    name: {
      'pt-BR': 'Noivas',
      'en-US': 'Bridal Suites',
      'es-ES': 'Novias',
      'fr-FR': 'Mariées',
    },
    description: {
      'pt-BR': 'Teste prévio de penteado e maquiagem, suíte exclusiva, recepção para madrinhas e assessoria completa.',
      'en-US': 'Pre-wedding hair and makeup trials, private suite access, bridal party styling, and champagne reception.',
      'es-ES': 'Pruebas previas de peinado y maquillaje, suite privada, atención para damas y asesoría completa.',
      'fr-FR': 'Essais coiffure et maquillage, suite privative, mise en beauté des invitées et accueil privilégié.',
    },
    startingPrice: 890,
    durationMinutes: 240,
    image: { src: BRAND_ASSETS.heroBridal, objectPosition: '54% 48%', scale: 1.06 },
  },
  {
    id: 'masculino',
    category: 'signature',
    name: {
      'pt-BR': 'Masculino',
      'en-US': 'Men’s Grooming',
      'es-ES': 'Masculino',
      'fr-FR': 'Homme',
    },
    description: {
      'pt-BR': 'Corte executivo, barboterapia com toalha quente, camuflagem de fios, estética facial e mãos masculinas.',
      'en-US': 'Executive haircuts, hot-towel beard rituals, subtle tone blending, facial care, and grooming.',
      'es-ES': 'Corte ejecutivo, barbería con toalla caliente, camuflaje sutil, estética facial y cuidado masculino.',
      'fr-FR': 'Coupe exécutive, rituel barbe serviette chaude, soin visage et manucure homme.',
    },
    startingPrice: 95,
    durationMinutes: 45,
    image: { src: BRAND_ASSETS.heroMens, objectPosition: '82% 40%', scale: 1.45 },
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'shampoo-velvet-gold',
    code: 'SB-01',
    name: {
      'pt-BR': 'Shampoo Reconstrução Velvet Gold',
      'en-US': 'Velvet Gold Reconstruction Shampoo',
      'es-ES': 'Champú Reconstrucción Velvet Gold',
      'fr-FR': 'Shampooing Reconstruction Velvet Gold',
    },
    category: {
      'pt-BR': 'Linha Capilar',
      'en-US': 'Hair Care',
      'es-ES': 'Línea Capilar',
      'fr-FR': 'Soin Capillaire',
    },
    volume: '300 ml',
    description: {
      'pt-BR': 'Limpeza nutritiva livre de sulfatos com aminoácidos da seda e óleo de argan prensado a frio.',
      'en-US': 'Sulfate-free nourishing cleanse enriched with silk amino acids and cold-pressed argan oil.',
      'es-ES': 'Limpieza nutritiva sin sulfatos con aminoácidos de seda y aceite de argán.',
      'fr-FR': 'Nettoyant nourrissant sans sulfates aux acides aminés de soie et huile d’argan.',
    },
    price: 139,
    image: { src: BRAND_ASSETS.productLine, objectPosition: '23% 47%', scale: 2.3 },
  },
  {
    id: 'condicionador-noir-silk',
    code: 'SB-02',
    name: {
      'pt-BR': 'Condicionador Selante Noir Silk',
      'en-US': 'Noir Silk Sealing Conditioner',
      'es-ES': 'Acondicionador Sellador Noir Silk',
      'fr-FR': 'Après-Shampooing Scellant Noir Silk',
    },
    category: {
      'pt-BR': 'Linha Capilar',
      'en-US': 'Hair Care',
      'es-ES': 'Línea Capilar',
      'fr-FR': 'Soin Capillaire',
    },
    volume: '250 ml',
    description: {
      'pt-BR': 'Selamento cuticular de alto brilho que controla o frizz e devolve maciez acetinada aos fios.',
      'en-US': 'High-gloss cuticle sealing formula that tames frizz and restores satin softness.',
      'es-ES': 'Sellado cuticular de alto brillo que controla el frizz y aporta suavidad satinada.',
      'fr-FR': 'Formule lissante haute brillance qui discipline les frisottis et adoucit la fibre.',
    },
    price: 149,
    image: { src: BRAND_ASSETS.productLine, objectPosition: '39% 52%', scale: 2.65 },
  },
  {
    id: 'serum-elixir-ambar',
    code: 'SB-03',
    name: {
      'pt-BR': 'Sérum Facial Elixir Âmbar',
      'en-US': 'Amber Elixir Facial Serum',
      'es-ES': 'Sérum Facial Elixir Ámbar',
      'fr-FR': 'Sérum Visage Élixir Ambre',
    },
    category: {
      'pt-BR': 'Skincare',
      'en-US': 'Skincare',
      'es-ES': 'Skincare',
      'fr-FR': 'Soin Visage',
    },
    volume: '30 ml',
    description: {
      'pt-BR': 'Concentrado iluminador com vitamina C estabilizada, ácido hialurônico e esqualano vegetal.',
      'en-US': 'Illuminating concentrate with stabilized vitamin C, hyaluronic acid, and plant squalane.',
      'es-ES': 'Concentrado iluminador con vitamina C estabilizada, ácido hialurónico y escualano.',
      'fr-FR': 'Concentré illuminateur à la vitamine C stabilisée, acide hyaluronique et squalane.',
    },
    price: 198,
    image: { src: BRAND_ASSETS.productLine, objectPosition: '50% 62%', scale: 2.75 },
  },
  {
    id: 'mascara-absoluta',
    code: 'SB-04',
    name: {
      'pt-BR': 'Máscara Nutritiva Absoluta',
      'en-US': 'Absolute Nutritive Mask',
      'es-ES': 'Mascarilla Nutritiva Absoluta',
      'fr-FR': 'Masque Nutritif Absolu',
    },
    category: {
      'pt-BR': 'Tratamento',
      'en-US': 'Treatment',
      'es-ES': 'Tratamiento',
      'fr-FR': 'Soin Intense',
    },
    volume: '200 g',
    description: {
      'pt-BR': 'Reposição lipídica intensa para cabelos quimicamente tratados, devolvendo força e balanço.',
      'en-US': 'Intensive lipid replenishment for treated hair, restoring strength and fluid movement.',
      'es-ES': 'Reposición lipídica intensa para cabellos tratados, devolviendo fuerza y movimiento.',
      'fr-FR': 'Recharge lipidique intense pour cheveux sensibilisés, force et souplesse retrouvées.',
    },
    price: 179,
    image: { src: BRAND_ASSETS.productLine, objectPosition: '66% 71%', scale: 2.85 },
  },
  {
    id: 'oleo-finalizador-botanico',
    code: 'SB-05',
    name: {
      'pt-BR': 'Óleo Finalizador Botânico Ouro',
      'en-US': 'Gold Botanical Finishing Oil',
      'es-ES': 'Aceite Finalizador Botánico Oro',
      'fr-FR': 'Huile de Finition Botanique Or',
    },
    category: {
      'pt-BR': 'Finalização',
      'en-US': 'Finishing',
      'es-ES': 'Finalización',
      'fr-FR': 'Finition',
    },
    volume: '60 ml',
    description: {
      'pt-BR': 'Proteção térmica até 230 °C com toque seco, brilho espelhado e fragrância amadeirada floral.',
      'en-US': 'Heat protection up to 230 °C with a dry-touch finish, mirror shine, and warm amber scent.',
      'es-ES': 'Protección térmica hasta 230 °C con tacto seco, brillo espejo y aroma ámbar floral.',
      'fr-FR': 'Protection thermique 230 °C au fini sec, brillance miroir et parfum ambré floral.',
    },
    price: 165,
    image: { src: BRAND_ASSETS.productLine, objectPosition: '82% 54%', scale: 2.65 },
  },
  {
    id: 'coffret-ritual-completo',
    code: 'SB-06',
    name: {
      'pt-BR': 'Coffret Ritual Space Beauty',
      'en-US': 'Space Beauty Complete Ritual Set',
      'es-ES': 'Coffret Ritual Space Beauty',
      'fr-FR': 'Coffret Rituel Space Beauty',
    },
    category: {
      'pt-BR': 'Coleção',
      'en-US': 'Collection',
      'es-ES': 'Colección',
      'fr-FR': 'Collection',
    },
    volume: {
      'pt-BR': '5 itens',
      'en-US': '5 pieces',
      'es-ES': '5 piezas',
      'fr-FR': '5 soins',
    },
    description: {
      'pt-BR': 'Experiência completa de cuidados em casa reunindo toda a linha autoral Space Beauty.',
      'en-US': 'The complete home ritual bringing together all five signature Space Beauty formulations.',
      'es-ES': 'La experiencia completa en casa reuniendo las cinco fórmulas exclusivas Space Beauty.',
      'fr-FR': 'Le rituel complet à domicile réunissant les cinq soins signature Space Beauty.',
    },
    price: 740,
    image: { src: BRAND_ASSETS.productLine, objectPosition: '50% 52%', scale: 1.0 },
  },
];

export const LOYALTY_PLANS: LoyaltyPlan[] = [
  {
    id: 'essencial',
    name: {
      'pt-BR': 'Clube Essencial',
      'en-US': 'Essential Club',
      'es-ES': 'Club Esencial',
      'fr-FR': 'Club Essentiel',
    },
    tagline: {
      'pt-BR': 'Para manter sua rotina impecável o mês inteiro.',
      'en-US': 'Keep your signature routine effortless every month.',
      'es-ES': 'Para mantener tu rutina impecable todo el mes.',
      'fr-FR': 'Pour préserver votre routine impeccable chaque mois.',
    },
    monthlyPrice: 289,
    featured: false,
    benefits: {
      'pt-BR': [
        '2 escovas modeladas ou 2 cortes executivos masculinos por mês',
        '2 sessões de manicure e pedicure',
        '10% de desconto em produtos da linha Space Beauty',
        'Agendamento prioritário nas 3 unidades',
      ],
      'en-US': [
        '2 sculpted blowouts or 2 executive men’s cuts per month',
        '2 manicure and pedicure sessions',
        '10% privilege on Space Beauty retail products',
        'Priority booking across all 3 locations',
      ],
      'es-ES': [
        '2 brushings modelados o 2 cortes ejecutivos al mes',
        '2 sesiones de manicura y pedicura',
        '10% de descuento en la línea Space Beauty',
        'Reserva prioritaria en las 3 sedes',
      ],
      'fr-FR': [
        '2 brushings ou 2 coupes exécutives homme par mois',
        '2 séances manucure et pédicure',
        '10 % de remise sur la ligne Space Beauty',
        'Réservation prioritaire dans les 3 salons',
      ],
    },
  },
  {
    id: 'lumiere',
    name: {
      'pt-BR': 'Clube Lumière',
      'en-US': 'Lumière Club',
      'es-ES': 'Club Lumière',
      'fr-FR': 'Club Lumière',
    },
    tagline: {
      'pt-BR': 'Nosso equilíbrio mais escolhido entre beleza e autocuidado.',
      'en-US': 'Our most requested balance of beauty and self-care.',
      'es-ES': 'Nuestro equilibrio más elegido entre belleza y autocuidado.',
      'fr-FR': 'Notre équilibre le plus apprécié entre beauté et bien-être.',
    },
    monthlyPrice: 549,
    featured: true,
    badge: {
      'pt-BR': 'Mais escolhido',
      'en-US': 'Most popular',
      'es-ES': 'Más elegido',
      'fr-FR': 'Le plus choisi',
    },
    benefits: {
      'pt-BR': [
        '4 escovas modeladas ou barboterapias ilimitadas no mês',
        '4 sessões de manicure e 2 de pedicure',
        '1 design de sobrancelha + 1 hidratação profunda',
        '15% de desconto em produtos e estética avançada',
        'Atendimento exclusivo com concierge dedicado',
      ],
      'en-US': [
        '4 sculpted blowouts or unlimited beard rituals monthly',
        '4 manicure and 2 pedicure sessions',
        '1 brow sculpting + 1 deep hair ritual',
        '15% privilege on products and aesthetics',
        'Dedicated concierge scheduling access',
      ],
      'es-ES': [
        '4 brushings modelados o barbería ilimitada mensual',
        '4 sesiones de manicura y 2 de pedicura',
        '1 diseño de cejas + 1 hidratación profunda',
        '15% de descuento en productos y estética',
        'Atención preferencial con concierge dedicado',
      ],
      'fr-FR': [
        '4 brushings ou rituels barbe illimités chaque mois',
        '4 manucures et 2 pédicures',
        '1 architecture des sourcils + 1 soin profond',
        '15 % de remise sur les produits et l’esthétique',
        'Accès dédié avec concierge personnel',
      ],
    },
  },
  {
    id: 'prive',
    name: {
      'pt-BR': 'Clube Privé',
      'en-US': 'Privé Club',
      'es-ES': 'Club Privé',
      'fr-FR': 'Club Privé',
    },
    tagline: {
      'pt-BR': 'Experiência irrestrita com mimos e benefícios VIP.',
      'en-US': 'Unrestricted luxury with private perks and VIP care.',
      'es-ES': 'Experiencia irrestricta con beneficios VIP exclusivos.',
      'fr-FR': 'Une expérience privilégiée avec avantages VIP exclusifs.',
    },
    monthlyPrice: 920,
    featured: false,
    benefits: {
      'pt-BR': [
        'Escovas ou cuidados masculinos sob demanda o mês inteiro',
        '1 protocolo facial de estética ou podologia clínica',
        '1 maquiagem social ou produção express por mês',
        '20% de desconto na loja e serviços avulsos',
        '1 voucher mensal para convidado especial',
      ],
      'en-US': [
        'On-demand blowouts or men’s grooming all month long',
        '1 clinical facial protocol or podiatry session',
        '1 social makeup or express styling session monthly',
        '20% privilege on retail and add-on services',
        '1 complimentary guest voucher every month',
      ],
      'es-ES': [
        'Brushings o cuidado masculino a demanda todo el mes',
        '1 protocolo facial estético o podología clínica',
        '1 maquillaje social o styling exprés mensual',
        '20% de descuento en tienda y servicios extra',
        '1 pase mensual para un invitado especial',
      ],
      'fr-FR': [
        'Brushings ou soin masculin à la demande tout le mois',
        '1 protocole visage esthétique ou podologie clinique',
        '1 maquillage soirée ou coiffage express mensuel',
        '20 % de remise sur la boutique et extras',
        '1 invitation mensuelle pour un proche',
      ],
    },
  },
];

export const SALON_UNITS: SalonUnit[] = [
  {
    id: 'metropole',
    name: 'Shopping Metrópole',
    floor: {
      'pt-BR': 'Piso L2 · Ala Ouro',
      'en-US': 'Level L2 · Gold Wing',
      'es-ES': 'Piso L2 · Ala Oro',
      'fr-FR': 'Niveau L2 · Aile Or',
    },
    address: 'Rod. BR-316, km 4 — Coqueiro',
    neighborhood: 'Ananindeua / Região Metropolitana de Belém',
    hours: {
      'pt-BR': 'Seg a Sáb: 10h às 22h',
      'en-US': 'Mon–Sat: 10:00 AM – 10:00 PM',
      'es-ES': 'Lun a Sáb: 10:00 a 22:00',
      'fr-FR': 'Lun–Sam : 10h à 22h',
    },
    sundayHours: {
      'pt-BR': 'Dom e Feriados: 14h às 20h',
      'en-US': 'Sun & Holidays: 2:00 PM – 8:00 PM',
      'es-ES': 'Dom y Festivos: 14:00 a 20:00',
      'fr-FR': 'Dim et Fériés : 14h à 20h',
    },
    phone: '+55 91 99615-6672',
  },
  {
    id: 'grao_para',
    name: 'Shopping Grão-Pará',
    floor: {
      'pt-BR': 'Piso Térreo · Próximo ao Hall Principal',
      'en-US': 'Ground Floor · Near Main Hall',
      'es-ES': 'Planta Baja · Cerca del Hall Principal',
      'fr-FR': 'Rez-de-chaussée · Hall Principal',
    },
    address: 'Av. Centenário, 1052 — Val-de-Cans',
    neighborhood: 'Belém · PA',
    hours: {
      'pt-BR': 'Seg a Sáb: 10h às 22h',
      'en-US': 'Mon–Sat: 10:00 AM – 10:00 PM',
      'es-ES': 'Lun a Sáb: 10:00 a 22:00',
      'fr-FR': 'Lun–Sam : 10h à 22h',
    },
    sundayHours: {
      'pt-BR': 'Dom e Feriados: 11h às 21h',
      'en-US': 'Sun & Holidays: 11:00 AM – 9:00 PM',
      'es-ES': 'Dom y Festivos: 11:00 a 21:00',
      'fr-FR': 'Dim et Fériés : 11h à 21h',
    },
    phone: '+55 91 99615-6672',
  },
  {
    id: 'boulevard',
    name: 'Shopping Boulevard',
    floor: {
      'pt-BR': 'Piso 2 · Corredor Premium',
      'en-US': 'Level 2 · Premium Corridor',
      'es-ES': 'Piso 2 · Corredor Premium',
      'fr-FR': 'Niveau 2 · Galerie Premium',
    },
    address: 'Av. Visconde de Souza Franco, 776 — Reduto',
    neighborhood: 'Belém · PA',
    hours: {
      'pt-BR': 'Seg a Sáb: 10h às 22h',
      'en-US': 'Mon–Sat: 10:00 AM – 10:00 PM',
      'es-ES': 'Lun a Sáb: 10:00 a 22:00',
      'fr-FR': 'Lun–Sam : 10h à 22h',
    },
    sundayHours: {
      'pt-BR': 'Dom e Feriados: 14h às 20h',
      'en-US': 'Sun & Holidays: 2:00 PM – 8:00 PM',
      'es-ES': 'Dom y Festivos: 14:00 a 20:00',
      'fr-FR': 'Dim et Fériés : 14h à 20h',
    },
    phone: '+55 91 99615-6672',
  },
];

export const AVAILABLE_TIME_SLOTS = [
  '10:00',
  '11:00',
  '12:30',
  '14:00',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
  '20:30',
];
