import { Card, CardContent } from '@/components/ui/card'
import { Leaf, Heart, Truck } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            프레시 프룻을 선택하는 이유
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            고객의 건강과 행복을 최우선으로 생각하며, 
            최상의 품질을 제공하기 위해 노력합니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold mb-4">신선한 품질</h3>
              <p className="text-muted-foreground leading-relaxed">
                매일 아침 수확한 신선한 과일만을 엄선하여 공급합니다. 
                농장에서 식탁까지 최단 시간 배송으로 최상의 신선도를 유지합니다.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold mb-4">믿을 수 있는 품질</h3>
              <p className="text-muted-foreground leading-relaxed">
                까다로운 품질 검사를 거친 프리미엄 과일만을 취급합니다. 
                안전하고 건강한 먹거리를 제공하기 위해 최선을 다합니다.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold mb-4">빠른 배송</h3>
              <p className="text-muted-foreground leading-relaxed">
                전국 어디든 신속하고 안전하게 배송합니다. 
                신선도 유지를 위한 특수 포장과 콜드체인 시스템을 운영합니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
