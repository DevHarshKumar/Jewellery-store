import { motion } from "motion/react";
import { Search, ShoppingBag, User, ArrowRight, Verified, Diamond, Shield, RefreshCcw, ChevronLeft, ChevronRight, Calendar, Phone, MapPin } from "lucide-react";

const Navbar = () => (
  <header className="fixed top-0 w-full z-50 bg-neutral-900/70 backdrop-blur-xl shadow-[0_4px_30px_rgba(212,175,55,0.05)] bg-gradient-to-b from-black/20 to-transparent">
    <nav className="flex justify-between items-center px-6 md:px-12 py-6 w-full max-w-none">
      <div className="flex-1 hidden md:flex gap-8 items-center">
        {["Collections", "Bespoke", "Heritage", "Our Story"].map((item) => (
          <a
            key={item}
            className="text-stone-300 hover:text-primary transition-colors duration-500 font-headline tracking-widest uppercase text-xs ease-in-out transform hover:translate-y-[-1px]"
            href="#"
          >
            {item}
          </a>
        ))}
      </div>
      <div className="flex-shrink-0 text-center">
        <h1 className="text-xl md:text-2xl font-headline italic text-primary tracking-tighter">Grand Punjab Jewellers</h1>
      </div>
      <div className="flex-1 flex justify-end items-center gap-4 md:gap-6">
        <Search className="w-5 h-5 text-primary cursor-pointer hover:opacity-80 transition-all duration-300" />
        <ShoppingBag className="w-5 h-5 text-primary cursor-pointer hover:opacity-80 transition-all duration-300" />
        <User className="w-5 h-5 text-primary cursor-pointer hover:opacity-80 transition-all duration-300" />
      </div>
    </nav>
  </header>
);

const Hero = () => (
  <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        className="w-full h-full object-cover brightness-[0.4]"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbdaLlKf5DRA7_r7J1qsgzSFv_oEymvZ2A2JclshbmWkgiieP605uc1ZEXwdvZNbaRFoqfhR30wro0UuZSW6z0wexCC-s24XJXFn-o6rzAzmd6WPEbTVIdVszNqTuI5CLY7GQdFqutrJxPiPdDt6OW-7i8_MOf3-OgnLWNyPdInmseahwB-IdPCpNwFD7KJyhc-0NHVyWsX5qpIJgGKz_SE1iPUpatPSjMmJEKUUTlixaH9lsTT7wpnaS58Ack7T7tteaf4K7n8_0"
        alt="Heritage Necklace"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/40"></div>
    </div>
    <div className="relative z-10 text-center max-w-4xl px-6">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="uppercase tracking-[0.4em] text-primary text-xs mb-6 font-body"
      >
        Est. 1924 • Heritage Excellence
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-5xl md:text-8xl font-headline italic text-on-surface leading-tight mb-10"
      >
        Crafted for Timeless Elegance
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col md:flex-row items-center justify-center gap-8"
      >
        <button className="gold-gradient text-on-primary px-10 py-4 font-body font-bold tracking-widest uppercase text-xs rounded-lg hover:scale-105 transition-all duration-500 shadow-xl shadow-primary/10">
          Explore Collection
        </button>
        <button className="text-on-surface border-b border-primary/30 pb-2 font-body tracking-widest uppercase text-xs hover:border-primary transition-all duration-500">
          View Heritage Pieces
        </button>
      </motion.div>
    </div>
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
      <span className="text-[10px] tracking-[0.3em] uppercase opacity-40 font-body">Scroll to Discover</span>
      <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent opacity-50"></div>
    </div>
  </section>
);

const Collections = () => (
  <section className="py-32 px-6 md:px-12 bg-surface">
    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
      <div className="max-w-xl">
        <h3 className="text-4xl font-headline mb-4">Signature Collections</h3>
        <p className="text-on-surface-variant font-body leading-relaxed">
          Discover our curated selection of artisanal masterpieces, each reflecting a century of Punjabi jewelry heritage and contemporary sophistication.
        </p>
      </div>
      <a className="text-primary font-body tracking-widest uppercase text-xs border-b border-primary/20 pb-1 hover:border-primary transition-all" href="#">
        View All Masterpieces
      </a>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
      <div className="md:col-span-8 relative group overflow-hidden rounded-xl h-[400px] md:h-full">
        <img
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQghzk1Jgoym9gpKwXjkJg65KhSEzmn9rqOqKhH1lZEJjjZ7iL908unsC0aADj0SL4-H0aE19znxcrfKbtNIN6xfkUDR1hJUcHG0W8d6l9MlFR8r5XssUtLUbgVZx30iz1Exq9aSsKPBHX8gY7rtDfjD56lmHK0ZoBkyqDWoqsYKKuGFDbssriE3C0humKV8ECSAqBzF-uo4FHSJqL-3L9Umi1hRdp_iHEMfuvqPVhjRGQGwC6OrfQV89Lzcm8_QsDC5oeOeeTles"
          alt="The Bridal Edit"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
        <div className="absolute bottom-10 left-10">
          <h4 className="text-3xl font-headline italic mb-2">The Bridal Edit</h4>
          <p className="text-primary font-body text-xs tracking-widest uppercase">Ethereal Purity</p>
        </div>
      </div>
      <div className="md:col-span-4 relative group overflow-hidden rounded-xl h-[400px] md:h-full">
        <img
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUJP2vNSWkWXy9MLmmtM2JYAISLYmfBGCSaSgbOdBwPA-Jzklwbyuz_21Wf42qROVKqlaS359feRnWbmKVWaN33uh_awjlVtfnwByF5c6dpv9qa_xhOUI99tKk9jH72R_luN6xYnP1aYMZzgPo9FfEDFeIhgDv_Wy3oSGrKTTyVnjnCdHcpHy4ioVykEcO2wE23wgzw6OlDgRGCgtbqHGydhPW08XeARHAWGTQC5ICwiOcvfuizBrL_yElul6BI2YJhRILFHqoO9s"
          alt="Solitaire Rings"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-10 left-10">
          <h4 className="text-2xl font-headline mb-2">Solitaire Rings</h4>
          <p className="text-primary font-body text-xs tracking-widest uppercase">Timeless Bonds</p>
        </div>
      </div>
      <div className="md:col-span-4 relative group overflow-hidden rounded-xl h-[400px] md:h-full">
        <img
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD8HQginEktxtYCoutpaP_tDyEuMgVxLxDXQZTlnNyH_o0PIaFWJWVS0MOgEFFB9YeufBU5k3yqbGo768pNfNvqOZPJiYZIU395f6tqjshUyAXIlhEhd7FEaHdHnHKSIQUvND7IP7Eo5ZUU-bNt5NWMWHbvVtVk6cxgSnJRjzEwEXgKemctJCp_J5JKCadjBWDHythw-SqwEpGBXdwTTdwdPRuiq0fBSVuiPZ8CiZggaHnEFszr-Yu6ZqqUDx84C3ZnUFFH541Dp4"
          alt="Daily Elegance"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-10 left-10">
          <h4 className="text-2xl font-headline mb-2">Daily Elegance</h4>
          <p className="text-primary font-body text-xs tracking-widest uppercase">Necklaces</p>
        </div>
      </div>
      <div className="md:col-span-8 relative group overflow-hidden rounded-xl h-[400px] md:h-full">
        <img
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAROa2zN-aawo4YwUj4zb0656blVR2SziUFjHFjSyyMhDmpsGMDf_OZN9bnqjxguPkdYZ5zN0OZVO8lw3thz9X64rRr-nc7mnHV0irRnMKagRAsiMCgbfmtXFtGjt9-AeO23SQScwDQkP8TV8oxjBYih9cJ8egwcJp359inyC5v8ix5CFqZ4i-uw-x04kkxaRtkKtPgMeBTSKnldMvV4OPyaLfw0DqbmcHWcrCXvMdUbGnzMY-0xIvfh2-p--Qte3DxWG1mAbQuRyM"
          alt="Signature Cuffs"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-10 left-10">
          <h4 className="text-2xl font-headline mb-2">Signature Cuffs</h4>
          <p className="text-primary font-body text-xs tracking-widest uppercase">Artisanal Bracelets</p>
        </div>
      </div>
    </div>
  </section>
);

const ProductShowcase = () => (
  <section className="py-32 bg-surface-light relative overflow-hidden">
    <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div className="relative group">
        <div className="absolute -inset-10 bg-primary/5 blur-[120px] rounded-full"></div>
        <img
          className="relative z-10 w-full rounded-xl shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1w1z3V3t-f5SOhskkjsc4EFi4B3ogIXiYMgxfhjMxtG4wCU5f8IpreiDBOduHTi-zHmbjCC81DTs7C0rGaS7qodKk54KL7lzulKwiQH0bTjRJgIBFs0l7Ztl8kEBnvnZevSMkDSoTl0TPtJd-FlFt60CA87eDSoo3EGjRfeHRyCVIC3XKZLT6e5Rcegf4Gv0WYR3S6cSY_3xWCTPgnm-CGXV3kmSOdJeahZL869NAi1RG4rRqpGg-7oTxHM_LA5Uep5GjYLn3kbo"
          alt="Celestial Bloom Choker"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 right-6 z-20">
          <span className="bg-surface/80 backdrop-blur-md text-primary text-[10px] px-4 py-2 uppercase tracking-widest rounded-full font-body border border-primary/20">
            The Empress Edition
          </span>
        </div>
      </div>
      <div className="space-y-12">
        <div className="space-y-6">
          <h5 className="text-primary font-body text-xs tracking-[0.5em] uppercase">Limited Release Masterpiece</h5>
          <h2 className="text-5xl md:text-7xl font-headline italic leading-tight">The Celestial Bloom Choker</h2>
          <p className="text-on-surface-variant text-lg font-body leading-relaxed max-w-lg">
            A triumph of high jewelry craftsmanship, featuring over 12 carats of internally flawless VVS diamonds set in hand-carved 22K pure heritage gold. Each petal is individually articulated to move with the wearer.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 border-y border-stone-800/50 py-10">
          {[
            { label: "Material", value: "22K Hallmark Gold" },
            { label: "Gemstones", value: "VVS Diamonds (12.4ct)" },
            { label: "Price Range", value: "Upon Request" },
            { label: "Availability", value: "Single Edition", highlight: true },
          ].map((spec) => (
            <div key={spec.label}>
              <p className="text-[10px] text-stone-500 uppercase tracking-widest mb-2 font-body">{spec.label}</p>
              <p className={`text-xl font-headline ${spec.highlight ? "text-primary" : ""}`}>{spec.value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-6">
          <button className="gold-gradient text-on-primary px-12 py-5 font-body font-extrabold tracking-widest uppercase text-xs rounded-lg hover:shadow-2xl transition-all">
            Enquire Now
          </button>
          <button className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors group">
            <span className="font-body tracking-widest uppercase text-xs">View Full Details</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  </section>
);

const BrandStory = () => (
  <section className="py-40 bg-surface">
    <div className="max-w-5xl mx-auto text-center px-6 md:px-12">
      <div className="flex justify-center mb-12">
        <div className="w-12 h-12 text-primary">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
        </div>
      </div>
      <h3 className="text-3xl md:text-5xl font-headline mb-12 italic leading-relaxed">
        "Jewelry is not merely an ornament; it is a legacy passed through generations, a testament to the soul's enduring beauty."
      </h3>
      <div className="grid md:grid-cols-3 gap-16 text-left pt-20">
        {[
          {
            title: "The Heritage",
            desc: "Founded in the heart of Punjab, our atelier has served royalty and families for over a century with unwavering dedication to purity.",
          },
          {
            title: "The Craft",
            desc: "Every piece is hand-wrought by master karigars whose lineage in goldsmithing dates back to the imperial Mughal courts.",
          },
          {
            title: "The Promise",
            desc: "We guarantee 100% hallmarked purity and ethically sourced diamonds, ensuring your investment remains as pure as your intentions.",
          },
        ].map((item, idx) => (
          <div key={item.title} className={`space-y-4 ${idx !== 0 ? "md:border-l border-stone-800/50 md:pl-16" : ""}`}>
            <h6 className="text-primary font-body text-xs tracking-widest uppercase">{item.title}</h6>
            <p className="text-on-surface-variant font-body leading-relaxed text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TrustSection = () => (
  <section className="py-20 bg-black">
    <div className="px-6 md:px-12 flex flex-wrap justify-between items-center opacity-60 hover:opacity-100 transition-opacity gap-12">
      {[
        { icon: Verified, label: "Purity Guarantee", value: "BIS Hallmarked Gold" },
        { icon: Diamond, label: "Certification", value: "IGI & GIA Diamonds" },
        { icon: Shield, label: "Delivery", value: "Insured Global Shipping" },
        { icon: RefreshCcw, label: "Investment", value: "Buyback Guarantee" },
      ].map((item) => (
        <div key={item.label} className="flex items-center gap-4">
          <item.icon className="w-10 h-10 text-primary-dark" />
          <div>
            <p className="font-body text-[10px] tracking-widest uppercase text-stone-400">{item.label}</p>
            <p className="font-headline text-lg">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-40 bg-surface">
    <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
      <p className="text-primary font-body text-xs tracking-[0.4em] uppercase mb-12">Client Experiences</p>
      <div className="space-y-8">
        <p className="text-2xl md:text-3xl font-headline leading-snug text-on-surface/90 italic">
          "The craftsmanship of my bridal set was beyond anything I imagined. It felt like wearing a piece of history. Grand Punjab Jewellers truly understands the emotion behind jewelry."
        </p>
        <div>
          <p className="font-body tracking-widest uppercase text-xs text-primary mb-1">Ananya Sharma</p>
          <p className="text-[10px] text-stone-500 uppercase tracking-widest">New Delhi • Bridal Client</p>
        </div>
      </div>
      <div className="flex justify-center gap-4 mt-16">
        <button className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center hover:border-primary transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button className="w-10 h-10 rounded-full border border-stone-800 flex items-center justify-center hover:border-primary transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
);

const MapSection = () => (
  <section className="py-32 bg-surface-light">
    <div className="container mx-auto px-6 md:px-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-headline mb-4 italic">Visit Our Boutique</h2>
        <p className="text-on-surface-variant font-body">Experience the brilliance in person at our flagship store.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        <div className="lg:col-span-2 rounded-2xl overflow-hidden h-[450px] shadow-2xl border border-stone-800">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.228564175394!2d76.7821213!3d30.7112345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed1677777777%3A0x7777777777777777!2sGrand%20Punjab%20Jewellers!5e0!3m2!1sen!2sin!4v1712736000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="space-y-8 bg-surface p-10 rounded-2xl border border-stone-800 shadow-xl">
          <div className="flex items-start gap-4">
            <MapPin className="w-6 h-6 text-primary shrink-0" />
            <div>
              <h4 className="font-headline text-xl mb-2">Location</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                SCO 123-124, Sector 17-C,<br />
                Chandigarh, 160017<br />
                Punjab, India
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Calendar className="w-6 h-6 text-primary shrink-0" />
            <div>
              <h4 className="font-headline text-xl mb-2">Hours</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Mon - Sat: 10:30 AM - 8:30 PM<br />
                Sunday: 11:00 AM - 7:00 PM
              </p>
            </div>
          </div>
          <div className="pt-6 border-t border-stone-800">
            <button className="w-full gold-gradient text-on-primary py-4 rounded-lg font-body font-bold uppercase tracking-widest text-xs hover:scale-[1.02] transition-all">
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ContactCTA = () => (
  <section className="py-24 px-6 md:px-12">
    <div className="relative w-full rounded-2xl overflow-hidden h-auto md:h-[500px]">
      <img
        className="absolute inset-0 w-full h-full object-cover brightness-50"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWEWjgS0gGw1kVqnm74omgUmeM-2AqpoFwX93HozseVscWzEc9uGn5uT9_WaCS-argULKklZ0N-EdDqvvZZO5KxHoO-VAIiIP6xHbS20sA899Tcp8BfUcTjyvz4bQIFkMEJTIRW15Reh3AqtGDTYsB-CIgfYV8LMZwFT-4sHL1RXdKBHVpMjz6S9aY6dQOYJRBFWZj0XecFXSyZrM8W0UlK72QrhsrFcBd357XiUbrFn8wlQ5IztaZu2Fv2yxM0rKRcGmrL3nRN-I"
        alt="Boutique Interior"
        referrerPolicy="no-referrer"
      />
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-8 md:p-20 h-full">
        <h2 className="text-4xl md:text-6xl font-headline mb-8">Begin Your Personal Journey</h2>
        <p className="text-on-surface-variant max-w-xl mb-12 font-body text-lg">
          Whether you are looking for a bridal masterpiece or a custom creation, our experts are here to guide you through a private consultation.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <a
            href="tel:+919876543210"
            className="bg-white text-black px-12 py-5 font-body font-bold tracking-widest uppercase text-xs rounded-lg hover:bg-primary transition-all flex items-center justify-center gap-3"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-12 py-5 font-body font-bold tracking-widest uppercase text-xs rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-stone-950 w-full border-t border-stone-800/30">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-6 md:px-12 py-20 w-full">
      <div className="space-y-8">
        <h2 className="font-headline text-xl text-stone-200">Grand Punjab Jewellers</h2>
        <p className="text-stone-500 font-body text-sm leading-relaxed max-w-xs">
          Curating heritage pieces and modern brilliance since 1924. Our legacy is built on the pillars of purity and artistic excellence.
        </p>
        <div className="flex gap-4">
          <a className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-stone-500 hover:text-primary transition-colors" href="#">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.341-3.369-1.341-.454-1.152-1.11-1.459-1.11-1.459-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"/></svg>
          </a>
          <a className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-stone-500 hover:text-primary transition-colors" href="#">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-6">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary">Explore</p>
          <ul className="space-y-4">
            {["Collections", "Heritage", "Bespoke"].map((link) => (
              <li key={link}>
                <a className="text-stone-500 font-body text-xs tracking-tight uppercase hover:text-primary transition-colors" href="#">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary">Assistance</p>
          <ul className="space-y-4">
            {["Shipping & Returns", "Contact Us", "Global Boutiques"].map((link) => (
              <li key={link}>
                <a className="text-stone-500 font-body text-xs tracking-tight uppercase hover:text-primary transition-colors" href="#">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="space-y-8">
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary">Newsletter</p>
        <p className="text-stone-500 font-body text-xs leading-relaxed">
          Join our inner circle for exclusive previews of heritage releases and private boutique events.
        </p>
        <div className="relative group">
          <input
            className="w-full bg-transparent border-b border-stone-800 py-4 font-body text-sm focus:outline-none focus:border-primary transition-colors"
            placeholder="Email Address"
            type="email"
          />
          <button className="absolute right-0 bottom-4 text-primary font-body text-[10px] tracking-widest uppercase">Subscribe</button>
        </div>
      </div>
    </div>
    <div className="px-6 md:px-12 py-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-stone-500 font-body text-[10px] tracking-tight uppercase">© 2024 Grand Punjab Jewellers. The Art of Heritage.</p>
      <div className="flex gap-8">
        <a className="text-stone-500 font-body text-[10px] tracking-tight uppercase hover:text-primary" href="#">Privacy Policy</a>
        <a className="text-stone-500 font-body text-[10px] tracking-tight uppercase hover:text-primary" href="#">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <ProductShowcase />
        <BrandStory />
        <TrustSection />
        <Testimonials />
        <MapSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
