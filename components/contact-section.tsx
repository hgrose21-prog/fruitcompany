import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            문의하기
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            궁금하신 점이나 상담이 필요하시면 언제든지 연락주세요
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          <div>
            <Card>
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">회사명</label>
                    <Input placeholder="회사명을 입력하세요" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">담당자명</label>
                    <Input placeholder="담당자명을 입력하세요" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">연락처</label>
                    <Input placeholder="연락처를 입력하세요" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">문의내용</label>
                    <Textarea 
                      placeholder="문의하실 내용을 입력하세요" 
                      className="min-h-[120px]"
                    />
                  </div>
                  <Button className="w-full" size="lg">
                    문의하기
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">전화 문의</h3>
                  <p className="text-muted-foreground">02-1234-5678</p>
                  <p className="text-sm text-muted-foreground mt-1">평일 09:00 - 18:00</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">이메일 문의</h3>
                  <p className="text-muted-foreground">info@freshfruit.co.kr</p>
                  <p className="text-sm text-muted-foreground mt-1">24시간 접수 가능</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">본사 주소</h3>
                  <p className="text-muted-foreground">서울특별시 강남구 테헤란로 123</p>
                  <p className="text-sm text-muted-foreground mt-1">프레시타워 10층</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
