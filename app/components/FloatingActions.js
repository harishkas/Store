import { ChatBubbleLeftRightIcon, PhoneIcon } from '@heroicons/react/24/solid';
import { tel, whatsapp } from './data';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-5 sm:right-5">
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-[#25D366] p-4 text-white shadow-soft transition hover:scale-105"
        aria-label="WhatsApp now"
      >
        <ChatBubbleLeftRightIcon className="h-6 w-6" />
      </a>
      <a
        href={tel}
        className="rounded-full bg-brandOrange p-4 text-white shadow-soft transition hover:scale-105"
        aria-label="Call now"
      >
        <PhoneIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
