import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Phone, Map, ChevronRight, Menu as MenuIcon, X } from "lucide-react";
import { FaMoneyBillWave, FaCcVisa, FaCcMastercard, FaWhatsapp } from "react-icons/fa";

// Import images
import heroBg from "@assets/640441137_18314138470282607_1447525549953388347_n_1782608049434.jpg";
import logoImg from "./assets/logo.png";
import aboutImg from "./assets/about.png";
import imgDesayunoCompleto from "./assets/desayuno-completo.png";
import imgSandwich from "./assets/sandwich.png";
import imgAvena from "./assets/avena.png";
import imgJugo from "./assets/jugo.png";
import imgWrap from "./assets/wrap.png";
import imgEnsalada from "./assets/ensalada.png";
import imgBurger from "./assets/burger.png";
import imgArroz from "./assets/arroz.png";
import imgPapas from "./assets/papas.png";
import imgChifles from "./assets/chifles.png";
import imgYuca from "./assets/yuca.png";
import imgTequenos from "./assets/tequenos.png";
import imgCeviche from "@assets/627690991_18310948201282607_858397903757470035_n_1782608049431.jpg";
import imgChaufa from "@assets/641434363_18314138485282607_7982181740075841342_n_1782608049433.jpg";

const WHATSAPP_LINK = "https://wa.me/51999999999?text=Hola%2C%20quiero%20hacer%20un%20pedido%20en%20Nero%20de%20la%20375";

const menuData = {
  especiales: [
    { name: "Ceviche Clásico", description: "Pescado fresco en leche de tigre, con camote, chifles y cancha serrana", price: "S/ 18.00", image: imgCeviche },
    { name: "Chaufa Mazónico", description: "Arroz chaufa estilo amazónico con cecina, plátano frito y huevo", price: "S/ 14.00", image: imgChaufa },
  ],
  desayunos: [
    { name: "Desayuno Completo", description: "Huevos, pan, jugo y café", price: "S/ 8.00", image: imgDesayunoCompleto },
    { name: "Sandwich de Huevo", description: "Pan tostado con huevo frito y tomate", price: "S/ 4.50", image: imgSandwich },
    { name: "Avena con Frutas", description: "Bowl de avena caliente con frutas de temporada", price: "S/ 5.00", image: imgAvena },
    { name: "Jugo Natural", description: "Jugo de naranja, maracuyá o papaya", price: "S/ 3.00", image: imgJugo },
  ],
  vegetariana: [
    { name: "Wrap Vegano", description: "Tortilla con vegetales salteados y salsa", price: "S/ 7.00", image: imgWrap },
    { name: "Ensalada Fresca", description: "Mix de lechugas, tomate, palta y aderezo", price: "S/ 6.50", image: imgEnsalada },
    { name: "Hamburguesa Vegetal", description: "Pan, hamburguesa de lentejas y vegetales", price: "S/ 9.00", image: imgBurger },
    { name: "Arroz con Menestras", description: "Arroz integral con menestras y verduras", price: "S/ 7.50", image: imgArroz },
  ],
  frituras: [
    { name: "Papa Frita Clásica", description: "Papas fritas crocantes con salsa", price: "S/ 4.00", image: imgPapas },
    { name: "Chifles", description: "Plátano verde frito en láminas crocantes", price: "S/ 3.50", image: imgChifles },
    { name: "Yuca Frita", description: "Yuca dorada con ají y mayonesa", price: "S/ 5.00", image: imgYuca },
    { name: "Tequeños de Queso", description: "Palitos de queso fritos, crocantes", price: "S/ 6.00", image: imgTequenos },
  ]
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <img
          src={logoImg}
          alt="Nero de la 375"
          className="h-14 w-auto cursor-pointer"
          onClick={() => scrollTo("inicio")}
          data-testid="img-logo"
        />
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo("inicio")} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">Inicio</button>
          <button onClick={() => scrollTo("menu")} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">Menú</button>
          <button onClick={() => scrollTo("nosotros")} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">Nosotros</button>
          <button onClick={() => scrollTo("ubicacion")} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">Ubicación</button>
          <button onClick={() => scrollTo("contacto")} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">Contacto</button>
          
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-bold text-sm shadow-md hover:scale-105 transition-transform flex items-center gap-2">
            <FaWhatsapp className="text-lg" />
            Ordenar por WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="flex flex-col px-4 py-6 gap-4">
              <button onClick={() => scrollTo("inicio")} className="text-lg font-bold text-left py-2 text-foreground">Inicio</button>
              <button onClick={() => scrollTo("menu")} className="text-lg font-bold text-left py-2 text-foreground">Menú</button>
              <button onClick={() => scrollTo("nosotros")} className="text-lg font-bold text-left py-2 text-foreground">Nosotros</button>
              <button onClick={() => scrollTo("ubicacion")} className="text-lg font-bold text-left py-2 text-foreground">Ubicación</button>
              <button onClick={() => scrollTo("contacto")} className="text-lg font-bold text-left py-2 text-foreground">Contacto</button>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-primary text-primary-foreground px-5 py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 mt-4">
                <FaWhatsapp className="text-xl" />
                Ordenar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="Comida rápida deliciosa" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40 dark:from-background dark:via-background/90 dark:to-background/60"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold text-sm mb-6 border border-primary/20 backdrop-blur-sm">
            El punto de encuentro del barrio
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-black text-foreground leading-[1.1] mb-6">
            Sabor rápido, delicioso y <span className="text-primary">para todos</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-8 font-medium max-w-xl leading-relaxed">
            Desayunos, vegetarianos y frituras en Calle Tullu Mayu, Perú.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
            >
              <FaWhatsapp className="text-xl" />
              Ordena Ahora
            </a>
            <button 
              onClick={() => scrollTo("menu")}
              className="bg-card hover:bg-muted text-card-foreground px-8 py-4 rounded-full font-bold text-lg border border-border flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              Ver Menú
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Menu() {
  const [activeTab, setActiveTab] = useState<"especiales" | "desayunos" | "vegetariana" | "frituras">("especiales");

  const tabs = [
    { id: "especiales", label: "Especiales" },
    { id: "desayunos", label: "Desayunos" },
    { id: "vegetariana", label: "Comida Vegetariana" },
    { id: "frituras", label: "Frituras" },
  ] as const;

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Nuestro Menú</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Preparado al momento, siempre fresco y con el sabor de casa.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-bold text-sm md:text-base transition-all duration-300 ${
                activeTab === tab.id 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {menuData[activeTab].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              >
                <div className="relative h-48 md:h-56 overflow-hidden bg-muted">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground font-black px-3 py-1.5 rounded-lg shadow-sm">
                    {item.price}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display font-bold text-xl mb-2 text-card-foreground">{item.name}</h3>
                  <p className="text-muted-foreground text-sm flex-grow leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10 border-4 border-background">
              <img src={aboutImg} alt="Nuestra cocina" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-3/4 h-full bg-primary/20 rounded-3xl z-0 border border-primary/10"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-[hsl(210,90%,55%)] font-bold text-sm tracking-wider uppercase mb-2">Conócenos</motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black text-foreground mb-6">Hecho con cariño, servido con rapidez</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-6 leading-relaxed">
              En <strong className="text-foreground">Nero de la 375</strong> creemos que comer rico no tiene que ser complicado ni caro. Desde la Calle Tullu Mayu, preparamos cada plato con ingredientes frescos y mucho cariño. 
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Somos el punto de encuentro del barrio — para desayunar con calma, almorzar rápido o compartir unas frituras con amigos.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <div className="flex items-center gap-4 text-foreground font-bold">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  Abiertos todos los días
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">¿Dónde Estamos?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Visítanos en el corazón de la ciudad.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="lg:col-span-1 bg-card border border-border p-8 rounded-3xl shadow-sm flex flex-col justify-center"
          >
            <div className="flex flex-col gap-8">
              <div>
                <div className="flex items-center gap-3 text-primary mb-3">
                  <MapPin size={24} />
                  <h3 className="font-bold text-xl text-foreground">Dirección</h3>
                </div>
                <p className="text-muted-foreground text-lg">Calle Tullu Mayu, Perú</p>
              </div>
              
              <div className="w-full h-px bg-border"></div>

              <div>
                <div className="flex items-center gap-3 text-primary mb-3">
                  <Clock size={24} />
                  <h3 className="font-bold text-xl text-foreground">Horario</h3>
                </div>
                <ul className="text-muted-foreground text-lg space-y-2">
                  <li className="flex justify-between"><span>Lunes a Sábado</span> <span className="font-medium text-foreground">7:00am – 8:00pm</span></li>
                  <li className="flex justify-between"><span>Domingo</span> <span className="font-medium text-foreground">8:00am – 3:00pm</span></li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="lg:col-span-2 bg-muted rounded-3xl border border-border overflow-hidden min-h-[400px] flex items-center justify-center relative shadow-inner"
          >
            {/* Map Placeholder */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background"></div>
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            
            <div className="relative z-10 bg-background/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-border text-center max-w-sm mx-auto">
              <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Map size={32} />
              </div>
              <h4 className="font-bold text-xl text-foreground mb-2">Nero de la 375</h4>
              <p className="text-muted-foreground mb-4">Calle Tullu Mayu, Perú</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline flex items-center justify-center gap-1">
                Abrir en Maps <ChevronRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PaymentMethods() {
  const methods = [
    { name: "Yape", icon: <div className="text-3xl font-black text-[#6F00FF]">Y</div>, desc: "QR o número" },
    { name: "Plin", icon: <div className="text-3xl font-black text-[#00E5FF]">P</div>, desc: "QR o número" },
    { name: "Tarjetas", icon: <div className="flex -space-x-2"><FaCcVisa className="text-4xl text-blue-600" /><FaCcMastercard className="text-4xl text-red-500" /></div>, desc: "Débito y crédito" },
    { name: "Efectivo", icon: <FaMoneyBillWave className="text-4xl text-emerald-500" />, desc: "Pago en el local" }
  ];

  return (
    <section className="py-16 bg-accent text-accent-foreground border-y border-border/10">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Aceptamos todos los métodos de pago</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
          {methods.map((method, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm border border-border"
            >
              <div className="mb-4 h-12 flex items-center justify-center">
                {method.icon}
              </div>
              <h3 className="font-bold text-foreground">{method.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{method.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section id="contacto" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center max-w-3xl">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <FaWhatsapp className="text-4xl" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-black text-foreground mb-6">
            ¿Listo para pedir?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-muted-foreground mb-10">
            Escríbenos por WhatsApp. Preparamos tu pedido al momento para que lo disfrutes caliente y delicioso.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer" 
              className="inline-flex bg-[#25D366] hover:bg-[#1DA851] text-white px-10 py-5 rounded-full font-bold text-xl items-center justify-center gap-3 shadow-xl shadow-[#25D366]/30 hover:scale-105 transition-transform"
            >
              <FaWhatsapp className="text-2xl" />
              Hacer Pedido Ahora
            </a>
          </motion.div>
          <motion.div variants={fadeInUp} className="mt-8 flex items-center justify-center gap-2 text-muted-foreground">
            <Phone size={18} />
            <span>O llámanos al: <strong>+51 999 999 999</strong></span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12 border-b border-background/10 pb-12">
          <div>
            <img src={logoImg} alt="Nero de la 375" className="h-16 w-auto mb-4 brightness-0 invert" />
            <p className="text-background/70 max-w-sm">Sabor rápido, delicioso y para todos. El punto de encuentro en tu barrio.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-background">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#inicio" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Menú</a></li>
              <li><a href="#nosotros" className="hover:text-primary transition-colors">Nosotros</a></li>
              <li><a href="#ubicacion" className="hover:text-primary transition-colors">Ubicación</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-background">Visítanos</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-start gap-2">
                <MapPin size={20} className="shrink-0 text-primary" />
                <span>Calle Tullu Mayu, Perú</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={20} className="shrink-0 text-primary" />
                <span>+51 999 999 999</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={20} className="shrink-0 text-primary" />
                <span>Lun-Sab: 7am - 8pm<br/>Dom: 8am - 3pm</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center text-background/50 text-sm">
          <p>© 2025 Nero de la 375. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform group"
      aria-label="Chatea con nosotros en WhatsApp"
    >
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-30"></div>
      <FaWhatsapp className="text-3xl relative z-10" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-foreground text-background text-sm font-bold py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
        Chatea con nosotros
        <span className="absolute top-1/2 -right-2 -translate-y-1/2 border-8 border-transparent border-l-foreground"></span>
      </span>
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Location />
      <PaymentMethods />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
