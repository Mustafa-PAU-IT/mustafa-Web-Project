import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { inter,lusitana } from './ui/fonts';
import Image from 'next/image';
export default function Page() {
  return (
   <div>
    <p className={`${lusitana.className} text-xl text-gray-800 `}>
      Welcome to Mustafa next.js dashboard
    </p>
       <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
      {/* Add Hero Images Here */}
      <Image
        src="/Web-Application.jpg"
        width={1000}
        height={760}
        className="hidden md:block"
        alt="Screenshots of the dashboard project showing desktop version"
      />
    </div>
    <Link href="/dashboard" className="flex items-center gap-2 text-blue-600 hover:text-blue-800">
      Go to Dashboard
     
    </Link>
   </div>
  );
}
