import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/fresh-colorful-fruits-display-market.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-foreground/40" />
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
          매일 아침 신선함을
          <br />
          여러분의 식탁에
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
          엄선된 품질, 신뢰할 수 있는 공급, 건강한 삶을 위한 프레시 프룻
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-base lg:text-lg px-8">
            <Link href="#products">
            제품 둘러보기
            <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-base lg:text-lg px-8 bg-white/10 backdrop-blur-sm border-white/40 text-white hover:bg-white/20 hover:text-white"
          >
            <Link href="#about">회사소개</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
