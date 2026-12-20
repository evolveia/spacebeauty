import type {
  BookingFormValues,
  CartItem,
  ContactFormValues,
  Locale,
  ProductItem,
  SalonUnit,
  ServiceId,
  ServiceItem,
} from '../types';

export const SPACE_BEAUTY_WHATSAPP = '5591996156672';
export const SPACE_BEAUTY_PHONE_DISPLAY = '+55 91 99615-6672';
export const SPACE_BEAUTY_EMAIL = 'atendimento@spacebeauty.com.br';

const CURRENCY_LOCALES: Record<Locale, string> = {
  'pt-BR': 'pt-BR',
  'en-US': 'en-US',
  'es-ES': 'es-ES',
  'fr-FR': 'fr-FR',
};

export function formatCurrency(value: number, locale: Locale): string {
  return new Intl.NumberFormat(CURRENCY_LOCALES[locale], {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPhoneMask(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function isValidWhatsApp(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SPACE_BEAUTY_WHATSAPP}?text=${encoded}`;
}

export function calculateCartSummary(
  cart: CartItem[],
  products: ProductItem[],
): { items: Array<{ product: ProductItem; quantity: number; lineTotal: number }>; itemCount: number; subtotal: number } {
  const productMap = new Map<string, ProductItem>(products.map((p) => [p.id, p]));
  const items: Array<{ product: ProductItem; quantity: number; lineTotal: number }> = [];
  let itemCount = 0;
  let subtotal = 0;

  for (const entry of cart) {
    if (entry.quantity <= 0) continue;
    const product = productMap.get(entry.productId);
    if (!product) continue;
    const lineTotal = product.price * entry.quantity;
    items.push({ product, quantity: entry.quantity, lineTotal });
    itemCount += entry.quantity;
    subtotal += lineTotal;
  }

  return { items, itemCount, subtotal };
}

export function calculateBookingTotal(
  serviceIds: ServiceId[],
  services: ServiceItem[],
): { selected: ServiceItem[]; totalPrice: number; totalDuration: number } {
  const idSet = new Set(serviceIds);
  const selected = services.filter((service) => idSet.has(service.id));
  const totalPrice = selected.reduce((acc, s) => acc + s.startingPrice, 0);
  const totalDuration = selected.reduce((acc, s) => acc + s.durationMinutes, 0);
  return { selected, totalPrice, totalDuration };
}

export function formatBookingWhatsAppMessage(
  values: BookingFormValues,
  services: ServiceItem[],
  units: SalonUnit[],
  locale: Locale,
): string {
  const { selected, totalPrice, totalDuration } = calculateBookingTotal(values.serviceIds, services);
  const unitName = units.find((u) => u.id === values.unitId)?.name ?? values.unitId;
  const serviceLines = selected.map(
    (s) => `• ${s.name[locale]} (${formatCurrency(s.startingPrice, locale)})`,
  );

  const headings: Record<Locale, {
    title: string;
    name: string;
    whatsapp: string;
    unit: string;
    date: string;
    time: string;
    services: string;
    duration: string;
    estimate: string;
    notes: string;
    min: string;
  }> = {
    'pt-BR': {
      title: 'Olá, Space Beauty! Gostaria de solicitar um agendamento:',
      name: 'Cliente',
      whatsapp: 'WhatsApp',
      unit: 'Unidade',
      date: 'Data desejada',
      time: 'Horário',
      services: 'Serviços selecionados',
      duration: 'Duração estimada',
      estimate: 'Estimativa a partir de',
      notes: 'Observações',
      min: 'min',
    },
    'en-US': {
      title: 'Hello, Space Beauty! I would like to request an appointment:',
      name: 'Client',
      whatsapp: 'WhatsApp',
      unit: 'Location',
      date: 'Preferred date',
      time: 'Time',
      services: 'Selected services',
      duration: 'Estimated duration',
      estimate: 'Estimated starting from',
      notes: 'Notes',
      min: 'min',
    },
    'es-ES': {
      title: '¡Hola, Space Beauty! Me gustaría solicitar una cita:',
      name: 'Cliente',
      whatsapp: 'WhatsApp',
      unit: 'Sucursal',
      date: 'Fecha deseada',
      time: 'Horario',
      services: 'Servicios seleccionados',
      duration: 'Duración estimada',
      estimate: 'Estimación desde',
      notes: 'Observaciones',
      min: 'min',
    },
    'fr-FR': {
      title: 'Bonjour, Space Beauty ! Je souhaite demander un rendez-vous :',
      name: 'Client(e)',
      whatsapp: 'WhatsApp',
      unit: 'Salon',
      date: 'Date souhaitée',
      time: 'Horaire',
      services: 'Prestations choisies',
      duration: 'Durée estimée',
      estimate: 'Estimation à partir de',
      notes: 'Remarques',
      min: 'min',
    },
  };

  const h = headings[locale];
  const lines = [
    h.title,
    '',
    `${h.name}: ${values.clientName.trim()}`,
    `${h.whatsapp}: ${values.whatsapp.trim()}`,
    `${h.unit}: ${unitName}`,
    `${h.date}: ${values.date}`,
    `${h.time}: ${values.time}`,
    '',
    `${h.services}:`,
    ...serviceLines,
    '',
    `${h.duration}: ~${totalDuration} ${h.min}`,
    `${h.estimate}: ${formatCurrency(totalPrice, locale)}`,
  ];

  if (values.notes?.trim()) {
    lines.push(`${h.notes}: ${values.notes.trim()}`);
  }

  return lines.join('\n');
}

export function formatCheckoutWhatsAppMessage(
  cart: CartItem[],
  products: ProductItem[],
  customer: { name: string; whatsapp: string; unitName: string; fulfillment: 'pickup' | 'delivery' },
  locale: Locale,
): string {
  const { items, subtotal } = calculateCartSummary(cart, products);

  const headings: Record<Locale, {
    title: string;
    name: string;
    whatsapp: string;
    mode: string;
    pickup: string;
    delivery: string;
    unit: string;
    items: string;
    total: string;
  }> = {
    'pt-BR': {
      title: 'Olá, Space Beauty! Gostaria de finalizar meu pedido da loja:',
      name: 'Cliente',
      whatsapp: 'WhatsApp',
      mode: 'Modalidade',
      pickup: 'Retirada na unidade',
      delivery: 'Entrega (consultar taxa)',
      unit: 'Unidade de referência',
      items: 'Itens do pedido',
      total: 'Subtotal estimado',
    },
    'en-US': {
      title: 'Hello, Space Beauty! I would like to complete my store order:',
      name: 'Client',
      whatsapp: 'WhatsApp',
      mode: 'Fulfillment',
      pickup: 'In-salon pickup',
      delivery: 'Delivery (fee confirmed on WhatsApp)',
      unit: 'Preferred location',
      items: 'Order items',
      total: 'Estimated subtotal',
    },
    'es-ES': {
      title: '¡Hola, Space Beauty! Deseo finalizar mi pedido de la tienda:',
      name: 'Cliente',
      whatsapp: 'WhatsApp',
      mode: 'Modalidad',
      pickup: 'Recogida en sucursal',
      delivery: 'Envío (consultar tarifa)',
      unit: 'Sucursal de referencia',
      items: 'Artículos del pedido',
      total: 'Subtotal estimado',
    },
    'fr-FR': {
      title: 'Bonjour, Space Beauty ! Je souhaite finaliser ma commande boutique :',
      name: 'Client(e)',
      whatsapp: 'WhatsApp',
      mode: 'Mode de réception',
      pickup: 'Retrait au salon',
      delivery: 'Livraison (tarif confirmé sur WhatsApp)',
      unit: 'Salon de référence',
      items: 'Articles commandés',
      total: 'Sous-total estimé',
    },
  };

  const h = headings[locale];
  const itemLines = items.map((entry) => {
    const vol =
      typeof entry.product.volume === 'string'
        ? entry.product.volume
        : entry.product.volume[locale];
    return `• ${entry.quantity}× ${entry.product.name[locale]} (${vol}) — ${formatCurrency(entry.lineTotal, locale)}`;
  });

  return [
    h.title,
    '',
    `${h.name}: ${customer.name.trim()}`,
    `${h.whatsapp}: ${customer.whatsapp.trim()}`,
    `${h.mode}: ${customer.fulfillment === 'pickup' ? h.pickup : h.delivery}`,
    `${h.unit}: ${customer.unitName}`,
    '',
    `${h.items}:`,
    ...itemLines,
    '',
    `${h.total}: ${formatCurrency(subtotal, locale)}`,
  ].join('\n');
}

export function formatLoyaltyWhatsAppMessage(
  planName: string,
  monthlyPrice: number,
  locale: Locale,
): string {
  const priceLabel = formatCurrency(monthlyPrice, locale);
  const messages: Record<Locale, string> = {
    'pt-BR': `Olá, Space Beauty! Tenho interesse em assinar o pacote de fidelidade *${planName}* (${priceLabel}/mês). Poderiam me enviar os detalhes para adesão?`,
    'en-US': `Hello, Space Beauty! I am interested in joining the *${planName}* loyalty membership (${priceLabel}/month). Could you share the enrollment details?`,
    'es-ES': `¡Hola, Space Beauty! Tengo interés en suscribirme al plan de fidelidad *${planName}* (${priceLabel}/mes). ¿Podrían enviarme los detalles de adhesión?`,
    'fr-FR': `Bonjour, Space Beauty ! Je souhaite souscrire à l'abonnement fidélité *${planName}* (${priceLabel}/mois). Pouvez-vous me transmettre les modalités ?`,
  };
  return messages[locale];
}

export function formatContactWhatsAppMessage(
  values: ContactFormValues,
  locale: Locale,
): string {
  const labels: Record<Locale, {
    title: string;
    name: string;
    email: string;
    whatsapp: string;
    subject: string;
    service: string;
    message: string;
  }> = {
    'pt-BR': {
      title: 'Olá, Space Beauty! Nova mensagem pelo formulário do site:',
      name: 'Nome',
      email: 'E-mail',
      whatsapp: 'WhatsApp',
      subject: 'Assunto',
      service: 'Serviço / Interesse',
      message: 'Mensagem',
    },
    'en-US': {
      title: 'Hello, Space Beauty! New inquiry from the website contact form:',
      name: 'Name',
      email: 'Email',
      whatsapp: 'WhatsApp',
      subject: 'Subject',
      service: 'Service / Interest',
      message: 'Message',
    },
    'es-ES': {
      title: '¡Hola, Space Beauty! Nuevo mensaje desde el formulario web:',
      name: 'Nombre',
      email: 'Correo electrónico',
      whatsapp: 'WhatsApp',
      subject: 'Asunto',
      service: 'Servicio / Interés',
      message: 'Mensaje',
    },
    'fr-FR': {
      title: 'Bonjour, Space Beauty ! Nouveau message depuis le formulaire du site :',
      name: 'Nom',
      email: 'E-mail',
      whatsapp: 'WhatsApp',
      subject: 'Objet',
      service: 'Prestation / Intérêt',
      message: 'Message',
    },
  };

  const l = labels[locale];
  return [
    l.title,
    '',
    `${l.name}: ${values.name.trim()}`,
    `${l.email}: ${values.email.trim()}`,
    `${l.whatsapp}: ${values.whatsapp.trim()}`,
    `${l.subject}: ${values.subject.trim()}`,
    `${l.service}: ${values.service.trim()}`,
    `${l.message}: ${values.message.trim()}`,
  ].join('\n');
}

export function validateBookingForm(values: BookingFormValues): Partial<Record<keyof BookingFormValues, string>> {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};
  if (!values.serviceIds.length) errors.serviceIds = 'services';
  if (!values.unitId) errors.unitId = 'unit';
  if (!values.date) errors.date = 'date';
  if (!values.time) errors.time = 'time';
  if (values.clientName.trim().length < 2) errors.clientName = 'name';
  if (!isValidWhatsApp(values.whatsapp)) errors.whatsapp = 'whatsapp';
  return errors;
}

export function validateContactForm(values: ContactFormValues): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (values.name.trim().length < 2) errors.name = 'name';
  if (!isValidEmail(values.email)) errors.email = 'email';
  if (!isValidWhatsApp(values.whatsapp)) errors.whatsapp = 'whatsapp';
  if (values.subject.trim().length < 2) errors.subject = 'subject';
  if (!values.service.trim()) errors.service = 'service';
  if (values.message.trim().length < 6) errors.message = 'message';
  return errors;
}
