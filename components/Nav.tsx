import Link from 'next/link';
import Image from 'next/image';
import { HOSPITAL_URL } from '@/lib/api';

export default function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="brand">
        <Image src="/logo.jpg" alt="" width={44} height={44} priority />
        <span>TibaBook</span>
      </Link>
      <nav><a href={HOSPITAL_URL}>For hospitals</a></nav>
    </header>
  );
}
