export function Hero() {
  const heroImage = "/Hero/Julia.png";

  return (
    <section className="relative py-16 md:py-28 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 order-2 md:order-1">
            <div className="inline-block">
              <span className="px-4 py-2 bg-secondary/20 text-secondary font-semibold rounded-full text-sm">
                12 Weeks • 486 Hours
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-balance leading-tight">
              Learning by Doing:
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                My Intern Journey
              </span>
            </h1>

            <p className="text-xl text-foreground/70 max-w-xl leading-relaxed">
              Dive into my experiences as an Intern student navigating the world of work. From daily tasks to unexpected challenges, this blog captures everything I’m learning, exploring, and achieving while gaining hands-on experience in a real professional setting.
            </p>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-white rounded-3xl p-4 md:p-8 shadow-2xl overflow-hidden">
                <img
                  src={heroImage}
                  alt="Hero"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
