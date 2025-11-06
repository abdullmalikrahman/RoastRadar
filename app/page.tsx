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

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-text-light mb-6 font-serif">Our Story</h2>
              <p className="text-text-light/80 text-lg mb-6 leading-relaxed">
                Since 1994, we've been passionate about serving the finest coffee to our community. 
                Every cup is crafted with precision and care, using only the highest quality beans 
                sourced from sustainable farms around the world.
              </p>
              <p className="text-text-light/80 text-lg mb-8 leading-relaxed">
                Our expert baristas bring years of experience and dedication to every drink, 
                ensuring that each visit to Kafé is a memorable experience.
              </p>
              <Link href="/about" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                Learn More About Us
              </Link>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=400&fit=crop" 
                alt="Coffee Shop" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">Visit Us Today</h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the perfect blend of quality, atmosphere, and service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu" className="px-8 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition font-semibold">
              View Menu
            </Link>
            <Link href="/contact" className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary transition font-semibold">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
