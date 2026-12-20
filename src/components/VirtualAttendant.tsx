import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  FileText,
  MessageCircle,
  Paperclip,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BRAND_ASSETS, SERVICES } from '../data/catalog';
import { useSpeechVoice } from '../hooks/useSpeechVoice';
import type { TranslationDictionary } from '../i18n/translations';
import type {
  ChatAttachment,
  ChatMessage,
  ChatMode,
  ChatSessionState,
  Locale,
  ServiceId,
} from '../types';
import {
  advanceChatState,
  createInitialChatState,
  formatChatWhatsAppMessage,
  matchServicesFromText,
  restartChatState,
} from '../utils/chatbotFlow';
import { buildWhatsAppUrl } from '../utils/formatters';

interface VirtualAttendantProps {
  locale: Locale;
  t: TranslationDictionary;
  onBookService?: (serviceId: ServiceId) => void;
}

function makeAssistantMessage(
  text: string,
  suggestedServiceIds?: ServiceId[],
): ChatMessage {
  return {
    id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender: 'assistant',
    text,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    suggestedServiceIds,
  };
}

function makeUserMessage(text: string, attachments?: ChatAttachment[]): ChatMessage {
  return {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender: 'user',
    text,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    attachments,
  };
}

export function VirtualAttendant({ locale, t, onBookService }: VirtualAttendantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ChatMode>('assistant');
  const [inputText, setInputText] = useState('');
  const [pendingAttachments, setPendingAttachments] = useState<ChatAttachment[]>([]);
  const [quickSelection, setQuickSelection] = useState<ServiceId[]>([]);
  const [session, setSession] = useState<ChatSessionState>(() => createInitialChatState(locale));
  const [assistantMessages, setAssistantMessages] = useState<ChatMessage[]>(() => [
    makeAssistantMessage(t.chatbot.assistantGreeting),
  ]);
  const [isThinking, setIsThinking] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const prevLocaleRef = useRef<Locale>(locale);
  const hasSpokenInitialRef = useRef(false);

  const {
    isMuted,
    isLoadingAudio,
    isSpeaking,
    needsUserTap,
    activeMessageId,
    unlock,
    speak,
    stop,
    toggleMute,
  } = useSpeechVoice(locale);

  // Sync greetings whenever the user switches the site flag language.
  useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    stop();
    const freshGuided = createInitialChatState(locale);
    const freshAssistant = [makeAssistantMessage(t.chatbot.assistantGreeting)];
    setSession(freshGuided);
    setAssistantMessages(freshAssistant);
    setQuickSelection([]);
    setPendingAttachments([]);
    setIsThinking(false);
    hasSpokenInitialRef.current = false;
    if (isOpen) {
      const targetMsg = mode === 'assistant' ? freshAssistant[0] : freshGuided.messages[0];
      void speak(targetMsg.text, targetMsg.id);
      hasSpokenInitialRef.current = true;
    }
  }, [locale, isOpen, mode, speak, stop, t.chatbot.assistantGreeting]);

  const activeMessages = mode === 'assistant' ? assistantMessages : session.messages;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages, isOpen, isThinking]);

  const handleOpen = () => {
    unlock();
    setIsOpen(true);
    if (!hasSpokenInitialRef.current) {
      const targetMsg = mode === 'assistant' ? assistantMessages[0] : session.messages[0];
      if (targetMsg) {
        hasSpokenInitialRef.current = true;
        void speak(targetMsg.text, targetMsg.id);
      }
    }
  };

  const handleClose = () => {
    stop();
    setIsOpen(false);
  };

  const handleRestart = () => {
    unlock();
    stop();
    setPendingAttachments([]);
    setInputText('');
    setIsThinking(false);
    if (mode === 'assistant') {
      const fresh = [makeAssistantMessage(t.chatbot.assistantGreeting)];
      setAssistantMessages(fresh);
      void speak(fresh[0].text, fresh[0].id);
    } else {
      const { next, assistantReply } = restartChatState(locale);
      const lastAssistant = [...next.messages].reverse().find((m) => m.sender === 'assistant');
      setSession(next);
      setQuickSelection([]);
      void speak(assistantReply, lastAssistant?.id);
    }
  };

  const handleSwitchMode = (nextMode: ChatMode) => {
    if (nextMode === mode) return;
    unlock();
    stop();
    setMode(nextMode);
    setPendingAttachments([]);
    setInputText('');
    setIsThinking(false);
  };

  const handleReplayMessage = (messageId: string, text: string) => {
    unlock();
    if (activeMessageId === messageId && (isSpeaking || isLoadingAudio)) {
      stop();
      return;
    }
    void speak(text, messageId, { force: true });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    const validFiles = files.filter(
      (f) => f.type.startsWith('image/') || f.type === 'application/pdf',
    );
    const additions: ChatAttachment[] = validFiles.slice(0, 3).map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      mimeType: file.type,
      size: file.size,
      previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
    }));

    setPendingAttachments((prev) => [...prev, ...additions].slice(0, 4));
    e.target.value = '';
  };

  const removePendingAttachment = (id: string) => {
    setPendingAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const toggleQuickService = (serviceId: ServiceId) => {
    setQuickSelection((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    );
  };

  const sendToSmartAssistant = async (textOverride?: string) => {
    const rawText = (textOverride ?? inputText).trim();
    const atts = pendingAttachments;
    if (!rawText && atts.length === 0) return;

    unlock();
    stop();

    const attachmentNote = atts.length
      ? ` [${atts.map((a) => a.name).join(', ')}]`
      : '';
    const userDisplay = rawText || atts.map((a) => a.name).join(', ');
    const userMsg = makeUserMessage(userDisplay, atts);

    const historyPayload = assistantMessages.slice(-8).map((msg) => ({
      role: msg.sender,
      text: msg.text,
    }));

    setAssistantMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setPendingAttachments([]);
    setIsThinking(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `${rawText}${attachmentNote}`.trim(),
          lang: locale,
          clientName: session.clientName || undefined,
          history: historyPayload,
        }),
      });

      if (!response.ok) {
        const errMsg = makeAssistantMessage(t.chatbot.assistantError);
        setAssistantMessages((prev) => [...prev, errMsg]);
        setIsThinking(false);
        return;
      }

      const data = (await response.json()) as { reply?: string };
      const replyText = (data.reply ?? '').trim() || t.chatbot.assistantError;
      const suggestedIds = matchServicesFromText(replyText, SERVICES, locale).slice(0, 3);
      const replyMsg = makeAssistantMessage(replyText, suggestedIds);

      setAssistantMessages((prev) => [...prev, replyMsg]);
      setIsThinking(false);
      void speak(replyText, replyMsg.id);
    } catch {
      const errMsg = makeAssistantMessage(t.chatbot.assistantError);
      setAssistantMessages((prev) => [...prev, errMsg]);
      setIsThinking(false);
    }
  };

  const submitGuidedTurn = (overrides?: {
    text?: string;
    confirmedServices?: ServiceId[];
    skipAdditionalInfo?: boolean;
  }) => {
    const textToSend = overrides?.text ?? inputText;
    const hasContent =
      textToSend.trim().length > 0 ||
      pendingAttachments.length > 0 ||
      (overrides?.confirmedServices?.length ?? 0) > 0 ||
      Boolean(overrides?.skipAdditionalInfo);

    if (!hasContent) return;

    unlock();

    const { next, assistantReply } = advanceChatState(
      session,
      {
        text: textToSend,
        attachments: pendingAttachments,
        confirmedServices: overrides?.confirmedServices,
        skipAdditionalInfo: overrides?.skipAdditionalInfo,
      },
      SERVICES,
      locale,
    );

    const lastAssistant = [...next.messages].reverse().find((m) => m.sender === 'assistant');
    setSession(next);
    setInputText('');
    setPendingAttachments([]);
    void speak(assistantReply, lastAssistant?.id);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'assistant') {
      void sendToSmartAssistant();
    } else {
      submitGuidedTurn();
    }
  };

  const placeholder =
    mode === 'assistant'
      ? t.chatbot.assistantPlaceholder
      : session.step === 'ask_name' || session.step === 'greeting'
        ? t.chatbot.inputPlaceholderName
        : session.step === 'select_services'
          ? t.chatbot.inputPlaceholderServices
          : session.step === 'additional_info'
            ? t.chatbot.inputPlaceholderDetails
            : t.chatbot.inputPlaceholderSummary;

  const summaryWaUrl = buildWhatsAppUrl(formatChatWhatsAppMessage(session, SERVICES, locale));
  const assistantWaUrl = buildWhatsAppUrl(
    assistantMessages
      .filter((m) => m.sender === 'user')
      .map((m) => m.text)
      .join(' | ')
      ? `Olá, Space Beauty! Conversei com a Sofia sobre: ${assistantMessages
          .filter((m) => m.sender === 'user')
          .slice(-3)
          .map((m) => m.text)
          .join(' · ')}`
      : 'Olá, Space Beauty! Gostaria de falar com a equipe de atendimento.',
  );

  const serviceNameMap = new Map(SERVICES.map((s) => [s.id, s.name[locale]]));
  const statusText = isThinking
    ? t.chatbot.thinkingLabel
    : isLoadingAudio
      ? t.chatbot.loadingVoiceLabel
      : isSpeaking
        ? t.chatbot.speakingLabel
        : t.chatbot.role;

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <section
          role="dialog"
          aria-label={t.chatbot.name}
          className="flex h-[min(640px,calc(100svh-5rem))] w-[min(396px,calc(100vw-2rem))] flex-col border border-[#D4AF37]/38 bg-[#141413] text-[#F5F1E8] shadow-2xl"
        >
          <header className="border-b border-[#D4AF37]/20 bg-[#0B0B0A]">
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF37]/45 bg-[#1B1A18] p-1.5">
                  <img
                    src={BRAND_ASSETS.monogram}
                    alt="SB"
                    className="h-full w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-medium leading-tight text-[#F5F1E8]">
                    {t.chatbot.name}
                  </h2>
                  <p className="text-[11px] text-[#A8A296]">{statusText}</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? t.chatbot.enableAudio : t.chatbot.muteAudio}
                  aria-pressed={isMuted}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#D4AF37]/20 text-[#E5C76B] transition-colors hover:border-[#D4AF37]"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label={t.chatbot.restart}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#D4AF37]/20 text-[#A8A296] transition-colors hover:border-[#D4AF37] hover:text-[#F5F1E8]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={t.chatbot.close}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#D4AF37]/20 text-[#A8A296] transition-colors hover:border-[#D4AF37] hover:text-[#F5F1E8]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-[#D4AF37]/14">
              <button
                type="button"
                onClick={() => handleSwitchMode('assistant')}
                aria-pressed={mode === 'assistant'}
                className={`cursor-pointer py-2 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors ${
                  mode === 'assistant'
                    ? 'border-b-2 border-[#D4AF37] bg-[#141413] text-[#E5C76B]'
                    : 'text-[#A8A296] hover:text-[#F5F1E8]'
                }`}
              >
                {t.chatbot.modeAssistant}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('guided')}
                aria-pressed={mode === 'guided'}
                className={`cursor-pointer py-2 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors ${
                  mode === 'guided'
                    ? 'border-b-2 border-[#D4AF37] bg-[#141413] text-[#E5C76B]'
                    : 'text-[#A8A296] hover:text-[#F5F1E8]'
                }`}
              >
                {t.chatbot.modeGuided}
              </button>
            </div>
          </header>

          <div className="sb-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {activeMessages.map((message) => {
              const isUser = message.sender === 'user';
              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] whitespace-pre-line border px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      isUser
                        ? 'border-[#D4AF37]/50 bg-[#D4AF37]/16 text-[#F5F1E8]'
                        : 'border-[#D4AF37]/15 bg-[#1B1A18] text-[#EDE8DC]'
                    }`}
                  >
                    {message.text}
                    {message.attachments && message.attachments.length > 0 && (
                      <div className="mt-2.5 space-y-1.5 border-t border-[#D4AF37]/18 pt-2">
                        {message.attachments.map((att) => (
                          <div key={att.id} className="flex items-center gap-2 text-xs">
                            {att.previewUrl ? (
                              <img
                                src={att.previewUrl}
                                alt={att.name}
                                className="h-10 w-10 border border-[#D4AF37]/25 object-cover"
                              />
                            ) : (
                              <FileText
                                className="h-4 w-4 shrink-0 text-[#E5C76B]"
                                aria-hidden="true"
                              />
                            )}
                            <span className="truncate text-[#E5C76B]">{att.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {!isUser &&
                    mode === 'assistant' &&
                    message.suggestedServiceIds &&
                    message.suggestedServiceIds.length > 0 &&
                    onBookService && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {message.suggestedServiceIds.map((svcId) => (
                          <button
                            key={svcId}
                            type="button"
                            onClick={() => onBookService(svcId)}
                            className="inline-flex cursor-pointer items-center gap-1 border border-[#D4AF37]/35 bg-[#0B0B0A] px-2.5 py-1 text-[10px] font-medium tracking-[0.06em] text-[#E5C76B] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B0A]"
                          >
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            <span>
                              {t.chatbot.bookRecommended} {serviceNameMap.get(svcId) ?? svcId}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                  <div className="mt-1 flex items-center gap-2 px-1">
                    <span className="text-[10px] text-[#A8A296] tabular-nums">
                      {message.timestamp}
                    </span>
                    {!isUser && (
                      <button
                        type="button"
                        onClick={() => handleReplayMessage(message.id, message.text)}
                        aria-label={
                          activeMessageId === message.id && (isSpeaking || isLoadingAudio)
                            ? t.chatbot.stopVoiceButton
                            : t.chatbot.listenButton
                        }
                        className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-medium tracking-[0.06em] text-[#E5C76B] uppercase transition-colors hover:text-[#F5F1E8]"
                      >
                        {activeMessageId === message.id && (isSpeaking || isLoadingAudio) ? (
                          <VolumeX className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>
                          {activeMessageId === message.id && (isSpeaking || isLoadingAudio)
                            ? t.chatbot.stopVoiceButton
                            : t.chatbot.listenButton}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {mode === 'assistant' && assistantMessages.length === 1 && !isThinking && (
              <div className="flex flex-col gap-1.5 pt-1">
                {t.chatbot.starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendToSmartAssistant(prompt)}
                    className="cursor-pointer border border-[#D4AF37]/25 bg-[#0B0B0A] px-3 py-2 text-left text-xs text-[#E5C76B] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/12"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {mode === 'assistant' && isThinking && (
              <div className="flex items-start">
                <div className="border border-[#D4AF37]/15 bg-[#1B1A18] px-3.5 py-2.5 text-xs text-[#A8A296]">
                  {t.chatbot.thinkingLabel}
                </div>
              </div>
            )}

            {mode === 'assistant' && assistantMessages.length > 2 && !isThinking && (
              <div className="pt-1">
                <a
                  href={assistantWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#D4AF37]/40 bg-[#0B0B0A] px-3 py-2 text-[11px] font-semibold tracking-[0.1em] text-[#E5C76B] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B0A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.chatbot.whatsappCta}</span>
                </a>
              </div>
            )}

            {mode === 'guided' && session.step === 'select_services' && (
              <div className="border border-[#D4AF37]/22 bg-[#0B0B0A] p-3">
                <p className="mb-2.5 text-[11px] font-medium tracking-[0.1em] text-[#E5C76B] uppercase">
                  {t.chatbot.quickServicesTitle}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SERVICES.map((service) => {
                    const selected = quickSelection.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => toggleQuickService(service.id)}
                        aria-pressed={selected}
                        className={`cursor-pointer border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                          selected
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0A]'
                            : 'border-[#D4AF37]/22 bg-[#141413] text-[#E2DDD2] hover:border-[#D4AF37]/55'
                        }`}
                      >
                        {service.name[locale]}
                      </button>
                    );
                  })}
                </div>
                {quickSelection.length > 0 && (
                  <button
                    type="button"
                    onClick={() => submitGuidedTurn({ confirmedServices: quickSelection })}
                    className="gold-shimmer-btn mt-3 w-full cursor-pointer bg-[#D4AF37] px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#0B0B0A] uppercase"
                  >
                    {t.chatbot.confirmServicesButton} ({quickSelection.length})
                  </button>
                )}
              </div>
            )}

            {mode === 'guided' && session.step === 'additional_info' && (
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => submitGuidedTurn({ skipAdditionalInfo: true })}
                  className="cursor-pointer border border-[#D4AF37]/35 bg-[#0B0B0A] px-3.5 py-2 text-[11px] font-medium tracking-[0.08em] text-[#E5C76B] uppercase transition-colors hover:bg-[#D4AF37]/15"
                >
                  {t.chatbot.skipDetailsButton}
                </button>
              </div>
            )}

            {mode === 'guided' && session.step === 'summary' && (
              <div className="pt-1">
                <a
                  href={summaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="chatbot-whatsapp-link"
                  className="gold-shimmer-btn flex w-full items-center justify-center gap-2 bg-[#D4AF37] px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#0B0B0A] uppercase hover:bg-[#E5C76B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.chatbot.sendSummaryWhatsApp}</span>
                </a>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <footer className="border-t border-[#D4AF37]/18 bg-[#0B0B0A] p-3">
            {pendingAttachments.length > 0 && (
              <div className="mb-2.5 flex flex-wrap gap-2">
                {pendingAttachments.map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center gap-2 border border-[#D4AF37]/30 bg-[#141413] px-2 py-1 text-[11px]"
                  >
                    {att.previewUrl ? (
                      <img
                        src={att.previewUrl}
                        alt={att.name}
                        className="h-6 w-6 object-cover"
                      />
                    ) : (
                      <FileText className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
                    )}
                    <span className="max-w-[120px] truncate text-[#F5F1E8]">{att.name}</span>
                    <button
                      type="button"
                      onClick={() => removePendingAttachment(att.id)}
                      aria-label={t.chatbot.removeAttachment}
                      className="cursor-pointer text-[#A8A296] hover:text-[#E5C76B]"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,application/pdf"
                multiple
                onChange={handleFileChange}
                className="hidden"
                aria-label={t.chatbot.attachLabel}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title={t.chatbot.attachTitle}
                aria-label={t.chatbot.attachLabel}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#D4AF37]/25 bg-[#141413] text-[#E5C76B] transition-colors hover:border-[#D4AF37]"
              >
                <Paperclip className="h-4 w-4" aria-hidden="true" />
              </button>

              <input
                type="text"
                value={inputText}
                disabled={mode === 'assistant' && isThinking}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={placeholder}
                className="h-10 min-w-0 flex-1 border border-[#D4AF37]/25 bg-[#141413] px-3 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/60 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={mode === 'assistant' && isThinking}
                aria-label={t.chatbot.sendButton}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center bg-[#D4AF37] text-[#0B0B0A] transition-colors hover:bg-[#E5C76B] disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-1.5 text-center text-[10px] text-[#A8A296]">
              {needsUserTap ? t.chatbot.tapToListenHint : t.chatbot.voiceFallbackHint}
            </p>
          </footer>
        </section>
      ) : (
        <button
          type="button"
          onClick={handleOpen}
          aria-label={t.chatbot.name}
          className="group flex cursor-pointer items-center gap-3 border border-[#D4AF37]/55 bg-[#0B0B0A]/94 py-2 pl-2.5 pr-4 shadow-xl backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#E5C76B]"
        >
          <span className="flex h-11 w-11 items-center justify-center border border-[#D4AF37]/35 bg-[#1B1A18] p-1.5">
            <img
              src={BRAND_ASSETS.monogram}
              alt="Space Beauty"
              className="h-full w-full object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="text-left">
            <span className="block font-serif text-base font-medium leading-tight text-[#F5F1E8]">
              {t.chatbot.launcherLabel}
            </span>
            <span className="block text-[10px] tracking-[0.12em] text-[#E5C76B] uppercase">
              Sofia
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
