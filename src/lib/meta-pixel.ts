import { CHECKOUT } from "@/config/oferta";
import { trackFunnelEvent } from "@/lib/tracking";

type MetaEventParams = Record<
  string,
  string | number | boolean | string[] | undefined
>;

type Fbq = ((
  action: "track" | "trackCustom",
  eventName: string,
  params?: MetaEventParams,
  options?: { eventID: string },
) => void) & {
  getState?: () => { pixels?: Array<{ id: string | number }> };
};

type TrackupPlanChoice = (options: {
  url?: string;
  value?: number;
  currency?: string;
}) => string | undefined;

declare global {
  interface Window {
    fbq?: Fbq;
    trackupPlanChoice?: Record<string, TrackupPlanChoice>;
  }
}

const CURRENCY = "BRL";
const PRODUCT_NAME = "Formação Mecânico Automotivo";

// Mesmo produto do script do TrackUp carregado em src/routes/__root.tsx.
// O TrackUp usa esse ID como content_ids do PageView/ViewContent/InitiateCheckout,
// então os eventos do site usam o mesmo para não fragmentar o produto na Meta.
const TRACKUP_PRODUCT_ID = "de2cc60f-8ac4-44a3-bca8-b629f613aa12";

type PlanId = "basico" | "upsell_profissional" | "profissional";

const PLAN_NAMES: Record<PlanId, string> = {
  basico: "Plano Básico",
  upsell_profissional: "Plano Profissional - Oferta Especial",
  profissional: "Plano Profissional",
};

const PLAN_CHECKOUT_URLS: Record<PlanId, string> = {
  basico: CHECKOUT.BASIC_CHECKOUT_URL,
  upsell_profissional: CHECKOUT.UPSELL_PRO_CHECKOUT_URL,
  profissional: CHECKOUT.PRO_CHECKOUT_URL,
};

// O fbq só existe depois que o TrackUp busca a configuração do pixel no
// servidor e inicializa. Evento disparado antes disso era descartado em
// silêncio; agora ele espera na fila até o pixel estar pronto.
type QueuedEvent = {
  action: "track" | "trackCustom";
  eventName: string;
  params: MetaEventParams;
  options?: { eventID: string };
};

const eventQueue: QueuedEvent[] = [];
let flushTimer: number | null = null;
let flushWaitedMs = 0;

function pixelReady(): boolean {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return false;
  }
  try {
    return (window.fbq.getState?.().pixels?.length ?? 0) > 0;
  } catch {
    return false;
  }
}

function flushEventQueue() {
  const ready = pixelReady();
  // Depois de 15s, manda mesmo sem confirmar a inicialização: o stub do
  // fbq enfileira a chamada e ela sai quando o fbevents.js carregar.
  const giveUpWaiting = flushWaitedMs >= 15000;
  if (!ready && !giveUpWaiting) return;

  if (flushTimer !== null) {
    window.clearInterval(flushTimer);
    flushTimer = null;
  }
  flushWaitedMs = 0;

  if (typeof window.fbq !== "function") {
    eventQueue.length = 0;
    return;
  }
  for (const event of eventQueue.splice(0)) {
    window.fbq(event.action, event.eventName, event.params, event.options);
  }
}

function sendMetaEvent(
  action: "track" | "trackCustom",
  eventName: string,
  params: MetaEventParams,
  options?: { eventID: string },
) {
  if (typeof window === "undefined") return;
  eventQueue.push({ action, eventName, params, options });
  flushEventQueue();
  if (eventQueue.length > 0 && flushTimer === null) {
    flushTimer = window.setInterval(() => {
      flushWaitedMs += 250;
      flushEventQueue();
    }, 250);
  }
}

function newEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function trackViewPlans(
  position: "hero" | "cta_final" | "video" | "secao_profissional",
) {
  sendMetaEvent("trackCustom", "view_plans", {
    content_name: PRODUCT_NAME,
    content_ids: [TRACKUP_PRODUCT_ID],
    cta_position: position,
  });
  trackFunnelEvent("view_plans", position, { position });
}

export function trackSelectPlan(plan: PlanId, value: number, position: string) {
  sendMetaEvent("trackCustom", "select_plan", {
    content_name: PLAN_NAMES[plan],
    content_type: "product",
    content_ids: [TRACKUP_PRODUCT_ID],
    plan,
    value,
    currency: CURRENCY,
    cta_position: position,
  });
  trackFunnelEvent("select_plan", plan, { plan, value, position });
}

export function trackUpsellView() {
  sendMetaEvent("track", "ViewContent", {
    content_name: PLAN_NAMES.upsell_profissional,
    content_type: "product",
    content_ids: [TRACKUP_PRODUCT_ID],
    plan: "upsell_profissional",
    value: 18.9,
    currency: CURRENCY,
  });
}

export function trackInitiateCheckout(plan: PlanId, value: number) {
  trackFunnelEvent(
    "checkout_click",
    plan,
    { plan, value },
    { keepalive: true },
  );

  if (typeof window === "undefined") return;

  // O InitiateCheckout oficial é o do TrackUp: ele gera um event_id, manda
  // o evento pelo navegador (trackSingle) e pelo servidor (API de
  // Conversões) com o mesmo ID, e a Meta deduplica. Disparar fbq direto
  // aqui, sem eventID, contava o clique duas vezes ou nenhuma.
  // O script do TrackUp não reconhece checkout.kitpro.store como checkout,
  // então o clique precisa ser registrado por esta chamada explícita.
  const recordChoice = () =>
    window.trackupPlanChoice?.[TRACKUP_PRODUCT_ID]?.({
      url: PLAN_CHECKOUT_URLS[plan],
      value,
      currency: CURRENCY,
    });

  if (recordChoice() !== undefined) return;

  // Script do TrackUp ainda carregando. Os botões de checkout ficam abaixo
  // da dobra ou atrás do modal, então na prática ele já carregou; esta
  // espera é só uma rede de segurança para clique muito rápido.
  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (recordChoice() !== undefined) {
      window.clearInterval(timer);
      return;
    }
    if (attempts >= 30) {
      window.clearInterval(timer);
      // TrackUp não carregou (bloqueador, rede): pelo menos o evento do
      // navegador sai, com eventID para uma eventual deduplicação.
      sendMetaEvent(
        "track",
        "InitiateCheckout",
        {
          content_name: PLAN_NAMES[plan],
          content_type: "product",
          content_ids: [TRACKUP_PRODUCT_ID],
          plan,
          num_items: 1,
          value,
          currency: CURRENCY,
        },
        { eventID: newEventId() },
      );
    }
  }, 100);
}
