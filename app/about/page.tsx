export default function AboutPage() {
  return (
    <main className="flex-grow">
      {/* Hero Section with Parallax */}
      <section
        className="relative h-[50vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCC1ebXCwf79UNkjE9WL1CZbnEQ6qTwskKyabK7ooptgaI3yuXzAFmbfnCSGgQ95W0antYyfIQvmh1-JsEbsZwiK2QiJ36FOfsT8SIodySQcH6limbGrPo3Q8YKmvieXPe3KrgBH-kWSz1rvNLRyhHQERblpJ_BOhkLPMs7C4xRHqf46nBWP0Eh5wtIaX7RQ8AQO_LUozD65fTM8GPrIxn8A682Bj_0k0LBwn6NMQwkJ4DlrWXs9yYihkt-oOZ8HTLwczQTM8bQjbK9')",
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative animate-fadeInUp z-10 p-8">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white">Our Story</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-white/90 font-light">
            Brewing passion and community, one cup at a time.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32 bg-creamy dark:bg-background-dark">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="animate-slideInLeft">
              <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                More Than Just Coffee
              </h2>
              <div className="space-y-6 text-lg text-warm-brown/80 dark:text-text-dark/80 font-light">
                <p>
                  Founded in 2010, Kafé was born from a simple dream: to create a welcoming space
                  where community and exceptional coffee could come together. We began by
                  meticulously sourcing beans from sustainable farms, believing in fair
                  partnerships and unparalleled quality from the very start.
                </p>
                <p>
                  What started as a humble kiosk has blossomed into a beloved café, a sanctuary for
                  connection, conversation, and flavor. Every roast tells a story of our dedication
                  and a relentless pursuit of the perfect cup.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 animate-slideInRight">
              <div className="col-span-2 rounded-xl shadow-2xl overflow-hidden">
                <img
                  alt="Barista making coffee"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrZRjuB9x7N0d4BWLOmRtCwZSYkTWA50b6iD2eW4PSMs5y8W-HwcAF7a_KtPRK2tTTgJ13Fh4WdHuzGPDcgT-m1nArWUcwkvfxEZy_5ZuRG6FulAAyEO2i6x3t0zY_mzPoot4Euu2BsfpVIAj7NtCTIxYwMOgYlgDAehxzK0JSUiXwFhDmwY78Cm2x6H2HbqTML4f8vJuqi3d1V6PdR4HWUE7MbemiUzVIfiuu6co0I-XGMo_Chr7Ugn6aGwq9445F8PsdwhduzL0n"
                />
              </div>
              <div className="rounded-xl shadow-2xl overflow-hidden">
                <img
                  alt="Coffee beans"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb3Mo2K5ct4gxVd4mCIDg1NJ0Tm6WC-PppYlvtyipKefv3kqJK4PP-_YXERvCH7n-bF471L9XbMN5Z0U-CKl_HAd9MsW3QKHToUJKdJkdvNuuW0t9FFmdc1M5DLCahAlyBpl0pwdbX9XEa6joq32B7WVDRu6K9on1uydIuhPvRhlZhgtcMJTfV14C7GFa4cM3XW7OYQL33UixylXvzXaEgYGOe1Ro6AZdGjQpma-0sIpg7X5FbsrvP49CewVQGP_PS5L25J7k9lQPE"
                />
              </div>
              <div className="rounded-xl shadow-2xl overflow-hidden">
                <img
                  alt="Latte art"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbQRWdLoc_XyM3RXB-o4623aTPm1ZIrB2owNm1uYfq4yjf5G1xmbYALznXTHqIQKTfmQ3Ng3r8rbooUR4uPE_gmOIAyqiO-ZRelOxlx4hnQCSmo6Qw0O3CeKA8LxG014ARJrb01Gy3BZBV8_IWjBEAgGsUXGct4Qr3ma91cjNhpY_Cm1J689LqS9XvSgkb5eEWx_FuVUI3oimWC0DlJcH0Jh5l0Zy1EQBgQzQ0oe-YCnmmHcU8f1rApqPpKsWo7epI6wwbXYtYsf"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-32 bg-white/50 dark:bg-background-dark/50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl font-serif font-bold text-primary">Our Journey Through Time</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-warm-brown/80 dark:text-text-dark/80 font-light">
              A timeline of our passion and progress.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 -ml-0.5 w-1 h-full bg-primary/20" aria-hidden="true"></div>

            <div className="relative space-y-16">
              {/* Timeline Item 1 */}
              <div className="relative flex items-center group">
                <div className="w-1/2 pr-8 text-right">
                  <div className="animate-slideInLeft bg-white dark:bg-warm-brown p-6 rounded-lg shadow-xl border-l-4 border-primary">
                    <h3 className="font-bold text-xl text-primary/90 dark:text-primary">The Beginning</h3>
                    <p className="mt-2 text-warm-brown/80 dark:text-text-dark/80 font-light">
                      A small kiosk with a big dream: to serve the best coffee in town.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                    2010
                  </div>
                </div>
                <div className="w-1/2"></div>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative flex items-center group">
                <div className="w-1/2"></div>
                <div className="absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                    2015
                  </div>
                </div>
                <div className="w-1/2 pl-8 text-left">
                  <div className="animate-slideInRight bg-white dark:bg-warm-brown p-6 rounded-lg shadow-xl border-r-4 border-primary">
                    <h3 className="font-bold text-xl text-primary/90 dark:text-primary">First Expansion</h3>
                    <p className="mt-2 text-warm-brown/80 dark:text-text-dark/80 font-light">
                      We moved into our first full-fledged café, creating a home for our growing community.
                    </p>
                  </div>
                </div>
              </div>

              {/* Timeline Item 3 */}
              <div className="relative flex items-center group">
                <div className="w-1/2 pr-8 text-right">
                  <div className="animate-slideInLeft bg-white dark:bg-warm-brown p-6 rounded-lg shadow-xl border-l-4 border-primary">
                    <h3 className="font-bold text-xl text-primary/90 dark:text-primary">Going Digital</h3>
                    <p className="mt-2 text-warm-brown/80 dark:text-text-dark/80 font-light">
                      Launched our digital menu and ordering system to better serve our customers.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                    2020
                  </div>
                </div>
                <div className="w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 md:py-32 bg-creamy dark:bg-background-dark">
        <div className="container mx-auto px-6 lg:px-8 text-center animate-fadeInUp">
          <h2 className="text-4xl font-serif font-bold text-primary mb-6">From Our Founder</h2>
          <blockquote className="max-w-4xl mx-auto">
            <p className="text-2xl md:text-3xl font-light italic text-warm-brown/90 dark:text-text-dark/90 leading-relaxed">
              "Coffee is a universal language. It brings people together, sparks conversations, and
              creates moments of simple joy. That's what we've always aimed to cultivate at
              Kafé—a space that feels like a second home."
            </p>
            <footer className="mt-10">
              <img
                alt="Founder"
                className="mx-auto h-28 w-28 rounded-full object-cover shadow-2xl border-4 border-white dark:border-warm-brown"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiVdO40VrnV4-IBxH5baxRbkmX1olhrJNp7MNwSK5jR0xauHDal1EPjknrpPQb6eG2PnMcy_lB2nHDBUEFOkIw0xpm96H1zLoTFSJbqgaYAv1AMcsfLUvepHSQxfMacZOr8nZwr2UdIGKBJjx1OPtSkzd8dmn1qPcnVF98ZAdmoAe_AcEYQ39Lnw_4NR-Tqnh15k5vvBP2Kh9qJQW-Z5aej23hAPyDxSclOJm8XDZCQgoCjbkHWP2IqFFBk5Kdi-7iOco_MFruNFTV"
              />
              <div className="mt-5">
                <h4 className="text-2xl font-bold text-primary">Jane Doe</h4>
                <p className="text-lg text-warm-brown/70 dark:text-text-dark/70">Founder & Head Roaster</p>
              </div>
            </footer>
          </blockquote>
        </div>
      </section>
    </main>
  );
}
