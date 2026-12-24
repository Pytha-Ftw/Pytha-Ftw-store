import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
  try {
    const { phone, recoveryEmail } = await req.json();
    if (!/^\d{10}$/.test(String(phone || "")) || !String(recoveryEmail || "").includes("@")) return Response.json({ message: "Invalid recovery details." }, { status: 400, headers: cors });
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: profile } = await admin.from("customer_profiles").select("auth_email,recovery_email").eq("phone", phone).maybeSingle();
    // Use a generic response so this endpoint does not reveal which phone numbers have accounts.
    const generic = { message: "If the details match, a password reset link will be sent to your recovery email." };
    if (!profile || profile.recovery_email.toLowerCase() !== String(recoveryEmail).toLowerCase()) return Response.json(generic, { headers: cors });
    const { data, error } = await admin.auth.admin.generateLink({ type: "recovery", email: profile.auth_email, options: { redirectTo: Deno.env.get("SITE_URL")! } });
    if (error || !data.properties?.action_link) throw error || new Error("Could not generate reset link");
    const sent = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: Deno.env.get("RESET_FROM_EMAIL"), to: [profile.recovery_email], subject: "Reset your PYTHA FTW password", html: `<p>We received a password reset request for your PYTHA FTW account.</p><p><a href="${data.properties.action_link}">Reset your password</a></p><p>If you did not request this, ignore this email.</p>` }) });
    if (!sent.ok) throw new Error("Reset email could not be sent");
    return Response.json(generic, { headers: cors });
  } catch (_e) { return Response.json({ message: "Password reset is temporarily unavailable. Please contact PYTHA FTW support." }, { status: 500, headers: cors }); }
});
