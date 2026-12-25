import { site } from "@/lib/site";
import { toIntl } from "@/lib/phone";

export type BookingInfo = {
  reference: string;
  name: string;
  phone: string;
  service: string;
  address: string;
  date: string;
  message: string;
};

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function row(label: string, value: string, multiline = false) {
  if (!value) return "";
  const safe = multiline ? esc(value).replace(/\n/g, "<br>") : esc(value);
  return `<tr>
    <td style="padding:12px 0;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;width:110px;vertical-align:top;">${label}</td>
    <td style="padding:12px 0;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:15px;font-weight:600;">${safe}</td>
  </tr>`;
}

function button(href: string, label: string, bg: string, color: string) {
  return `<a href="${href}" style="display:inline-block;margin:4px 8px 4px 0;padding:12px 18px;background:${bg};color:${color};text-decoration:none;border-radius:10px;font-weight:700;font-size:14px;">${label}</a>`;
}

export function bookingEmailHtml(b: BookingInfo) {
  const waText = `Hello ${b.name}, this is ${site.name}. We received your ${b.service} request (ref ${b.reference}).`;
  const wa = `https://wa.me/${toIntl(b.phone)}?text=${encodeURIComponent(waText)}`;
  const tel = `tel:${b.phone.replace(/[^0-9+]/g, "")}`;
  const dashboard = `${site.url}/admin`;

  return `<div style="background:#f3f7ff;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
    <tr>
      <td style="background-color:#0b1b3a;background-image:linear-gradient(135deg,#0b1b3a,#1d57f0);padding:28px 24px;color:#ffffff;">
        <div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#bcd3ff;">New booking</div>
        <div style="font-size:26px;font-weight:800;margin-top:6px;">${esc(b.service)}</div>
        <div style="margin-top:12px;display:inline-block;background:#ff7a1a;color:#0f172a;font-weight:800;font-size:13px;padding:5px 12px;border-radius:999px;">Ref ${esc(b.reference)}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${row("Customer", b.name)}
          ${row("Phone", b.phone)}
          ${row("Address", b.address)}
          ${row("Preferred date", b.date)}
          ${row("Problem", b.message, true)}
        </table>
        <div style="margin-top:22px;">
          ${button(tel, "Call customer", "#1d57f0", "#ffffff")}
          ${button(wa, "WhatsApp customer", "#15803d", "#ffffff")}
          ${button(dashboard, "Open dashboard", "#0f172a", "#ffffff")}
        </div>
      </td>
    </tr>
    <tr>
      <td style="background:#f8fafc;padding:16px 24px;color:#64748b;font-size:12px;">
        Sent automatically by the ${esc(site.name)} website.
      </td>
    </tr>
  </table>
</div>`;
}
