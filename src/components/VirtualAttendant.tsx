import { useEffect, useRef, useState } from 'react';
import {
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
import type { ChatAttachment, ChatSessionState, Locale, ServiceId } from '../types';
import {
  advanceChatState,
  createInitialChatState,
  formatChatWhatsAppMessage,
  restartChatState,
} from '../utils/chatbotFlow';
import { buildWhatsAppUrl } from '../utils/formatters';

interface VirtualAttendantProps {
  locale: Locale;
  t: TranslationDictionary;
}

export function VirtualAttendant({ locale, t }: VirtualAttendantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [pendingAttachments, setPendingAttachments] = useState<ChatAttachment[]>([]);
  const [quickSelection, setQuickSelection] = useState<ServiceId[]>([]);
  const [session, setSession] = useState<ChatSessionState>(() => createInitialChatState(locale));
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

  // Sync concierge greeting language whenever the user switches the site flag language.
  useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    stop();
    const fresh = createInitialChatState(locale);
    setSession(fresh);
    setQuickSelection([]);
    setPendingAttachments([]);
    hasSpokenInitialRef.current = false;
    if (isOpen) {
      void speak(fresh.messages[0].text, fresh.messages[0].id);
      hasSpokenInitialRef.current = true;
    }
  }, [locale, isOpen, speak, stop]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages, isOpen]);

  const handleOpen = () => {
    unlock();
    setIsOpen(true);
    if (!hasSpokenInitialRef.current && session.messages[0]) {
      hasSpokenInitialRef.current = true;
      void speak(session.messages[0].text, session.messages[0].id);
    }
  };

  const handleClose = () => {
    stop();
    setIsOpen(false);
  };

  const handleRestart = () => {
    unlock();
    stop();
    const { next, assistantReply } = restartChatState(locale);
    const lastAssistant = [...next.messages].reverse().find((m) => m.sender === 'assistant');
    setSession(next);
    setQuickSelection([]);
    setPendingAttachments([]);
    setInputText('');
    void speak(assistantReply, lastAssistant?.id);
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

  const submitTurn = (overrides?: {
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
    submitTurn();
  };

  const placeholder =
    session.step === 'ask_name' || session.step === 'greeting'
      ? t.chatbot.inputPlaceholderName
      : session.step === 'select_services'
        ? t.chatbot.inputPlaceholderServices
        : session.step === 'additional_info'
          ? t.chatbot.inputPlaceholderDetails
          : t.chatbot.inputPlaceholderSummary;

  const summaryWaUrl = buildWhatsAppUrl(formatChatWhatsAppMessage(session, SERVICES, locale));

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <section
          role="dialog"
          aria-label={t.chatbot.name}
          className="flex h-[min(620px,calc(100svh-5rem))] w-[min(390px,calc(100vw-2rem))] flex-col border border-[#D4AF37]/38 bg-[#141413] text-[#F5F1E8] shadow-2xl"
        >
          <header className="flex items-center justify-between gap-2 border-b border-[#D4AF37]/20 bg-[#0B0B0A] px-4 py-3.5">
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
                <p className="text-[11px] text-[#A8A296]">
                  {isLoadingAudio
                    ? t.chatbot.loadingVoiceLabel
                    : isSpeaking
                      ? t.chatbot.speakingLabel
                      : t.chatbot.role}
                </p>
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
          </header>

          <div className="sb-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {session.messages.map((message) => {
              const isUser = message.sender === 'user';
              return (
                <div
                  key={message.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line border px-3.5 py-2.5 text-[13px] leading-relaxed ${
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

            {session.step === 'select_services' && (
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
                    onClick={() => submitTurn({ confirmedServices: quickSelection })}
                    className="gold-shimmer-btn mt-3 w-full cursor-pointer bg-[#D4AF37] px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#0B0B0A] uppercase"
                  >
                    {t.chatbot.confirmServicesButton} ({quickSelection.length})
                  </button>
                )}
              </div>
            )}

            {session.step === 'additional_info' && (
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => submitTurn({ skipAdditionalInfo: true })}
                  className="cursor-pointer border border-[#D4AF37]/35 bg-[#0B0B0A] px-3.5 py-2 text-[11px] font-medium tracking-[0.08em] text-[#E5C76B] uppercase transition-colors hover:bg-[#D4AF37]/15"
                >
                  {t.chatbot.skipDetailsButton}
                </button>
              </div>
            )}

            {session.step === 'summary' && (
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
                onChange={(e) => setInputText(e.target.value)}
                placeholder={placeholder}
                className="h-10 min-w-0 flex-1 border border-[#D4AF37]/25 bg-[#141413] px-3 text-sm text-[#F5F1E8] placeholder:text-[#A8A296]/60"
              />

              <button
                type="submit"
                aria-label={t.chatbot.sendButton}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center bg-[#D4AF37] text-[#0B0B0A] transition-colors hover:bg-[#E5C76B]"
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
