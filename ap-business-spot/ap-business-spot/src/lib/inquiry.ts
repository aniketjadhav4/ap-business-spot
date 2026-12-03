import { siteConfig } from "@/config/site";

/** Message pre-filled in WhatsApp / email when someone taps an inquiry button. */
function inquiryText(service?: string): string {
  return service
    ? `Hi ${siteConfig.name}, I would like to inquire about ${service}.`
    : `Hi ${siteConfig.name}, I would like to discuss a project.`;
}

export function whatsappInquiryHref(service?: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(inquiryText(service))}`;
}

export function emailInquiryHref(service?: string): string {
  const subject = service ? `Inquiry: ${service}` : "Project inquiry";
  const body = `${inquiryText(service)}\n\nMy name:\nMy business:\nWhat I need:`;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
