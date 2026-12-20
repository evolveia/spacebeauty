import type {
  ChatAttachment,
  ChatMessage,
  ChatSessionState,
  Locale,
  ServiceId,
  ServiceItem,
} from '../types';

const LOCALE_LANGUAGE_LABELS: Record<Locale, string> = {
  'pt-BR': 'Português (Brasil)',
  'en-US': 'English (US)',
  'es-ES': 'Español',
  'fr-FR': 'Français',
};

const FLOW_COPY: Record<
  Locale,
  {
    greeting: string;
    askNameAck: (name: string) => string;
    invalidName: string;
    servicesConfirmed: (names: string) => string;
    selectAtLeastOne: string;
    summaryIntro: string;
    summaryLabels: {
      name: string;
      services: string;
      details: string;
      attachments: string;
      language: string;
      none: string;
      noAttachments: string;
    };
    summaryOutro: string;
    restartDone: string;
  }
> = {
  'pt-BR': {
    greeting:
      'Olá, seja bem-vinda(o) ao Space Beauty. Sou a Sofia, sua concierge virtual. Para iniciarmos um atendimento exclusivo, como posso lhe chamar?',
    askNameAck: (name) =>
      `É um prazer atender você, ${name}. Quais serviços do Space Beauty despertam seu interesse hoje? Você pode selecionar nas opções rápidas abaixo ou digitar livremente.`,
    invalidName: 'Por favor, informe seu nome para que eu possa personalizar seu atendimento.',
    servicesConfirmed: (names) =>
      `Excelente escolha: ${names}. Deseja acrescentar alguma informação adicional? Você pode informar sua unidade preferida (Metrópole, Grão-Pará ou Boulevard), data ou horário desejado, observações ou anexar uma imagem de referência ou PDF.`,
    selectAtLeastOne:
      'Selecione pelo menos um serviço nas opções rápidas ou escreva o serviço desejado para continuarmos.',
    summaryIntro: 'Perfeito! Preparei o resumo organizado do seu atendimento:',
    summaryLabels: {
      name: 'Nome',
      services: 'Serviços',
      details: 'Informações adicionais',
      attachments: 'Anexos',
      language: 'Idioma',
      none: 'Nenhuma observação adicional informada',
      noAttachments: 'Nenhum arquivo anexado',
    },
    summaryOutro:
      'Clique no botão abaixo para enviar este resumo diretamente ao nosso WhatsApp e finalizar com a equipe.',
    restartDone:
      'Atendimento reiniciado. Olá novamente! Como posso lhe chamar para começarmos?',
  },
  'en-US': {
    greeting:
      'Hello, welcome to Space Beauty. I am Sofia, your virtual concierge. To begin your personalized experience, may I ask your name?',
    askNameAck: (name) =>
      `It is a pleasure to assist you, ${name}. Which Space Beauty services are you interested in today? Feel free to pick from the quick options below or type them in.`,
    invalidName: 'Please share your name so I can personalize your consultation.',
    servicesConfirmed: (names) =>
      `Wonderful selection: ${names}. Would you like to add any additional details? You may include your preferred location (Metrópole, Grão-Pará, or Boulevard), desired date or time, notes, or attach a reference image or PDF.`,
    selectAtLeastOne:
      'Please choose at least one service from the quick options or type the service you would like to continue.',
    summaryIntro: 'Lovely! Here is the organized summary of your consultation:',
    summaryLabels: {
      name: 'Name',
      services: 'Services',
      details: 'Additional details',
      attachments: 'Attachments',
      language: 'Language',
      none: 'No additional notes provided',
      noAttachments: 'No files attached',
    },
    summaryOutro:
      'Select the button below to send this summary directly to our WhatsApp team.',
    restartDone:
      'Conversation restarted. Hello again! What name should I use to begin?',
  },
  'es-ES': {
    greeting:
      'Hola, bienvenido(a) a Space Beauty. Soy Sofia, tu concierge virtual. Para comenzar una atención personalizada, ¿cómo te llamas?',
    askNameAck: (name) =>
      `Un placer atenderte, ${name}. ¿Qué servicios de Space Beauty te interesan hoy? Puedes elegir en las opciones rápidas o escribir libremente.`,
    invalidName: 'Por favor, indica tu nombre para personalizar tu atención.',
    servicesConfirmed: (names) =>
      `Excelente elección: ${names}. ¿Deseas añadir alguna información adicional? Puedes indicar tu sucursal preferida (Metrópole, Grão-Pará o Boulevard), fecha u horario deseado, notas o adjuntar una imagen de referencia o PDF.`,
    selectAtLeastOne:
      'Selecciona al menos un servicio en las opciones rápidas o escríbelo para continuar.',
    summaryIntro: '¡Perfecto! Preparé el resumen organizado de tu solicitud:',
    summaryLabels: {
      name: 'Nombre',
      services: 'Servicios',
      details: 'Información adicional',
      attachments: 'Adjuntos',
      language: 'Idioma',
      none: 'Sin observaciones adicionales',
      noAttachments: 'Sin archivos adjuntos',
    },
    summaryOutro:
      'Pulsa el botón de abajo para enviar este resumen directamente a nuestro WhatsApp.',
    restartDone:
      'Conversación reiniciada. ¡Hola de nuevo! ¿Cómo te llamas para empezar?',
  },
  'fr-FR': {
    greeting:
      'Bonjour et bienvenue chez Space Beauty. Je suis Sofia, votre concierge virtuelle. Pour commencer votre accompagnement personnalisé, puis-je connaître votre prénom ?',
    askNameAck: (name) =>
      `Ravie de vous accueillir, ${name}. Quelles prestations Space Beauty vous intéressent aujourd’hui ? Sélectionnez-les ci-dessous ou saisissez-les librement.`,
    invalidName: 'Merci d’indiquer votre prénom afin que je puisse personnaliser votre échange.',
    servicesConfirmed: (names) =>
      `Très beau choix : ${names}. Souhaitez-vous ajouter des précisions ? Vous pouvez indiquer votre salon préféré (Metrópole, Grão-Pará ou Boulevard), une date ou un horaire, des remarques, ou joindre une image de référence ou un PDF.`,
    selectAtLeastOne:
      'Veuillez choisir au moins une prestation dans les options rapides ou la saisir pour continuer.',
    summaryIntro: 'Parfait ! Voici le récapitulatif structuré de votre demande :',
    summaryLabels: {
      name: 'Nom',
      services: 'Prestations',
      details: 'Précisions',
      attachments: 'Pièces jointes',
      language: 'Langue',
      none: 'Aucune précision complémentaire',
      noAttachments: 'Aucun fichier joint',
    },
    summaryOutro:
      'Cliquez sur le bouton ci-dessous pour envoyer ce récapitulatif directement sur notre WhatsApp.',
    restartDone:
      'Conversation réinitialisée. Bonjour à nouveau ! Quel est votre prénom pour commencer ?',
  },
};

function makeTimestamp(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function makeMessage(
  sender: 'assistant' | 'user',
  text: string,
  attachments?: ChatAttachment[],
): ChatMessage {
  return {
    id: `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender,
    text,
    timestamp: makeTimestamp(),
    attachments,
  };
}

export function createInitialChatState(locale: Locale): ChatSessionState {
  const copy = FLOW_COPY[locale];
  return {
    step: 'ask_name',
    clientName: '',
    selectedServices: [],
    additionalInfo: '',
    attachments: [],
    messages: [makeMessage('assistant', copy.greeting)],
  };
}

export function matchServicesFromText(text: string, services: ServiceItem[], locale: Locale): ServiceId[] {
  const normalized = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const keywordMap: Record<ServiceId, string[]> = {
    cabelos: ['cabelo', 'hair', 'cabello', 'cheveux', 'corte', 'escova', 'coloracao', 'mechas'],
    maquiagem: ['maquiagem', 'makeup', 'maquillaje', 'maquillage', 'make'],
    manicure_pedicure: ['manicure', 'pedicure', 'unha', 'nail', 'ongle', 'una'],
    sobrancelha: ['sobrancelha', 'brow', 'ceja', 'sourcil'],
    estetica: ['estetica', 'aesthetic', 'skincare', 'facial', 'limpeza de pele', 'drenagem', 'revitalizacao', 'soin visage'],
    depilacao: ['depilacao', 'wax', 'depilacion', 'epilation'],
    podologia: ['podologia', 'podiatry', 'podologie', 'foot care', 'reflexologia'],
    noivas: ['noiva', 'bridal', 'bride', 'novia', 'mariee', 'casamento'],
    masculino: ['masculino', 'grooming', 'hombre', 'homme', 'barba', 'beard', 'barboterapia'],
  };

  const matched = new Set<ServiceId>();
  for (const service of services) {
    const localizedName = service.name[locale].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (normalized.includes(localizedName)) {
      matched.add(service.id);
      continue;
    }
    const keywords = keywordMap[service.id];
    if (keywords.some((kw) => normalized.includes(kw))) {
      matched.add(service.id);
    }
  }
  return Array.from(matched);
}

export function formatChatSummaryText(
  state: ChatSessionState,
  services: ServiceItem[],
  locale: Locale,
): string {
  const copy = FLOW_COPY[locale].summaryLabels;
  const serviceMap = new Map(services.map((s) => [s.id, s.name[locale]]));
  const serviceNames = state.selectedServices
    .map((id) => serviceMap.get(id) ?? id)
    .join(', ');
  const attachmentNames = state.attachments.map((a) => a.name).join(', ');

  return [
    `${copy.name}: ${state.clientName || '-'}`,
    `${copy.services}: ${serviceNames || '-'}`,
    `${copy.details}: ${state.additionalInfo.trim() || copy.none}`,
    `${copy.attachments}: ${attachmentNames || copy.noAttachments}`,
    `${copy.language}: ${LOCALE_LANGUAGE_LABELS[locale]}`,
  ].join('\n');
}

export function formatChatWhatsAppMessage(
  state: ChatSessionState,
  services: ServiceItem[],
  locale: Locale,
): string {
  const intro: Record<Locale, string> = {
    'pt-BR': 'Olá, Space Beauty! Segue o resumo do meu atendimento com a concierge virtual Sofia:',
    'en-US': 'Hello, Space Beauty! Here is the summary from my consultation with Sofia:',
    'es-ES': '¡Hola, Space Beauty! Aquí está el resumen de mi atención con Sofia:',
    'fr-FR': 'Bonjour, Space Beauty ! Voici le récapitulatif de mon échange avec Sofia :',
  };
  return `${intro[locale]}\n\n${formatChatSummaryText(state, services, locale)}`;
}

export function advanceChatState(
  prev: ChatSessionState,
  payload: {
    text?: string;
    attachments?: ChatAttachment[];
    confirmedServices?: ServiceId[];
    skipAdditionalInfo?: boolean;
  },
  services: ServiceItem[],
  locale: Locale,
): { next: ChatSessionState; assistantReply: string } {
  const copy = FLOW_COPY[locale];
  const rawText = (payload.text ?? '').trim();
  const incomingAttachments = payload.attachments ?? [];
  const allAttachments = [...prev.attachments, ...incomingAttachments];

  if (prev.step === 'greeting' || prev.step === 'ask_name') {
    const cleanName = rawText.replace(/^(meu nome [ée]|eu sou|me chamo|my name is|i am|soy|me llamo|je suis|je m'appelle)\s+/i, '').trim();
    const userMsg = makeMessage('user', rawText, incomingAttachments);
    if (cleanName.length < 2) {
      return {
        next: {
          ...prev,
          attachments: allAttachments,
          messages: [...prev.messages, userMsg, makeMessage('assistant', copy.invalidName)],
        },
        assistantReply: copy.invalidName,
      };
    }
    const reply = copy.askNameAck(cleanName);
    return {
      next: {
        ...prev,
        step: 'select_services',
        clientName: cleanName,
        attachments: allAttachments,
        messages: [...prev.messages, userMsg, makeMessage('assistant', reply)],
      },
      assistantReply: reply,
    };
  }

  if (prev.step === 'select_services') {
    const chosen = new Set<ServiceId>(payload.confirmedServices ?? prev.selectedServices);
    if (rawText) {
      for (const id of matchServicesFromText(rawText, services, locale)) {
        chosen.add(id);
      }
    }
    const selectedList = Array.from(chosen);
    const serviceMap = new Map(services.map((s) => [s.id, s.name[locale]]));
    const displayUserText =
      rawText || selectedList.map((id) => serviceMap.get(id) ?? id).join(', ');
    const userMsg = makeMessage('user', displayUserText, incomingAttachments);

    if (selectedList.length === 0) {
      return {
        next: {
          ...prev,
          attachments: allAttachments,
          messages: [...prev.messages, userMsg, makeMessage('assistant', copy.selectAtLeastOne)],
        },
        assistantReply: copy.selectAtLeastOne,
      };
    }

    const namesLabel = selectedList.map((id) => serviceMap.get(id) ?? id).join(', ');
    const reply = copy.servicesConfirmed(namesLabel);
    return {
      next: {
        ...prev,
        step: 'additional_info',
        selectedServices: selectedList,
        attachments: allAttachments,
        messages: [...prev.messages, userMsg, makeMessage('assistant', reply)],
      },
      assistantReply: reply,
    };
  }

  if (prev.step === 'additional_info') {
    const infoText = payload.skipAdditionalInfo ? '' : rawText;
    const attachmentLabel = incomingAttachments.length
      ? incomingAttachments.map((a) => a.name).join(', ')
      : '';
    const userDisplay =
      infoText ||
      attachmentLabel ||
      (locale === 'pt-BR'
        ? 'Gerar resumo'
        : locale === 'en-US'
          ? 'Generate summary'
          : locale === 'es-ES'
            ? 'Generar resumen'
            : 'Générer le récapitulatif');

    const userMsg = makeMessage('user', userDisplay, incomingAttachments);
    const draft: ChatSessionState = {
      ...prev,
      step: 'summary',
      additionalInfo: infoText,
      attachments: allAttachments,
    };
    const summaryBlock = formatChatSummaryText(draft, services, locale);
    const fullReply = `${copy.summaryIntro}\n\n${summaryBlock}\n\n${copy.summaryOutro}`;

    return {
      next: {
        ...draft,
        messages: [...prev.messages, userMsg, makeMessage('assistant', fullReply)],
      },
      assistantReply: `${copy.summaryIntro} ${copy.summaryOutro}`,
    };
  }

  // Already in summary: append extra notes or attachments and refresh summary cleanly.
  const combinedNotes = [prev.additionalInfo, rawText].filter(Boolean).join(' · ');
  const userMsg = makeMessage(
    'user',
    rawText || incomingAttachments.map((a) => a.name).join(', '),
    incomingAttachments,
  );
  const updated: ChatSessionState = {
    ...prev,
    additionalInfo: combinedNotes,
    attachments: allAttachments,
  };
  const refreshedBlock = formatChatSummaryText(updated, services, locale);
  const reply = `${copy.summaryIntro}\n\n${refreshedBlock}\n\n${copy.summaryOutro}`;
  return {
    next: {
      ...updated,
      messages: [...prev.messages, userMsg, makeMessage('assistant', reply)],
    },
    assistantReply: `${copy.summaryIntro} ${copy.summaryOutro}`,
  };
}

export function restartChatState(locale: Locale): { next: ChatSessionState; assistantReply: string } {
  const reply = FLOW_COPY[locale].restartDone;
  return {
    next: {
      step: 'ask_name',
      clientName: '',
      selectedServices: [],
      additionalInfo: '',
      attachments: [],
      messages: [makeMessage('assistant', reply)],
    },
    assistantReply: reply,
  };
}
