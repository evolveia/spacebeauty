import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, SALON_UNITS, SERVICES } from '../data/catalog';
import {
  buildWhatsAppUrl,
  calculateBookingTotal,
  calculateCartSummary,
  formatBookingWhatsAppMessage,
  formatCheckoutWhatsAppMessage,
  formatContactWhatsAppMessage,
  formatLoyaltyWhatsAppMessage,
  formatPhoneMask,
  isValidEmail,
  isValidWhatsApp,
  SPACE_BEAUTY_WHATSAPP,
  validateBookingForm,
  validateContactForm,
} from './formatters';
import {
  advanceChatState,
  createInitialChatState,
  formatChatWhatsAppMessage,
  matchServicesFromText,
  restartChatState,
} from './chatbotFlow';

test('formatPhoneMask formats 10 and 11 digit Brazilian numbers', () => {
  assert.equal(formatPhoneMask('91996156672'), '(91) 99615-6672');
  assert.equal(formatPhoneMask('9132114455'), '(91) 3211-4455');
  assert.equal(formatPhoneMask('91'), '(91');
  assert.equal(formatPhoneMask(''), '');
});

test('validation helpers reject invalid emails and WhatsApp numbers', () => {
  assert.equal(isValidWhatsApp('(91) 99615-6672'), true);
  assert.equal(isValidWhatsApp('12345'), false);
  assert.equal(isValidEmail('cliente@spacebeauty.com.br'), true);
  assert.equal(isValidEmail('invalid-email'), false);
});

test('buildWhatsAppUrl targets exact Space Beauty number with encoded text', () => {
  const url = buildWhatsAppUrl('Olá Space Beauty!');
  assert.ok(url.startsWith(`https://wa.me/${SPACE_BEAUTY_WHATSAPP}?text=`));
  assert.ok(url.includes(encodeURIComponent('Olá Space Beauty!')));
});

test('calculateCartSummary computes item count and subtotal accurately', () => {
  const summary = calculateCartSummary(
    [
      { productId: PRODUCTS[0].id, quantity: 2 },
      { productId: PRODUCTS[2].id, quantity: 1 },
      { productId: 'missing-id', quantity: 5 },
      { productId: PRODUCTS[1].id, quantity: 0 },
    ],
    PRODUCTS,
  );
  assert.equal(summary.itemCount, 3);
  assert.equal(summary.subtotal, PRODUCTS[0].price * 2 + PRODUCTS[2].price);
});

test('calculateBookingTotal sums multiple services and duration', () => {
  const result = calculateBookingTotal(['cabelos', 'maquiagem'], SERVICES);
  assert.equal(result.selected.length, 2);
  assert.equal(result.totalPrice, 300);
  assert.equal(result.totalDuration, 120);
});

test('booking and contact validators report missing fields accurately', () => {
  const bookingErrors = validateBookingForm({
    serviceIds: [],
    unitId: 'boulevard',
    date: '',
    time: '',
    clientName: 'A',
    whatsapp: '999',
  });
  assert.equal(bookingErrors.serviceIds, 'services');
  assert.equal(bookingErrors.date, 'date');
  assert.equal(bookingErrors.time, 'time');
  assert.equal(bookingErrors.clientName, 'name');
  assert.equal(bookingErrors.whatsapp, 'whatsapp');

  const contactErrors = validateContactForm({
    name: '',
    email: 'nope',
    whatsapp: '123',
    subject: '',
    service: '',
    message: 'oi',
  });
  assert.ok(contactErrors.name);
  assert.ok(contactErrors.email);
  assert.ok(contactErrors.whatsapp);
  assert.ok(contactErrors.subject);
  assert.ok(contactErrors.service);
  assert.ok(contactErrors.message);
});

test('WhatsApp message formatters include localized labels and customer details', () => {
  const bookingMsg = formatBookingWhatsAppMessage(
    {
      serviceIds: ['cabelos', 'noivas'],
      unitId: 'grao_para',
      date: '2026-12-28',
      time: '14:00',
      clientName: 'Camila',
      whatsapp: '(91) 99615-6672',
    },
    SERVICES,
    SALON_UNITS,
    'pt-BR',
  );
  assert.ok(bookingMsg.includes('Shopping Grão-Pará'));
  assert.ok(bookingMsg.includes('Camila'));
  assert.ok(bookingMsg.includes('Noivas'));

  const checkoutMsg = formatCheckoutWhatsAppMessage(
    [{ productId: PRODUCTS[0].id, quantity: 1 }],
    PRODUCTS,
    {
      name: 'Marina',
      whatsapp: '(91) 99615-6672',
      unitName: 'Shopping Boulevard',
      fulfillment: 'pickup',
    },
    'en-US',
  );
  assert.ok(checkoutMsg.includes('In-salon pickup'));
  assert.ok(checkoutMsg.includes(PRODUCTS[0].name['en-US']));

  const loyaltyMsg = formatLoyaltyWhatsAppMessage('Clube Lumière', 549, 'fr-FR');
  assert.ok(loyaltyMsg.includes('Clube Lumière'));

  const contactMsg = formatContactWhatsAppMessage(
    {
      name: 'Rafael',
      email: 'rafael@exemplo.com',
      whatsapp: '(91) 99615-6672',
      subject: 'Corte',
      service: 'Masculino',
      message: 'Gostaria de agendar para sexta.',
    },
    'es-ES',
  );
  assert.ok(contactMsg.includes('Rafael'));
  assert.ok(contactMsg.includes('Masculino'));
});

test('virtual attendant completes 6-step guided flow with attachments', () => {
  let state = createInitialChatState('pt-BR');
  assert.equal(state.step, 'ask_name');

  // Step 2: client name
  state = advanceChatState(state, { text: 'Meu nome é Beatriz' }, SERVICES, 'pt-BR').next;
  assert.equal(state.step, 'select_services');
  assert.equal(state.clientName, 'Beatriz');

  // Step 3: services via quick selection + typed keyword
  state = advanceChatState(
    state,
    { confirmedServices: ['cabelos'], text: 'e maquiagem também' },
    SERVICES,
    'pt-BR',
  ).next;
  assert.equal(state.step, 'additional_info');
  assert.deepEqual(state.selectedServices.sort(), ['cabelos', 'maquiagem']);

  // Step 4 -> 5: additional info with attachment -> organized summary
  state = advanceChatState(
    state,
    {
      text: 'Shopping Boulevard sábado às 15h',
      attachments: [
        {
          id: 'att-1',
          name: 'referencia-penteado.pdf',
          mimeType: 'application/pdf',
          size: 4096,
        },
      ],
    },
    SERVICES,
    'pt-BR',
  ).next;
  assert.equal(state.step, 'summary');

  const waSummary = formatChatWhatsAppMessage(state, SERVICES, 'pt-BR');
  assert.ok(waSummary.includes('Beatriz'));
  assert.ok(waSummary.includes('Cabelos'));
  assert.ok(waSummary.includes('Maquiagem'));
  assert.ok(waSummary.includes('Shopping Boulevard'));
  assert.ok(waSummary.includes('referencia-penteado.pdf'));
  assert.ok(waSummary.includes('Português (Brasil)'));

  const restarted = restartChatState('en-US').next;
  assert.equal(restarted.step, 'ask_name');
  assert.equal(restarted.clientName, '');
});

test('matchServicesFromText detects multilingual service keywords', () => {
  assert.ok(matchServicesFromText('I want a bridal suite and manicure', SERVICES, 'en-US').includes('noivas'));
  assert.ok(matchServicesFromText('I want a bridal suite and manicure', SERVICES, 'en-US').includes('manicure_pedicure'));
  assert.ok(matchServicesFromText('busco corte de hombre y barba', SERVICES, 'es-ES').includes('masculino'));
  assert.ok(matchServicesFromText('je cherche épilation', SERVICES, 'fr-FR').includes('depilacao'));

  const makeupReply = matchServicesFromText(
    'Para um evento à noite recomendo Maquiagem com pele radiante e perfeita.',
    SERVICES,
    'pt-BR',
  );
  assert.deepEqual(makeupReply, ['maquiagem']);
});

test('computeCropTransform centers focal points while clamping to image bounds', async () => {
  const { computeCropTransform } = await import('./media');
  assert.equal(computeCropTransform('50% 50%', 1), 'translate3d(0%, 0%, 0) scale(1)');
  assert.equal(computeCropTransform('20% 50%', 2.5), 'translate3d(75.00%, 0.00%, 0) scale(2.5)');
  assert.equal(computeCropTransform('0% 100%', 2), 'translate3d(50.00%, -50.00%, 0) scale(2)');
});

test('prepareSpeechText and wrapPcmInWav format clear spoken text and valid WAV audio', async () => {
  const { prepareSpeechText, wrapPcmInWav } = await import('../../server/concierge');
  const ptText = prepareSpeechText('**Maquiagem** a partir de R$ 180,00 (~60 min), das 11h às 21h.', 'pt-BR');
  assert.equal(ptText, 'Maquiagem a partir de 180 reais (cerca de 60 minutos), das 11 horas às 21 horas.');

  const fakePcm = Buffer.alloc(1024);
  const wav = wrapPcmInWav(fakePcm, 24000);
  assert.equal(wav.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(wav.subarray(8, 12).toString('ascii'), 'WAVE');
  assert.equal(wav.readUInt32LE(24), 24000);
  assert.equal(wav.readUInt32LE(40), 1024);
  assert.equal(wav.length, 44 + 1024);
});

test('Open Graph meta injector resolves build and proxy origins idempotently', async () => {
  const { injectSocialMeta, resolveBuildOrigin, resolveRequestOrigin } = await import('../../server/meta');
  assert.equal(
    resolveBuildOrigin({ APP_URL: 'MY_APP_URL', VERCEL_PROJECT_PRODUCTION_URL: 'spacebeauty.vercel.app' } as NodeJS.ProcessEnv),
    'https://spacebeauty.vercel.app',
  );
  assert.equal(
    resolveRequestOrigin({
      env: { APP_URL: 'https://fallback.run.app' } as NodeJS.ProcessEnv,
      headers: { 'x-forwarded-host': 'spacebeauty.com.br', 'x-forwarded-proto': 'https' },
    }),
    'https://spacebeauty.com.br',
  );

  const sampleHtml = [
    '<link rel="canonical" href="/" />',
    '<meta property="og:url" content="/" />',
    '<meta property="og:image" content="/assets/brand/og-space-beauty.png" />',
    '<meta property="og:image:secure_url" content="/assets/brand/og-space-beauty.png" />',
    '<meta name="twitter:url" content="/" />',
    '<meta name="twitter:image" content="/assets/brand/og-space-beauty.png" />',
    '"url": "/", "image": "/assets/brand/og-space-beauty.png", "logo": "/assets/brand/space-beauty-logo.png"',
  ].join('\n');

  const firstPass = injectSocialMeta(sampleHtml, 'https://spacebeauty.vercel.app');
  assert.ok(firstPass.includes('content="https://spacebeauty.vercel.app/assets/brand/og-space-beauty.png"'));
  assert.ok(firstPass.includes('href="https://spacebeauty.vercel.app/"'));

  const secondPass = injectSocialMeta(firstPass, 'https://ais-pre-app.run.app');
  assert.ok(secondPass.includes('content="https://ais-pre-app.run.app/assets/brand/og-space-beauty.png"'));
  assert.ok(!secondPass.includes('spacebeauty.vercel.app'));
});


