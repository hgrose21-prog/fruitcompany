import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl lg:text-3xl font-bold text-primary">
              프레시 프룻
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm lg:text-base text-foreground hover:text-primary transition-colors">
              회사소개
            </Link>
            <Link href="#products" className="text-sm lg:text-base text-foreground hover:text-primary transition-colors">
              제품
            </Link>
            <Link href="#values" className="text-sm lg:text-base text-foreground hover:text-primary transition-colors">
              핵심가치
            </Link>
            <Link href="#contact" className="text-sm lg:text-base text-foreground hover:text-primary transition-colors">
              문의하기
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button className="hidden md:inline-flex">
              상담 신청
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
