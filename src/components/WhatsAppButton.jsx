import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../utils/inquiry'

export default function WhatsAppButton() {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1FA855] p-4 text-white shadow-[0_12px_30px_-6px_rgba(31,168,85,.7)] transition hover:scale-105 sm:bottom-7 sm:right-7">
      <span className="absolute inset-0 animate-ping rounded-full bg-[#1FA855] opacity-20 motion-reduce:hidden" />
      <MessageCircle className="relative" size={28} />
      <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold transition-all duration-500 group-hover:max-w-[200px] group-hover:pr-1 sm:block">Chat on WhatsApp</span>
    </a>
  )
}
