import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-background-dark text-white py-32" style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
        backgroundColor: 'rgba(34, 25, 16, 0.85)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif">
            Welcome to Roast Radar
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90">
            Brewing passion into every cup since 1994
          </p>
          <Link href="/menu" className="inline-block px-10 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-lg font-semibold shadow-lg">
            View Menu
          </Link>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-20 bg-background-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-light mb-4 font-serif">Our Signature Drinks</h2>
            <p className="text-text-light/70 text-lg">Handcrafted with love and expertise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Espresso", desc: "Strong, concentrated coffee", price: "Rp 20.000", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop" },
              { name: "Cappuccino", desc: "Espresso with steamed milk and foam", price: "Rp 25.000", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop" },
              { name: "Latte", desc: "Espresso with steamed milk", price: "Rp 25.000", img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=300&fit=crop" },
              { name: "Americano", desc: "Espresso diluted with hot water", price: "Rp 22.000", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop" },
            ].map((item) => (
              <div key={item.name} className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="h-48 overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-text-light mb-2">{item.name}</h3>
                  <p className="text-text-light/70 text-sm mb-4">{item.desc}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-bold text-lg">{item.price}</span>
                    <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-sm font-semibold">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/menu" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-lg font-semibold shadow-md">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
