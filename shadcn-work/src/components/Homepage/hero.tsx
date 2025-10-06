import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";

import AdTech from "../../../Images/AD-TECH.jpg";

function HeroPage() {
  return (
    <div className="bg-background">

      <header className="fixed top-0 left-0 w-full z-50 bg-[#D9A299] flex justify-between items-center px-8 py-4 shadow-md">
        <h1 className="text-2xl font-bold text-foreground">AD.Tech</h1>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/"
                className="px-4 py-2 text-foreground hover:text-primary">
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>More</NavigationMenuTrigger>
              <NavigationMenuContent className="p-4 grid gap-2 transtition">
                <NavigationMenuLink
                  href="/services-section"
                  className="block px-3 py-2 hover:bg-accent rounded">
                  Services
                </NavigationMenuLink>
                <NavigationMenuLink
                  href="/contact-us"
                  className="block px-3 py-2 hover:bg-accent rounded">
                  Contact
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuViewport />
        </NavigationMenu>
      </header>

    
      <section className="grid grid-cols-1 md:grid-cols-2 items-center py-20 px-6 bg-[#F9EAE6] gap-8 pt-24">

        <div className="text-center md:text-left">
          <h2 className="text-5xl font-extrabold mb-6 text-foreground">
            Welcome to <span>AD.Tech</span>
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Your partner in innovative technology solutions. We deliver
            cutting-edge services to help your business thrive in the digital
            age.
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <Link
              to="/signup"
              className="px-6 py-3 bg-primary text-primary-foreground shadow hover:opacity-90 rounded">
              Get Started
            </Link>

            <Link
              to="/learn-more"
              className="px-6 py-3 bg-secondary text-secondary-foreground shadow hover:opacity-90 rounded">
              Learn More
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <img
            src={AdTech}
            alt="ad-tech"
            className="w-full max-w-md h-auto object-contain" />
        </div>
      </section>
    </div>
  );
}

export default HeroPage;

