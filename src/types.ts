export type Locale = 'pt-BR' | 'en-US' | 'es-ES' | 'fr-FR';

export type LocalizedText = Record<Locale, string>;

export type ServiceCategory = 'all' | 'hair_makeup' | 'nails_spa' | 'aesthetics' | 'signature';

export type ServiceId =
  | 'cabelos'
  | 'maquiagem'
  | 'manicure_pedicure'
  | 'sobrancelha'
  | 'estetica'
  | 'depilacao'
  | 'podologia'
  | 'noivas'
  | 'masculino';

export type UnitId = 'metropole' | 'grao_para' | 'boulevard';

export interface MediaCrop {
  src: string;
  objectPosition: string;
  scale?: number;
}

export interface ServiceItem {
  id: ServiceId;
  category: Exclude<ServiceCategory, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  startingPrice: number;
  durationMinutes: number;
  image: MediaCrop;
}

export interface ProductItem {
  id: string;
  code: string;
  name: LocalizedText;
  category: LocalizedText;
  volume: string | LocalizedText;
  description: LocalizedText;
  price: number;
  image: MediaCrop;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface LoyaltyPlan {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  monthlyPrice: number;
  featured: boolean;
  badge?: LocalizedText;
  benefits: Record<Locale, string[]>;
}

export interface SalonUnit {
  id: UnitId;
  name: string;
  floor: LocalizedText;
  address: string;
  neighborhood: string;
  hours: LocalizedText;
  sundayHours: LocalizedText;
  phone: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  objectPosition: string;
}

export interface TransformationItem {
  id: string;
  serviceId: ServiceId;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  durationMinutes: number;
  beforeImage: string;
  afterImage: string;
}

export interface ChatAttachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  previewUrl?: string;
}

export type ChatMode = 'assistant' | 'guided';

export type ChatStep =
  | 'greeting'
  | 'ask_name'
  | 'select_services'
  | 'additional_info'
  | 'summary';

export interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
  attachments?: ChatAttachment[];
  suggestedServiceIds?: ServiceId[];
}

export interface ChatSessionState {
  step: ChatStep;
  clientName: string;
  selectedServices: ServiceId[];
  additionalInfo: string;
  attachments: ChatAttachment[];
  messages: ChatMessage[];
}

export interface BookingFormValues {
  serviceIds: ServiceId[];
  unitId: UnitId;
  date: string;
  time: string;
  clientName: string;
  whatsapp: string;
  notes?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  whatsapp: string;
  subject: string;
  service: string;
  message: string;
}
