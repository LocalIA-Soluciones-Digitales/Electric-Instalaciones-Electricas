import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const LEADS_CLIENTE_ID = process.env.LEADS_CLIENTE_ID;

const supabase =
  SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
    : null;

export type ClickEventType = "tel_click" | "whatsapp_click";

interface ClickEvent {
  eventType: ClickEventType;
  path: string;
  label?: string;
  deviceType: "desktop" | "mobile" | "tablet";
}

/**
 * Best-effort insert into the shared panel-centralizado `visits` table, usando
 * los mismos event_type ("tel_click"/"whatsapp_click") que ya registran otros
 * negocios de LocalIA, para poder contar los clics desde ese panel.
 * Nunca lanza: igual que insertLeadForDashboard(), no debe bloquear ni hacer
 * fallar el aviso real por email/Telegram.
 */
export async function insertClickEvent(event: ClickEvent) {
  if (!supabase || !LEADS_CLIENTE_ID) return;

  try {
    await supabase.from("visits").insert({
      cliente_id: LEADS_CLIENTE_ID,
      session_id: crypto.randomUUID(),
      event_type: event.eventType,
      path: event.path,
      label: event.label || null,
      device_type: event.deviceType,
    });
  } catch (err) {
    console.error("No se pudo registrar el clic en el panel centralizado:", err);
  }
}
