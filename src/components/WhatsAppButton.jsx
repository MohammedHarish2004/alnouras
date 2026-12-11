import { motion } from 'framer-motion';
import { getWhatsAppDetails } from '../utils/whatsapp';

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM17.78 15.96C17.54 16.64 16.38 17.27 15.83 17.35C15.33 17.42 14.7 17.45 14 17.23C13.57 17.09 13.02 16.91 12.33 16.61C9.4 15.34 7.49 12.39 7.34 12.19C7.2 12 6.15 10.61 6.15 9.18C6.15 7.75 6.9 7.05 7.17 6.75C7.44 6.46 7.76 6.38 7.96 6.38C8.16 6.38 8.36 6.38 8.53 6.39C8.71 6.4 8.95 6.32 9.19 6.89C9.43 7.47 10.02 8.91 10.09 9.06C10.17 9.21 10.22 9.38 10.11 9.58C10.01 9.78 9.96 9.91 9.81 10.08C9.66 10.25 9.5 10.46 9.36 10.59C9.21 10.74 9.06 10.9 9.23 11.19C9.4 11.49 10 12.46 10.89 13.25C12.03 14.27 12.99 14.59 13.29 14.74C13.58 14.89 13.76 14.86 13.93 14.66C14.11 14.47 14.68 13.79 14.88 13.5C15.07 13.2 15.27 13.25 15.54 13.35C15.81 13.45 17.25 14.16 17.54 14.3C17.83 14.45 18.03 14.52 18.1 14.64C18.18 14.77 18.18 15.36 17.78 15.96Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const { display, href } = getWhatsAppDetails();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${display})`}
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition-colors hover:bg-[#1EBE5D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:right-6 sm:bottom-6 sm:px-4 sm:py-3"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden text-xs font-bold tracking-wide sm:inline">
        WhatsApp
      </span>
    </motion.a>
  );
}
