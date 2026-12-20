import type { Locale, ServiceCategory } from '../types';

export interface LocaleOption {
  code: Locale;
  flag: string;
  shortLabel: string;
  label: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'pt-BR', flag: '🇧🇷', shortLabel: 'PT', label: 'Português (Brasil)' },
  { code: 'en-US', flag: '🇺🇸', shortLabel: 'EN', label: 'English (US)' },
  { code: 'es-ES', flag: '🇪🇸', shortLabel: 'ES', label: 'Español' },
  { code: 'fr-FR', flag: '🇫🇷', shortLabel: 'FR', label: 'Français' },
];

export interface TranslationDictionary {
  metaTitle: string;
  loadingText: string;
  nav: {
    services: string;
    shop: string;
    loyalty: string;
    booking: string;
    contact: string;
    cart: string;
    bookCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    primaryCta: string;
    secondaryCta: string;
    prevSlide: string;
    nextSlide: string;
    goToSlide: (index: number) => string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    startingFrom: string;
    minutesUnit: string;
    bookButton: string;
    filters: Record<ServiceCategory, string>;
  };
  transformations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    bookButton: string;
    sliderAriaLabel: (title: string) => string;
  };
  parallaxBandOne: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  shop: {
    eyebrow: string;
    title: string;
    subtitle: string;
    buyButton: string;
    addedFeedback: string;
    openCart: string;
    cartTitle: string;
    emptyCart: string;
    continueShopping: string;
    subtotal: string;
    fulfillmentLabel: string;
    pickup: string;
    delivery: string;
    unitLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    checkoutButton: string;
    validationError: string;
    removeItem: (name: string) => string;
    decreaseQty: (name: string) => string;
    increaseQty: (name: string) => string;
  };
  loyalty: {
    eyebrow: string;
    title: string;
    subtitle: string;
    perMonth: string;
    subscribeButton: string;
    disclaimer: string;
  };
  parallaxBandTwo: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepServices: string;
    stepDetails: string;
    stepContact: string;
    selectServicesHint: string;
    unitLabel: string;
    dateLabel: string;
    timeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    summaryTitle: string;
    noServicesSelected: string;
    estimatedDuration: string;
    estimatedTotal: string;
    confirmButton: string;
    confirmationTitle: string;
    confirmationSubtitle: string;
    sendWhatsAppButton: string;
    editButton: string;
    closeModal: string;
    errors: {
      services: string;
      unit: string;
      date: string;
      time: string;
      name: string;
      whatsapp: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    channelsTitle: string;
    whatsappLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    unitsTitle: string;
    formTitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      whatsapp: string;
      whatsappPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    extraOptions: {
      products: string;
      loyalty: string;
      other: string;
    };
    submitButton: string;
    successNotice: string;
    validationError: string;
  };
  chatbot: {
    launcherLabel: string;
    name: string;
    role: string;
    muteAudio: string;
    enableAudio: string;
    restart: string;
    close: string;
    quickServicesTitle: string;
    confirmServicesButton: string;
    skipDetailsButton: string;
    sendSummaryWhatsApp: string;
    attachLabel: string;
    attachTitle: string;
    removeAttachment: string;
    inputPlaceholderName: string;
    inputPlaceholderServices: string;
    inputPlaceholderDetails: string;
    inputPlaceholderSummary: string;
    sendButton: string;
    loadingVoiceLabel: string;
    speakingLabel: string;
    listenButton: string;
    stopVoiceButton: string;
    tapToListenHint: string;
    voiceFallbackHint: string;
    modeAssistant: string;
    modeGuided: string;
    thinkingLabel: string;
    assistantPlaceholder: string;
    assistantGreeting: string;
    starterPrompts: string[];
    bookRecommended: string;
    whatsappCta: string;
    assistantError: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    unitsTitle: string;
    socialTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  'pt-BR': {
    metaTitle: 'Space Beauty — Espaço de Beleza Premium',
    loadingText: 'Carregando',
    nav: {
      services: 'Serviços',
      shop: 'Loja',
      loyalty: 'Fidelidade',
      booking: 'Agendamento',
      contact: 'Contato',
      cart: 'Sacola',
      bookCta: 'Agendar',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      languageLabel: 'Idioma',
    },
    hero: {
      primaryCta: 'Agendar Horário',
      secondaryCta: 'Explorar Serviços',
      prevSlide: 'Slide anterior',
      nextSlide: 'Próximo slide',
      goToSlide: (i) => `Ir para o slide ${i}`,
    },
    services: {
      eyebrow: 'Menu de Experiências',
      title: 'Serviços assinados para mulheres e homens',
      subtitle:
        'Cada protocolo une técnica apurada, produtos selecionados e atendimento reservado nas três unidades Space Beauty.',
      startingFrom: 'A partir de',
      minutesUnit: 'min',
      bookButton: 'Agendar',
      filters: {
        all: 'Todos (9)',
        hair_makeup: 'Cabelo & Make',
        nails_spa: 'Unhas & Podologia',
        aesthetics: 'Estética & Face',
        signature: 'Noivas & Masculino',
      },
    },
    transformations: {
      eyebrow: 'Galeria de Resultados',
      title: 'Transformações de antes e depois',
      subtitle:
        'Arraste o controle dourado sobre cada imagem para comparar a naturalidade, o brilho e a precisão do nosso atendimento.',
      beforeLabel: 'Antes',
      afterLabel: 'Depois',
      dragHint: 'Arraste para comparar',
      bookButton: 'Agendar resultado',
      sliderAriaLabel: (title) => `Comparar antes e depois de ${title}`,
    },
    parallaxBandOne: {
      eyebrow: 'Experiência Sob Medida',
      title: 'O cuidado que acompanha o seu ritmo, o ano inteiro',
      subtitle:
        'Nossos clubes de fidelidade oferecem previsibilidade, horários prioritários e condições exclusivas em tratamentos e produtos.',
      cta: 'Conhecer Pacotes',
    },
    shop: {
      eyebrow: 'Boutique Space Beauty',
      title: 'Linha autoral para prolongar o salão em casa',
      subtitle:
        'Formulações sensoriais desenvolvidas com ativos de alta performance e acabamento sofisticado.',
      buyButton: 'Comprar',
      addedFeedback: 'Adicionado à sacola',
      openCart: 'Abrir sacola',
      cartTitle: 'Sua Sacola',
      emptyCart: 'Sua sacola ainda está vazia.',
      continueShopping: 'Explorar produtos',
      subtotal: 'Subtotal estimado',
      fulfillmentLabel: 'Recebimento',
      pickup: 'Retirada na unidade',
      delivery: 'Entrega em domicílio',
      unitLabel: 'Unidade de referência',
      nameLabel: 'Nome completo',
      namePlaceholder: 'Como podemos identificar seu pedido?',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      checkoutButton: 'Finalizar no WhatsApp',
      validationError: 'Informe seu nome e um WhatsApp válido para finalizar o pedido.',
      removeItem: (name) => `Remover ${name}`,
      decreaseQty: (name) => `Diminuir quantidade de ${name}`,
      increaseQty: (name) => `Aumentar quantidade de ${name}`,
    },
    loyalty: {
      eyebrow: 'Assinatura Mensal',
      title: 'Pacotes de Fidelidade Space Beauty',
      subtitle:
        'Escolha o plano ideal para manter sua beleza em dia com vantagens exclusivas e atendimento prioritário.',
      perMonth: '/mês',
      subscribeButton: 'Assinar via WhatsApp',
      disclaimer: 'Solicitação enviada diretamente à nossa equipe para confirmação sem burocracia.',
    },
    parallaxBandTwo: {
      eyebrow: 'Suítes Privativas & Atendimento Executivo',
      title: 'Do Dia da Noiva ao cuidado masculino clássico',
      subtitle:
        'Ambientes planejados para oferecer tranquilidade, luz ideal e total discrição em cada detalhe.',
      cta: 'Reservar Experiência',
    },
    booking: {
      eyebrow: 'Agendamento Inteligente',
      title: 'Reserve um ou mais serviços em poucos instantes',
      subtitle:
        'Monte sua experiência personalizada, escolha unidade, data e horário, e confirme direto pelo WhatsApp.',
      stepServices: '1. Escolha os serviços',
      stepDetails: '2. Unidade, data e horário',
      stepContact: '3. Seus dados',
      selectServicesHint: 'Você pode combinar múltiplos serviços na mesma visita.',
      unitLabel: 'Unidade Space Beauty',
      dateLabel: 'Data desejada',
      timeLabel: 'Horário disponível',
      nameLabel: 'Seu nome',
      namePlaceholder: 'Digite seu nome completo',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      notesLabel: 'Observações (opcional)',
      notesPlaceholder: 'Preferência de profissional, estilo ou ocasião especial',
      summaryTitle: 'Resumo do agendamento',
      noServicesSelected: 'Selecione ao menos um serviço para ver a estimativa.',
      estimatedDuration: 'Duração estimada',
      estimatedTotal: 'Estimativa a partir de',
      confirmButton: 'Confirmar e revisar resumo',
      confirmationTitle: 'Resumo pronto para envio',
      confirmationSubtitle:
        'Revise os detalhes abaixo e clique para abrir a conversa formatada no WhatsApp.',
      sendWhatsAppButton: 'Enviar agendamento no WhatsApp',
      editButton: 'Alterar dados',
      closeModal: 'Fechar agendamento',
      errors: {
        services: 'Selecione ao menos um serviço.',
        unit: 'Escolha uma unidade.',
        date: 'Selecione uma data.',
        time: 'Escolha um horário.',
        name: 'Informe seu nome.',
        whatsapp: 'Informe um WhatsApp válido.',
      },
    },
    contact: {
      eyebrow: 'Unidades & Atendimento',
      title: 'Onde o luxo encontra o seu dia a dia',
      subtitle:
        'Estamos presentes em três shoppings de referência, funcionando de segunda a domingo conforme o horário de cada shopping.',
      channelsTitle: 'Canais diretos',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'E-mail institucional',
      hoursLabel: 'Horário de atendimento',
      hoursValue: 'Segunda a domingo, conforme horário de cada shopping.',
      unitsTitle: 'Nossas unidades',
      formTitle: 'Envie uma mensagem',
      fields: {
        name: 'Nome',
        namePlaceholder: 'Seu nome completo',
        email: 'E-mail',
        emailPlaceholder: 'voce@exemplo.com',
        whatsapp: 'WhatsApp',
        whatsappPlaceholder: '(91) 99999-9999',
        subject: 'Assunto',
        subjectPlaceholder: 'Ex.: Orçamento para dia da noiva',
        service: 'Serviço ou interesse',
        servicePlaceholder: 'Selecione uma opção',
        message: 'Mensagem',
        messagePlaceholder: 'Conte como podemos cuidar de você...',
      },
      extraOptions: {
        products: 'Produtos Space Beauty',
        loyalty: 'Pacotes de Fidelidade',
        other: 'Outros',
      },
      submitButton: 'Enviar pelo WhatsApp',
      successNotice: 'Mensagem formatada e pronta! O WhatsApp foi aberto em uma nova janela.',
      validationError: 'Por favor, preencha corretamente todos os campos obrigatórios.',
    },
    chatbot: {
      launcherLabel: 'Concierge',
      name: 'Sofia · Space Beauty',
      role: 'Atendente virtual',
      muteAudio: 'Silenciar voz',
      enableAudio: 'Ativar voz',
      restart: 'Reiniciar conversa',
      close: 'Fechar atendimento',
      quickServicesTitle: 'Selecione os serviços desejados:',
      confirmServicesButton: 'Confirmar serviços',
      skipDetailsButton: 'Ir direto para o resumo',
      sendSummaryWhatsApp: 'Enviar resumo para o WhatsApp',
      attachLabel: 'Anexar imagem ou PDF',
      attachTitle: 'Anexar imagem de referência ou PDF',
      removeAttachment: 'Remover anexo',
      inputPlaceholderName: 'Digite seu nome...',
      inputPlaceholderServices: 'Ou escreva o serviço desejado...',
      inputPlaceholderDetails: 'Unidade, data, horário ou observação...',
      inputPlaceholderSummary: 'Acrescentar nova observação...',
      sendButton: 'Enviar mensagem',
      loadingVoiceLabel: 'Preparando voz...',
      speakingLabel: 'Falando...',
      listenButton: 'Ouvir',
      stopVoiceButton: 'Parar',
      tapToListenHint: 'Toque em "Ouvir" na mensagem para ativar a voz da Sofia',
      voiceFallbackHint: 'Voz feminina humana natural ativa',
      modeAssistant: 'Concierge Sofia',
      modeGuided: 'Agendamento',
      thinkingLabel: 'Pensando com carinho...',
      assistantPlaceholder: 'Pergunte sobre serviços, valores, produtos ou unidades...',
      assistantGreeting:
        'Olá! Sou a Sofia, sua concierge no Space Beauty. Posso tirar dúvidas sobre serviços, valores, produtos, pacotes de fidelidade ou ajudar você a escolher o cuidado ideal. Como posso lhe acolher hoje?',
      starterPrompts: [
        'Qual serviço indicam para evento à noite?',
        'Quais são os pacotes de fidelidade?',
        'Qual unidade abre às 11h no domingo?',
      ],
      bookRecommended: 'Agendar',
      whatsappCta: 'Falar no WhatsApp',
      assistantError:
        'Não consegui responder agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.',
    },
    footer: {
      description:
        'Espaço de beleza premium dedicado ao cuidado integral de mulheres e homens, unindo sofisticação, acolhimento e excelência técnica.',
      navigationTitle: 'Navegação',
      unitsTitle: 'Unidades',
      socialTitle: 'Redes sociais',
      copyright: '© Space Beauty. Todos os direitos reservados.',
    },
  },
  'en-US': {
    metaTitle: 'Space Beauty — Premium Beauty Lounge',
    loadingText: 'Loading',
    nav: {
      services: 'Services',
      shop: 'Boutique',
      loyalty: 'Loyalty',
      booking: 'Booking',
      contact: 'Contact',
      cart: 'Bag',
      bookCta: 'Book Now',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Language',
    },
    hero: {
      primaryCta: 'Book Appointment',
      secondaryCta: 'Explore Services',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      goToSlide: (i) => `Go to slide ${i}`,
    },
    services: {
      eyebrow: 'Menu of Rituals',
      title: 'Signature services for women and men',
      subtitle:
        'Every protocol combines refined technique, curated formulations, and discreet service across three Space Beauty locations.',
      startingFrom: 'Starting from',
      minutesUnit: 'min',
      bookButton: 'Book',
      filters: {
        all: 'All (9)',
        hair_makeup: 'Hair & Makeup',
        nails_spa: 'Nails & Podiatry',
        aesthetics: 'Aesthetics & Face',
        signature: 'Bridal & Men',
      },
    },
    transformations: {
      eyebrow: 'Results Gallery',
      title: 'Before and after transformations',
      subtitle:
        'Slide the gold divider across each portrait to compare the radiance, dimension, and craftsmanship of our studio.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      dragHint: 'Drag to compare',
      bookButton: 'Book this look',
      sliderAriaLabel: (title) => `Compare before and after for ${title}`,
    },
    parallaxBandOne: {
      eyebrow: 'Tailored Membership',
      title: 'Effortless care designed around your rhythm, year-round',
      subtitle:
        'Our loyalty clubs deliver priority appointments, curated rituals, and exclusive retail privileges.',
      cta: 'Explore Memberships',
    },
    shop: {
      eyebrow: 'Space Beauty Boutique',
      title: 'Signature collection to extend the salon at home',
      subtitle:
        'Sensorial formulas crafted with high-performance botanicals and refined packaging.',
      buyButton: 'Shop',
      addedFeedback: 'Added to bag',
      openCart: 'Open bag',
      cartTitle: 'Your Bag',
      emptyCart: 'Your shopping bag is currently empty.',
      continueShopping: 'Browse products',
      subtotal: 'Estimated subtotal',
      fulfillmentLabel: 'Fulfillment',
      pickup: 'Salon pickup',
      delivery: 'Home delivery',
      unitLabel: 'Preferred location',
      nameLabel: 'Full name',
      namePlaceholder: 'Your name for the order',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      checkoutButton: 'Checkout on WhatsApp',
      validationError: 'Please provide your name and a valid WhatsApp number.',
      removeItem: (name) => `Remove ${name}`,
      decreaseQty: (name) => `Decrease quantity of ${name}`,
      increaseQty: (name) => `Increase quantity of ${name}`,
    },
    loyalty: {
      eyebrow: 'Monthly Membership',
      title: 'Space Beauty Loyalty Plans',
      subtitle:
        'Select the membership that suits your schedule with recurring rituals and priority booking.',
      perMonth: '/month',
      subscribeButton: 'Join via WhatsApp',
      disclaimer: 'Your request goes directly to our concierge team for swift confirmation.',
    },
    parallaxBandTwo: {
      eyebrow: 'Private Suites & Executive Care',
      title: 'From Bridal Mornings to classic men’s grooming',
      subtitle:
        'Architectural spaces designed for calm, natural light, and complete privacy.',
      cta: 'Reserve Experience',
    },
    booking: {
      eyebrow: 'Smart Booking',
      title: 'Reserve one or multiple services in moments',
      subtitle:
        'Build your tailored visit, choose location, date and time, and confirm straight on WhatsApp.',
      stepServices: '1. Select services',
      stepDetails: '2. Location, date & time',
      stepContact: '3. Your details',
      selectServicesHint: 'Combine multiple services in a single visit.',
      unitLabel: 'Space Beauty Location',
      dateLabel: 'Preferred date',
      timeLabel: 'Available time',
      nameLabel: 'Your name',
      namePlaceholder: 'Enter your full name',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      notesLabel: 'Notes (optional)',
      notesPlaceholder: 'Preferred artist, styling reference, or occasion',
      summaryTitle: 'Booking summary',
      noServicesSelected: 'Select at least one service to view the estimate.',
      estimatedDuration: 'Estimated duration',
      estimatedTotal: 'Starting estimate',
      confirmButton: 'Review booking summary',
      confirmationTitle: 'Summary ready to send',
      confirmationSubtitle:
        'Check your details below and continue to our WhatsApp desk with your message pre-filled.',
      sendWhatsAppButton: 'Send booking via WhatsApp',
      editButton: 'Edit details',
      closeModal: 'Close booking',
      errors: {
        services: 'Please select at least one service.',
        unit: 'Please pick a location.',
        date: 'Please choose a date.',
        time: 'Please choose a time slot.',
        name: 'Please enter your name.',
        whatsapp: 'Please enter a valid WhatsApp number.',
      },
    },
    contact: {
      eyebrow: 'Locations & Desk',
      title: 'Where refined beauty meets everyday ease',
      subtitle:
        'Visit us across three premier shopping malls, open Monday through Sunday following mall hours.',
      channelsTitle: 'Direct channels',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Official email',
      hoursLabel: 'Opening hours',
      hoursValue: 'Monday to Sunday, following each shopping mall’s schedule.',
      unitsTitle: 'Our locations',
      formTitle: 'Send a message',
      fields: {
        name: 'Name',
        namePlaceholder: 'Your full name',
        email: 'Email',
        emailPlaceholder: 'you@example.com',
        whatsapp: 'WhatsApp',
        whatsappPlaceholder: '(91) 99999-9999',
        subject: 'Subject',
        subjectPlaceholder: 'e.g. Bridal suite inquiry',
        service: 'Service or topic',
        servicePlaceholder: 'Select an option',
        message: 'Message',
        messagePlaceholder: 'Tell us how we can assist you...',
      },
      extraOptions: {
        products: 'Space Beauty Products',
        loyalty: 'Loyalty Plans',
        other: 'Other',
      },
      submitButton: 'Send via WhatsApp',
      successNotice: 'Message prepared! WhatsApp has been launched in a new tab.',
      validationError: 'Please complete all required fields accurately.',
    },
    chatbot: {
      launcherLabel: 'Concierge',
      name: 'Sofia · Space Beauty',
      role: 'Virtual concierge',
      muteAudio: 'Mute voice',
      enableAudio: 'Enable voice',
      restart: 'Restart chat',
      close: 'Close concierge',
      quickServicesTitle: 'Select your preferred services:',
      confirmServicesButton: 'Confirm services',
      skipDetailsButton: 'Skip to summary',
      sendSummaryWhatsApp: 'Send summary to WhatsApp',
      attachLabel: 'Attach image or PDF',
      attachTitle: 'Attach a reference image or PDF',
      removeAttachment: 'Remove attachment',
      inputPlaceholderName: 'Type your name...',
      inputPlaceholderServices: 'Or type a service name...',
      inputPlaceholderDetails: 'Location, date, time, or note...',
      inputPlaceholderSummary: 'Add another note...',
      sendButton: 'Send message',
      loadingVoiceLabel: 'Preparing voice...',
      speakingLabel: 'Speaking...',
      listenButton: 'Listen',
      stopVoiceButton: 'Stop',
      tapToListenHint: 'Tap "Listen" on a message to hear Sofia’s voice',
      voiceFallbackHint: 'Natural human female voice enabled',
      modeAssistant: 'Concierge Sofia',
      modeGuided: 'Quick Booking',
      thinkingLabel: 'Thinking carefully...',
      assistantPlaceholder: 'Ask about services, prices, products, or locations...',
      assistantGreeting:
        'Hello! I am Sofia, your Space Beauty concierge. I can answer questions about our services, pricing, boutique line, loyalty plans, or help you choose the ideal ritual. How may I assist you today?',
      starterPrompts: [
        'Which service suits an evening gala?',
        'Tell me about your loyalty plans',
        'Which location opens at 11 AM Sunday?',
      ],
      bookRecommended: 'Book',
      whatsappCta: 'Chat on WhatsApp',
      assistantError:
        'I could not reply right now. Please try again shortly or reach our team on WhatsApp.',
    },
    footer: {
      description:
        'A premium beauty sanctuary dedicated to refined care for women and men, uniting sophistication, warmth, and technical mastery.',
      navigationTitle: 'Navigation',
      unitsTitle: 'Locations',
      socialTitle: 'Social',
      copyright: '© Space Beauty. All rights reserved.',
    },
  },
  'es-ES': {
    metaTitle: 'Space Beauty — Espacio de Belleza Premium',
    loadingText: 'Cargando',
    nav: {
      services: 'Servicios',
      shop: 'Tienda',
      loyalty: 'Fidelidad',
      booking: 'Reserva',
      contact: 'Contacto',
      cart: 'Bolsa',
      bookCta: 'Reservar',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      languageLabel: 'Idioma',
    },
    hero: {
      primaryCta: 'Reservar Cita',
      secondaryCta: 'Explorar Servicios',
      prevSlide: 'Diapositiva anterior',
      nextSlide: 'Siguiente diapositiva',
      goToSlide: (i) => `Ir a la diapositiva ${i}`,
    },
    services: {
      eyebrow: 'Carta de Experiencias',
      title: 'Servicios de autor para mujeres y hombres',
      subtitle:
        'Cada protocolo une técnica precisa, cosmética selecta y atención reservada en las tres sedes Space Beauty.',
      startingFrom: 'Desde',
      minutesUnit: 'min',
      bookButton: 'Reservar',
      filters: {
        all: 'Todos (9)',
        hair_makeup: 'Cabello & Make',
        nails_spa: 'Uñas & Podología',
        aesthetics: 'Estética & Rostro',
        signature: 'Novias & Masculino',
      },
    },
    transformations: {
      eyebrow: 'Galería de Resultados',
      title: 'Transformaciones de antes y después',
      subtitle:
        'Desliza la línea dorada sobre cada imagen para comparar el brillo, la armonía y la precisión de nuestros especialistas.',
      beforeLabel: 'Antes',
      afterLabel: 'Después',
      dragHint: 'Desliza para comparar',
      bookButton: 'Reservar resultado',
      sliderAriaLabel: (title) => `Comparar antes y después de ${title}`,
    },
    parallaxBandOne: {
      eyebrow: 'Experiencia a Medida',
      title: 'Cuidado que acompaña tu ritmo durante todo el año',
      subtitle:
        'Nuestros clubes de fidelidad ofrecen horarios prioritarios, rituales mensuales y ventajas exclusivas en tienda.',
      cta: 'Ver Planes',
    },
    shop: {
      eyebrow: 'Boutique Space Beauty',
      title: 'Línea exclusiva para llevar el salón a casa',
      subtitle:
        'Fórmulas sensoriales con activos de alto rendimiento y presentación de lujo.',
      buyButton: 'Comprar',
      addedFeedback: 'Añadido a la bolsa',
      openCart: 'Abrir bolsa',
      cartTitle: 'Tu Bolsa',
      emptyCart: 'Tu bolsa está vacía por el momento.',
      continueShopping: 'Explorar productos',
      subtotal: 'Subtotal estimado',
      fulfillmentLabel: 'Entrega',
      pickup: 'Recogida en sucursal',
      delivery: 'Entrega a domicilio',
      unitLabel: 'Sucursal de referencia',
      nameLabel: 'Nombre completo',
      namePlaceholder: '¿Cómo identificamos tu pedido?',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      checkoutButton: 'Finalizar por WhatsApp',
      validationError: 'Indica tu nombre y un número de WhatsApp válido.',
      removeItem: (name) => `Eliminar ${name}`,
      decreaseQty: (name) => `Reducir cantidad de ${name}`,
      increaseQty: (name) => `Aumentar cantidad de ${name}`,
    },
    loyalty: {
      eyebrow: 'Suscripción Mensual',
      title: 'Planes de Fidelidad Space Beauty',
      subtitle:
        'Elige el plan perfecto para cuidar tu imagen todo el mes con privilegios exclusivos.',
      perMonth: '/mes',
      subscribeButton: 'Suscribirse vía WhatsApp',
      disclaimer: 'Solicitud enviada directamente a nuestro equipo para confirmación rápida.',
    },
    parallaxBandTwo: {
      eyebrow: 'Suites Privadas & Atención Ejecutiva',
      title: 'Del Día de la Novia al cuidado masculino clásico',
      subtitle:
        'Espacios concebidos para ofrecer calma, iluminación perfecta y discreción absoluta.',
      cta: 'Reservar Experiencia',
    },
    booking: {
      eyebrow: 'Reserva Inteligente',
      title: 'Agenda uno o varios servicios en segundos',
      subtitle:
        'Crea tu visita personalizada, elige sucursal, fecha y horario y confirma por WhatsApp.',
      stepServices: '1. Elige los servicios',
      stepDetails: '2. Sucursal, fecha y hora',
      stepContact: '3. Tus datos',
      selectServicesHint: 'Puedes combinar múltiples servicios en una misma cita.',
      unitLabel: 'Sucursal Space Beauty',
      dateLabel: 'Fecha deseada',
      timeLabel: 'Horario disponible',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Escribe tu nombre completo',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      notesLabel: 'Observaciones (opcional)',
      notesPlaceholder: 'Preferencia de especialista, estilo u ocasión',
      summaryTitle: 'Resumen de la cita',
      noServicesSelected: 'Selecciona al menos un servicio para ver la estimación.',
      estimatedDuration: 'Duración estimada',
      estimatedTotal: 'Estimación desde',
      confirmButton: 'Confirmar y revisar resumen',
      confirmationTitle: 'Resumen listo para enviar',
      confirmationSubtitle:
        'Revisa tus datos y pulsa el botón para abrir la conversación en WhatsApp.',
      sendWhatsAppButton: 'Enviar reserva por WhatsApp',
      editButton: 'Editar datos',
      closeModal: 'Cerrar reserva',
      errors: {
        services: 'Selecciona al menos un servicio.',
        unit: 'Elige una sucursal.',
        date: 'Selecciona una fecha.',
        time: 'Elige un horario.',
        name: 'Indica tu nombre.',
        whatsapp: 'Indica un WhatsApp válido.',
      },
    },
    contact: {
      eyebrow: 'Sedes & Atención',
      title: 'Donde el lujo acompaña tu día a día',
      subtitle:
        'Presentes en tres centros comerciales de referencia, de lunes a domingo según su horario.',
      channelsTitle: 'Canales directos',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Correo institucional',
      hoursLabel: 'Horario de atención',
      hoursValue: 'De lunes a domingo, según el horario de cada centro comercial.',
      unitsTitle: 'Nuestras sedes',
      formTitle: 'Envía un mensaje',
      fields: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre completo',
        email: 'Correo electrónico',
        emailPlaceholder: 'tu@ejemplo.com',
        whatsapp: 'WhatsApp',
        whatsappPlaceholder: '(91) 99999-9999',
        subject: 'Asunto',
        subjectPlaceholder: 'Ej.: Consulta día de la novia',
        service: 'Servicio o interés',
        servicePlaceholder: 'Selecciona una opción',
        message: 'Mensaje',
        messagePlaceholder: 'Cuéntanos cómo podemos atenderte...',
      },
      extraOptions: {
        products: 'Productos Space Beauty',
        loyalty: 'Planes de Fidelidad',
        other: 'Otros',
      },
      submitButton: 'Enviar por WhatsApp',
      successNotice: '¡Mensaje listo! Hemos abierto WhatsApp en una nueva pestaña.',
      validationError: 'Completa correctamente todos los campos obligatorios.',
    },
    chatbot: {
      launcherLabel: 'Concierge',
      name: 'Sofia · Space Beauty',
      role: 'Asistente virtual',
      muteAudio: 'Silenciar voz',
      enableAudio: 'Activar voz',
      restart: 'Reiniciar chat',
      close: 'Cerrar asistente',
      quickServicesTitle: 'Selecciona los servicios deseados:',
      confirmServicesButton: 'Confirmar servicios',
      skipDetailsButton: 'Ir al resumen',
      sendSummaryWhatsApp: 'Enviar resumen a WhatsApp',
      attachLabel: 'Adjuntar imagen o PDF',
      attachTitle: 'Adjuntar imagen de referencia o PDF',
      removeAttachment: 'Eliminar adjunto',
      inputPlaceholderName: 'Escribe tu nombre...',
      inputPlaceholderServices: 'O escribe el servicio deseado...',
      inputPlaceholderDetails: 'Sucursal, fecha, horario o nota...',
      inputPlaceholderSummary: 'Añadir nueva observación...',
      sendButton: 'Enviar mensaje',
      loadingVoiceLabel: 'Preparando voz...',
      speakingLabel: 'Hablando...',
      listenButton: 'Escuchar',
      stopVoiceButton: 'Detener',
      tapToListenHint: 'Toca "Escuchar" en el mensaje para oír la voz de Sofia',
      voiceFallbackHint: 'Voz femenina humana natural activa',
      modeAssistant: 'Concierge Sofia',
      modeGuided: 'Reserva rápida',
      thinkingLabel: 'Preparando tu respuesta...',
      assistantPlaceholder: 'Pregunta por servicios, precios, productos o sedes...',
      assistantGreeting:
        '¡Hola! Soy Sofia, tu concierge de Space Beauty. Puedo resolver dudas sobre servicios, tarifas, productos, planes de fidelidad o ayudarte a elegir el cuidado ideal. ¿En qué puedo ayudarte hoy?',
      starterPrompts: [
        '¿Qué servicio recomiendan para una gala?',
        '¿Cuáles son los planes de fidelidad?',
        '¿Qué sede abre a las 11h el domingo?',
      ],
      bookRecommended: 'Reservar',
      whatsappCta: 'Hablar por WhatsApp',
      assistantError:
        'No pude responder en este momento. Intenta nuevamente o contáctanos por WhatsApp.',
    },
    footer: {
      description:
        'Espacio de belleza premium dedicado al cuidado integral de mujeres y hombres, uniendo sofisticación, calidez y excelencia técnica.',
      navigationTitle: 'Navegación',
      unitsTitle: 'Sedes',
      socialTitle: 'Redes sociales',
      copyright: '© Space Beauty. Todos los derechos reservados.',
    },
  },
  'fr-FR': {
    metaTitle: 'Space Beauty — Espace Beauté Premium',
    loadingText: 'Chargement',
    nav: {
      services: 'Prestations',
      shop: 'Boutique',
      loyalty: 'Fidélité',
      booking: 'Rendez-vous',
      contact: 'Contact',
      cart: 'Panier',
      bookCta: 'Réserver',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageLabel: 'Langue',
    },
    hero: {
      primaryCta: 'Prendre Rendez-vous',
      secondaryCta: 'Découvrir les Soins',
      prevSlide: 'Diapositive précédente',
      nextSlide: 'Diapositive suivante',
      goToSlide: (i) => `Aller à la diapositive ${i}`,
    },
    services: {
      eyebrow: 'Carte des Rituels',
      title: 'Prestations signature pour femmes et hommes',
      subtitle:
        'Chaque protocole conjugue maîtrise technique, soins d’exception et confidentialité dans nos trois salons.',
      startingFrom: 'À partir de',
      minutesUnit: 'min',
      bookButton: 'Réserver',
      filters: {
        all: 'Tout (9)',
        hair_makeup: 'Coiffure & Make',
        nails_spa: 'Ongles & Podologie',
        aesthetics: 'Esthétique & Visage',
        signature: 'Mariées & Homme',
      },
    },
    transformations: {
      eyebrow: 'Galerie de Résultats',
      title: 'Transformations avant et après',
      subtitle:
        'Faites glisser le séparateur doré sur chaque portrait pour apprécier l’éclat, la douceur et le savoir-faire de nos artistes.',
      beforeLabel: 'Avant',
      afterLabel: 'Après',
      dragHint: 'Glisser pour comparer',
      bookButton: 'Réserver ce soin',
      sliderAriaLabel: (title) => `Comparer avant et après pour ${title}`,
    },
    parallaxBandOne: {
      eyebrow: 'Abonnement Sur Mesure',
      title: 'Un accompagnement pensé selon votre rythme toute l’année',
      subtitle:
        'Nos clubs fidélité offrent des créneaux prioritaires, des rituels mensuels et des privilèges boutique.',
      cta: 'Voir les Offres',
    },
    shop: {
      eyebrow: 'Boutique Space Beauty',
      title: 'Ligne signature pour prolonger le salon à domicile',
      subtitle:
        'Des formules sensorielles enrichies en actifs haute performance dans des flacons raffinés.',
      buyButton: 'Acheter',
      addedFeedback: 'Ajouté au panier',
      openCart: 'Ouvrir le panier',
      cartTitle: 'Votre Panier',
      emptyCart: 'Votre panier est actuellement vide.',
      continueShopping: 'Parcourir la boutique',
      subtotal: 'Sous-total estimé',
      fulfillmentLabel: 'Réception',
      pickup: 'Retrait au salon',
      delivery: 'Livraison à domicile',
      unitLabel: 'Salon de référence',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Votre nom pour la commande',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      checkoutButton: 'Commander sur WhatsApp',
      validationError: 'Veuillez renseigner votre nom et un WhatsApp valide.',
      removeItem: (name) => `Retirer ${name}`,
      decreaseQty: (name) => `Diminuer la quantité de ${name}`,
      increaseQty: (name) => `Augmenter la quantité de ${name}`,
    },
    loyalty: {
      eyebrow: 'Abonnement Mensuel',
      title: 'Abonnements Fidélité Space Beauty',
      subtitle:
        'Choisissez la formule adaptée à vos envies avec rituels récurrents et priorité de réservation.',
      perMonth: '/mois',
      subscribeButton: 'Souscrire via WhatsApp',
      disclaimer: 'Demande transmise directement à notre équipe pour confirmation rapide.',
    },
    parallaxBandTwo: {
      eyebrow: 'Suites Privées & Soin Exécutif',
      title: 'Du Jour J des mariées au soin masculin classique',
      subtitle:
        'Des espaces pensés pour le calme, une lumière idéale et une discrétion absolue.',
      cta: 'Réserver l’Expérience',
    },
    booking: {
      eyebrow: 'Réservation Intelligente',
      title: 'Réservez une ou plusieurs prestations en un instant',
      subtitle:
        'Composez votre visite, choisissez salon, date et horaire, puis confirmez sur WhatsApp.',
      stepServices: '1. Choisir les prestations',
      stepDetails: '2. Salon, date et horaire',
      stepContact: '3. Vos coordonnées',
      selectServicesHint: 'Associez plusieurs prestations lors d’une même visite.',
      unitLabel: 'Salon Space Beauty',
      dateLabel: 'Date souhaitée',
      timeLabel: 'Horaire disponible',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Saisissez votre nom complet',
      whatsappLabel: 'WhatsApp',
      whatsappPlaceholder: '(91) 99999-9999',
      notesLabel: 'Remarques (optionnel)',
      notesPlaceholder: 'Préférence d’artiste, inspiration ou événement',
      summaryTitle: 'Récapitulatif',
      noServicesSelected: 'Sélectionnez au moins une prestation pour voir l’estimation.',
      estimatedDuration: 'Durée estimée',
      estimatedTotal: 'Estimation à partir de',
      confirmButton: 'Vérifier le récapitulatif',
      confirmationTitle: 'Récapitulatif prêt à envoyer',
      confirmationSubtitle:
        'Vérifiez vos informations puis envoyez votre demande directement sur WhatsApp.',
      sendWhatsAppButton: 'Envoyer sur WhatsApp',
      editButton: 'Modifier',
      closeModal: 'Fermer la réservation',
      errors: {
        services: 'Sélectionnez au moins une prestation.',
        unit: 'Choisissez un salon.',
        date: 'Sélectionnez une date.',
        time: 'Choisissez un horaire.',
        name: 'Indiquez votre nom.',
        whatsapp: 'Indiquez un numéro WhatsApp valide.',
      },
    },
    contact: {
      eyebrow: 'Salons & Contact',
      title: 'Là où le luxe sublime votre quotidien',
      subtitle:
        'Retrouvez-nous dans trois centres commerciaux de référence, ouverts du lundi au dimanche.',
      channelsTitle: 'Accès directs',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'E-mail officiel',
      hoursLabel: 'Horaires d’ouverture',
      hoursValue: 'Du lundi au dimanche, selon les horaires de chaque centre.',
      unitsTitle: 'Nos salons',
      formTitle: 'Envoyer un message',
      fields: {
        name: 'Nom',
        namePlaceholder: 'Votre nom complet',
        email: 'E-mail',
        emailPlaceholder: 'vous@exemple.com',
        whatsapp: 'WhatsApp',
        whatsappPlaceholder: '(91) 99999-9999',
        subject: 'Objet',
        subjectPlaceholder: 'Ex. : Demande suite mariée',
        service: 'Prestation ou intérêt',
        servicePlaceholder: 'Choisir une option',
        message: 'Message',
        messagePlaceholder: 'Comment pouvons-nous vous accompagner ?',
      },
      extraOptions: {
        products: 'Produits Space Beauty',
        loyalty: 'Abonnements Fidélité',
        other: 'Autres',
      },
      submitButton: 'Envoyer sur WhatsApp',
      successNotice: 'Message prêt ! WhatsApp a été ouvert dans un nouvel onglet.',
      validationError: 'Veuillez remplir correctement tous les champs requis.',
    },
    chatbot: {
      launcherLabel: 'Concierge',
      name: 'Sofia · Space Beauty',
      role: 'Concierge virtuelle',
      muteAudio: 'Couper la voix',
      enableAudio: 'Activer la voix',
      restart: 'Recommencer',
      close: 'Fermer le chat',
      quickServicesTitle: 'Sélectionnez vos prestations :',
      confirmServicesButton: 'Valider les prestations',
      skipDetailsButton: 'Passer au récapitulatif',
      sendSummaryWhatsApp: 'Envoyer le récapitulatif sur WhatsApp',
      attachLabel: 'Joindre image ou PDF',
      attachTitle: 'Joindre une image de référence ou un PDF',
      removeAttachment: 'Retirer la pièce jointe',
      inputPlaceholderName: 'Saisissez votre prénom...',
      inputPlaceholderServices: 'Ou saisissez une prestation...',
      inputPlaceholderDetails: 'Salon, date, horaire ou note...',
      inputPlaceholderSummary: 'Ajouter une précision...',
      sendButton: 'Envoyer',
      loadingVoiceLabel: 'Préparation de la voix...',
      speakingLabel: 'En train de parler...',
      listenButton: 'Écouter',
      stopVoiceButton: 'Arrêter',
      tapToListenHint: 'Touchez « Écouter » sur le message pour entendre Sofia',
      voiceFallbackHint: 'Voix féminine humaine naturelle activée',
      modeAssistant: 'Concierge Sofia',
      modeGuided: 'Réservation',
      thinkingLabel: 'Réflexion en cours...',
      assistantPlaceholder: 'Posez une question sur nos soins, tarifs ou salons...',
      assistantGreeting:
        'Bonjour ! Je suis Sofia, votre concierge Space Beauty. Je réponds à vos questions sur nos prestations, tarifs, boutique et abonnements fidélité. Comment puis-je vous accompagner aujourd’hui ?',
      starterPrompts: [
        'Quel soin choisir pour une soirée ?',
        'Quels sont vos abonnements fidélité ?',
        'Quel salon ouvre à 11h le dimanche ?',
      ],
      bookRecommended: 'Réserver',
      whatsappCta: 'Écrire sur WhatsApp',
      assistantError:
        'Je ne parviens pas à répondre pour l’instant. Réessayez ou contactez-nous sur WhatsApp.',
    },
    footer: {
      description:
        'Espace beauté premium dédié aux femmes et aux hommes, réunissant sophistication, accueil chaleureux et excellence technique.',
      navigationTitle: 'Navigation',
      unitsTitle: 'Salons',
      socialTitle: 'Réseaux sociaux',
      copyright: '© Space Beauty. Tous droits réservés.',
    },
  },
};
