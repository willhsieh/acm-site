import Link from 'next/link'
import Image from 'next/image'

interface HeaderProps {
  activePage?: 'projects' | 'events'
}

export default function Header({ activePage }: HeaderProps) {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between">
      <Link href="/projects" className="flex items-center gap-2">
        <Image
          src="/images/design_logo_light.png"
          alt="ACM Design Logo"
          width={32}
          height={32}
        />
        <span className="text-xl font-semibold">
          <span className="text-acm-orange">acm</span>
          <span className="text-gray-800">.design</span>
        </span>
      </Link>

      <nav className="flex items-center gap-6">
        <Link
          href="#"
          className="text-acm-orange hover:text-acm-orange-light transition-colors"
        >
          About Us
        </Link>
        <Link
          href="/projects"
          className={`transition-colors ${
            activePage === 'projects'
              ? 'text-gray-800 font-medium'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Projects
        </Link>
        <Link
          href="/events"
          className={`transition-colors ${
            activePage === 'events'
              ? 'text-gray-800 font-medium'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Events
        </Link>
        <Link
          href="#"
          className="text-gray-600 hover:text-gray-800 transition-colors"
        >
          Resources
        </Link>
        <Link
          href="#"
          className="bg-acm-orange text-white px-5 py-2 rounded-full hover:bg-acm-orange-light transition-colors"
        >
          Join Us
        </Link>
      </nav>
    </header>
  )
}
