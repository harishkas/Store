import { ChatBubbleBottomCenterTextIcon, PhoneIcon } from '@heroicons/react/24/solid';
import { business } from '@/lib/constants';

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
      <a
        href={business.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-semibold text-white shadow-soft"
      >
        <ChatBubbleBottomCenterTextIcon className="h-5 w-5" /> WhatsApp
      </a>
      <a
        href={business.telLink}
        className="flex items-center gap-2 rounded-full bg-brandOrange px-4 py-3 text-sm font-semibold text-white shadow-soft"
      >
        <PhoneIcon className="h-5 w-5" /> Call Now
      </a>
    </div>
  );
}
