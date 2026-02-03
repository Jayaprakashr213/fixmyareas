import { useEffect, useState } from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "manifesto", label: "Manifesto" },
  { id: "our-team", label: "Our Team" },
  { id: "how-it-works", label: "How It Works" },

//   { id: "issues", label: "Issues" },
  {id: "trust-poll", label: "Poll" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll spy using IntersectionObserver
 useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -45% 0px",
      threshold: [0.2, 0.4, 0.6],
    }
  );

  sections.forEach((section) => {
    const el = document.getElementById(section.id);
    if (el) observer.observe(el);
  });

  return () => observer.disconnect();
}, []);


  // Navbar background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      // Account for the fixed navbar height so the section isn't hidden under it
      const navHeight = document.querySelector("nav")?.offsetHeight || 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight - 8; // small gap
      window.scrollTo({ top, behavior: "smooth" });
      setOpen(false);
    } else {
      console.warn(`scrollTo: element with id "${id}" not found`);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => scrollTo("home")}
          className="text-2xl font-bold cursor-pointer text-green-600"
        >
          {/* FixMyArea */}
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 relative">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`relative font-medium transition-all duration-300 ${
                active === s.id
                  ? "text-green-600"
                  : "text-gray-700 hover:text-green-600"
              }`}
            >
              {s.label}

              {/* Animated underline */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-green-600 transition-all duration-300 ${
                  active === s.id ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
          {sections.map((s) => (
            <div
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`cursor-pointer font-medium transition ${
                active === s.id
                  ? "text-green-600"
                  : "text-gray-700 hover:text-green-600"
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
