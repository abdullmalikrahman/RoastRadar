export default function AboutPage() {
  return (
    <main className="bg-background-light">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center" style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
        <div className="absolute inset-0 bg-background-dark/70"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-6xl font-bold mb-4 font-serif">Our Story</h1>
          <p className="text-2xl">Brewing passion since 1994</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-text-light mb-6 font-serif">The Beginning</h2>
              <p className="text-lg text-text-light/80 leading-relaxed mb-4">
                Kafé started as a small coffee shop in the heart of the city, driven by a passion for exceptional coffee and community. 
                Our founder, inspired by travels through coffee-growing regions, envisioned a space where people could experience 
                the art of coffee-making.
              </p>
              <p className="text-lg text-text-light/80 leading-relaxed">
                Today, we continue that tradition, sourcing the finest beans and crafting each cup with the same dedication that 
                started it all.
              </p>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop" 
                alt="Coffee Shop Interior" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center text-text-light mb-16 font-serif">Our Journey</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="text-5xl font-bold text-primary mb-4">1994</div>
                <h3 className="text-2xl font-bold text-text-light mb-3">First Location</h3>
                <p className="text-text-light/70">
                  Opened our first café with a vision to serve exceptional coffee and create a welcoming community space.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="text-5xl font-bold text-primary mb-4">2005</div>
                <h3 className="text-2xl font-bold text-text-light mb-3">Expansion</h3>
                <p className="text-text-light/70">
                  Grew to multiple locations across the city, bringing our passion for coffee to more communities.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="text-5xl font-bold text-primary mb-4">2020</div>
                <h3 className="text-2xl font-bold text-text-light mb-3">Sustainability</h3>
                <p className="text-text-light/70">
                  Committed to 100% sustainably sourced beans and eco-friendly practices throughout our operations.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="bg-white rounded-xl p-12 shadow-lg">
            <h2 className="text-4xl font-bold text-center text-text-light mb-12 font-serif">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-text-light mb-3">Quality</h3>
                <p className="text-text-light/70">Every cup is crafted with precision using the finest ingredients</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-text-light mb-3">Community</h3>
                <p className="text-text-light/70">Building connections and creating a welcoming space for all</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-text-light mb-3">Sustainability</h3>
                <p className="text-text-light/70">Committed to ethical sourcing and environmental responsibility</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
