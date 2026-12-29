export const contact = {
  phoneDisplay: "+91 95400 66755",
  phoneRaw: "919540066755",
  email: "Kuldeepsingh@kdsure.com",
  location: "Noida · Greater Noida West · Uttar Pradesh",
  facebook: "https://www.facebook.com/profile.php?id=61569684055765&mibextid=ZbWKwL",
} as const;

export function telHref() {
  return `tel:+${contact.phoneRaw}`;
}

export function mailHref(subject = "Enquiry from kdsure.com") {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

export function whatsappHref(message: string) {
  return `https://wa.me/${contact.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function projectEnquiryMessage(projectName: string, extra?: string) {
  return `Hi KD Sure, I'm interested in ${projectName}.${
    extra ? ` ${extra}` : ""
  } Please share the floor plans, availability, pricing and payment plan.`;
}