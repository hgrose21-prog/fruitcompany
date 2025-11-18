export function ValuesSection() {
  return (
    <section id="values" className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">
            우리의 약속
          </h2>
          <p className="text-lg lg:text-xl leading-relaxed mb-12 text-pretty opacity-90">
            프레시 프룻은 고객 여러분께 최상의 과일을 공급하기 위해 
            끊임없이 노력하고 있습니다. 신선함, 품질, 신뢰를 바탕으로 
            건강한 식문화를 만들어가겠습니다.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mt-16">
            <div>
              <div className="text-5xl lg:text-6xl font-bold mb-3">100%</div>
              <div className="text-base lg:text-lg opacity-90">엄선된 품질</div>
            </div>
            <div>
              <div className="text-5xl lg:text-6xl font-bold mb-3">24시간</div>
              <div className="text-base lg:text-lg opacity-90">신선도 유지</div>
            </div>
            <div>
              <div className="text-5xl lg:text-6xl font-bold mb-3">1000+</div>
              <div className="text-base lg:text-lg opacity-90">거래처</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
