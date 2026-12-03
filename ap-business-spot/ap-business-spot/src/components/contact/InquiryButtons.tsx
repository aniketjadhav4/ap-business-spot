import { Mail, MessageCircle } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { emailInquiryHref, whatsappInquiryHref } from "@/lib/inquiry";
import { cn } from "@/lib/cn";

/** "Inquire on WhatsApp" and "Inquire by Email" buttons, pre-filled for a service. */
export function InquiryButtons({
  service,
  size = "md",
  dark = false,
  className,
}: {
  /** Service name put in the pre-filled message. Omit for a general inquiry. */
  service?: string;
  size?: "md" | "lg";
  /** Use on dark backgrounds. */
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <a
        href={whatsappInquiryHref(service)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses(dark ? "accent" : "primary", size)}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        Inquire on WhatsApp
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a href={emailInquiryHref(service)} className={buttonClasses(dark ? "outline-dark" : "secondary", size)}>
        <Mail className="size-4" aria-hidden="true" />
        Inquire by Email
      </a>
    </div>
  );
}
