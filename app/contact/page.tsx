export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">Contact Us</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-primary/70 dark:text-primary/60">
          We'd love to hear from you! Send us a message and we'll get back to you as soon as possible.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white/50 dark:bg-background-dark/50 p-8 rounded-lg shadow-md md:order-2">
          <form action="#" className="space-y-6" method="POST">
            <div>
              <label className="block text-sm font-medium text-primary" htmlFor="name">
                Full Name
              </label>
              <div className="mt-1">
                <input
                  autoComplete="name"
                  className="form-input block w-full rounded-lg border-primary/20 dark:border-primary/30 bg-background-light dark:bg-background-dark py-2 px-4 text-sm focus:border-primary focus:ring-primary"
                  id="name"
                  name="name"
                  type="text"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary" htmlFor="email">
                Email Address
              </label>
              <div className="mt-1">
                <input
                  autoComplete="email"
                  className="form-input block w-full rounded-lg border-primary/20 dark:border-primary/30 bg-background-light dark:bg-background-dark py-2 px-4 text-sm focus:border-primary focus:ring-primary"
                  id="email"
                  name="email"
                  type="email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary" htmlFor="message">
                Message
              </label>
              <div className="mt-1">
                <textarea
                  className="form-textarea block w-full rounded-lg border-primary/20 dark:border-primary/30 bg-background-light dark:bg-background-dark py-2 px-4 text-sm focus:border-primary focus:ring-primary"
                  id="message"
                  name="message"
                  rows={4}
                ></textarea>
              </div>
            </div>

            <div>
              <button
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                type="submit"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-8 md:order-1">
          <div>
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">location_on</span> Address
            </h3>
            <p className="mt-2 text-primary/80 dark:text-primary/70">
              123 Coffee Street, Jakarta, Indonesia 12345
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">call</span> Phone
            </h3>
            <p className="mt-2 text-primary/80 dark:text-primary/70">(+62) 21 1234 5678</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">email</span> Email
            </h3>
            <p className="mt-2 text-primary/80 dark:text-primary/70">hello@kafe.com</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">schedule</span> Opening Hours
            </h3>
            <p className="mt-2 text-primary/80 dark:text-primary/70">Monday - Friday: 8:00 AM - 8:00 PM</p>
            <p className="mt-1 text-primary/80 dark:text-primary/70">Saturday - Sunday: 9:00 AM - 9:00 PM</p>
          </div>
        </div>
      </div>
    </main>
  );
}
