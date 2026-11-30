import { Phone } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '../ui/Button';

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-ink/[0.06] bg-white/90 py-2 pl-5 pr-2 shadow-lg backdrop-blur-md">
        <Link href="/" className="block shrink-0">
          <Image
            src="/transperent_logo.webp"
            alt="Autovaldika logotipas"
            width={1122}
            height={222}
            priority
            sizes="(max-width: 640px) 150px, 190px"
            className="h-[28px] w-auto sm:h-[34px]"
          />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="https://www.facebook.com/profile.php?id=100065069947682#"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full text-brand transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Facebook"
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </Link>
          <Button href="tel:+37061881791" variant="dark" aria-label="Skambinti +370 618 81791">
            <Phone size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Skambinti</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
