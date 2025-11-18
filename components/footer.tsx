export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">프레시 프룻</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              신선하고 품질 좋은 과일을 제공하는 프리미엄 과일 유통 전문 기업입니다.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">회사</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#about" className="hover:opacity-100 transition-opacity">회사소개</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">연혁</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">인증서</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">제품</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#products" className="hover:opacity-100 transition-opacity">전체 제품</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">신제품</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">베스트</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">고객지원</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#contact" className="hover:opacity-100 transition-opacity">문의하기</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">FAQ</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">공지사항</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>© 2025 프레시 프룻. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
