import { Button } from "@/components/ui/button";
import goggleImg from "@/assets/google_play.png";
import appleImg from "@/assets/apple_store.png";
import Linkedin from "@/assets/linkedin-img-2.png";
import Whatsapp from "@/assets/whatsapp-logo-2.png";
import Instagram from "@/assets/instagram-img-3.png";
import Facebook from "@/assets/facebook-new.png";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        {/* Grid Section */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 items-center px-3 lg:px-20">
          {/* Column 1 */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">
              Lucidfin
            </h3>
            <p className="text-muted-foreground max-w-xs">
              Secure financial ecosystem for modern businesses
            </p>
            <div className="flex justify-content-center-items-center gap-3">
              <Button>
                <a href="#" className="flex items-center gap-2">
                  <img
                    src={goggleImg}
                    alt="Google Play Store"
                    className="w-28"
                  />
                </a>
              </Button>
              <Button>
                <a href="#" className="flex items-center gap-2">
                  <img
                    src={appleImg}
                    alt="Apple App Store"
                    className="w-28"
                  />
                </a>
              </Button>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-semibold text-xl mb-4">Contact Us</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>
                <a href="#" className="flex items-center gap-3 hover:text-foreground transition-colors">
                  <img src={Facebook} alt="Facebook" className="w-6 " />
                  <span>Facebook</span>
                </a>
              </li>

              <li>
                <a href="#" className="flex items-center gap-3 hover:text-foreground transition-colors">
                  <img src={Whatsapp} alt="WhatsApp" className="w-5 " />
                  <span>WhatsApp</span>
                </a>
              </li>

              <li>
                <a href="#" className="flex items-center gap-3 hover:text-foreground transition-colors">
                  <img src={Instagram} alt="Instagram" className="w-5" />
                  <span>Instagram</span>
                </a>
              </li>

              <li>
                <a href="#" className="flex items-center gap-3 hover:text-foreground transition-colors">
                  <img src={Linkedin} alt="LinkedIn" className="w-5 " />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Our Newsletter</h4>
            <p className="text-muted-foreground max-w-sm">
              Subscribe to our newsletter and receive the latest updates about our
              services!
            </p>

            <form className="flex w-full max-w-md items-center rounded-xl border border-border/60 bg-background p-2">
              <input type="email" placeholder="Enter your email"className="flex-1 bg-transparent px-3 py-2 outline-none text-sm text-foreground placeholder:text-muted-foreground" />
              <button type="submit" className="bg-muted text-dark px-4 py-2 rounded-lg font-medium">
                Subscribe
              </button>
            </form>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border/50 text-center text-muted-foreground">
          <p>&copy; 2025 Lucidfin. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
