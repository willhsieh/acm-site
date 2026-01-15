import Header from './Header'
import Footer from './Footer'

interface LayoutProps {
  children: React.ReactNode
  activePage?: 'projects' | 'events'
}

export default function Layout({ children, activePage }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header activePage={activePage} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
