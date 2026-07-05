const Contact = () => {
  return (
    <div className="bg-slate-950 text-white min-h-screen pt-28 pb-16 font-sans ">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Contact <span className="text-orange-500">Support</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            Have a question about your subscription, streaming quality, or
            content requests? Drop us a message!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Contact details */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-900 space-y-4">
              <h3 className="text-lg font-bold text-orange-500">
                Customer Support
              </h3>
              <p className="text-sm text-slate-400">
                Our customer support team is available 24/7 to resolve account
                issues.
              </p>
              <div className="text-sm space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-orange-500">☎️</span>
                  <a
                    href="teal:000-800-919-1743"
                    className="hover:underline text-slate-300"
                  >
                    000-800-919-1743 (Toll-Free)
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-orange-500">✉️</span>
                  <a
                    href="mailto:support@aniflix@gmail.com"
                    className="hover:underline text-slate-300"
                  >
                    support@aniflix.com
                  </a>
                </p>
              </div>
            </div>
            <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-900 space-y-3">
              <h3 className="text-lg font-bold text-orange-500">
                Social Support
              </h3>
              <p className="text-sm text-slate-400">
                Join our Discord community or Tweet at us for real-time
                streaming status updates.
              </p>
              <div className="flex gap-4 pt-1">
                <a
                  href="#"
                  className="text-sm font-semibold text-orange-400 hover:text-orange-300 hover:underline"
                >
                  @AniflixHelp
                </a>
                <a
                  href="#"
                  className="text-sm font-semibold text-orange-400 hover:text-orange-300 hover:underline"
                >
                  Discord Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
