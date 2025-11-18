export function ProductsSection() {
  const products = [
    {
      title: '프리미엄 사과',
      description: '당도 높고 아삭한 국내산 프리미엄 사과',
      image: '/premium-red-apples.jpg'
    },
    {
      title: '달콤한 딸기',
      description: '비타민이 풍부한 신선한 딸기',
      image: '/fresh-strawberries.png'
    },
    {
      title: '신선한 오렌지',
      description: '비타민C가 가득한 수입 오렌지',
      image: '/juicy-oranges.jpg'
    },
    {
      title: '달콤한 수박',
      description: '여름철 인기 과일 수박',
      image: '/fresh-watermelon.jpg'
    },
  ]

  return (
    <section id="products" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-balance">
            신선한 과일 제품
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            엄선된 국내외 프리미엄 과일을 만나보세요
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-muted">
                <img 
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold mb-2">{product.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
