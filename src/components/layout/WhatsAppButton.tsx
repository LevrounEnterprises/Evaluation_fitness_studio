import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "+919514405144";
  const message = "Hi, I'm interested in a premium membership at Evolutions. Can I book a private consultation?";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all hover:scale-110 active:scale-95 group overflow-hidden border-2 border-white/20"
      title="Access Member Concierge"
    >
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
      <MessageCircle size={32} fill="white" className="relative z-10" />
    </a>
  );
}
