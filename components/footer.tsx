import { Facebook, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-15 mb-8">
          
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              My Intern Journey
            </h3>
            <p className="text-background/70 leading-relaxed mt-2">
              Learning, building, and growing during my internship journey
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Explore</h4>
            <ul className="space-y-3 text-background/70">
              <li>
                <a href="#gallery" className="hover:text-primary transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-primary transition-colors">
                  Timeline
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Get In Touch</h4>
            <p className="text-background/70 text-sm mb-4">
              Connect with me on social media or send me an email!
            </p>

            <div className="flex items-center gap-4 mb-4">
              <a
                href="https://facebook.com/mary.julia.celine.ebio.2024"
                target="_blank"
                className="p-2 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground transition"
              >
                <Facebook size={20} />
              </a>

              <a
                href="maryjuliacelineebio@thelewiscollege.edu.ph"
                className="p-2 rounded-full bg-background/10 hover:bg-primary hover:text-primary-foreground transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="h-px bg-background/20 mb-8"></div>

        <div className="flex flex-col items-center justify-center text-center text-background/50 text-sm gap-2">
          <p>&copy; 2025 My Intern Journey. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
