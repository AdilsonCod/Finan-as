import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Target, 
  Lightbulb, 
  ShieldCheck, 
  Award, 
  HeartHandshake, 
  TrendingUp, 
  Briefcase,
  ChevronRight,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Linkedin
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const values = [
    {
      title: "Integridade inegociável",
      description: "Atuamos com transparência, verdade e responsabilidade em cada decisão, porque confiabilidade é a base de qualquer relação de negócios.",
      icon: <ShieldCheck className="w-8 h-8 text-amber-500" />
    },
    {
      title: "Excelência técnica",
      description: "Unimos experiência em grandes empresas ao conhecimento profundo em lucro real, finanças e gestão, entregando soluções práticas e seguras.",
      icon: <Award className="w-8 h-8 text-amber-500" />
    },
    {
      title: "Propósito e fé",
      description: "Somos guiadas por princípios cristãos, que orientam nossa conduta ética, o respeito às pessoas e a forma como cuidamos de cada cliente.",
      icon: <Lightbulb className="w-8 h-8 text-amber-500" />
    },
    {
      title: "Crescimento sustentável",
      description: "Buscamos resultados consistentes, com saúde financeira, práticas responsáveis e visão de longo prazo.",
      icon: <TrendingUp className="w-8 h-8 text-amber-500" />
    },
    {
      title: "Proximidade e cuidado",
      description: "Enxergamos pessoas antes de números, construindo relações de confiança, escuta e parceria verdadeira com empresários e suas equipes.",
      icon: <HeartHandshake className="w-8 h-8 text-amber-500" />
    }
  ];

  const services = [
    { id: 1, name: "Consultoria Financeira", description: "Estruturação e análise financeira para retomada do controle do seu caixa." },
    { id: 2, name: "Gestão Contábil Estratégica", description: "Contabilidade focada no lucro real e planejamento tributário inteligente." },
    { id: 3, name: "Desenvolvimento de Lideranças", description: "Capacitação de equipes para uma gestão autônoma e eficiente." },
    { id: 4, name: "BPO Financeiro", description: "Terceirização do seu financeiro com equipe altamente qualificada." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-200">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <Lightbulb className="text-slate-900 w-6 h-6" />
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">FAROL<span className="text-amber-500">.</span></span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Home</a>
              <a href="#sobre" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Sobre Nós</a>
              <a href="#servicos" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Serviços</a>
              <a href="#contato" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Contato</a>
            </div>

            <div className="hidden md:flex">
              <a href="#contato" className="bg-amber-500 text-slate-900 px-6 py-2.5 rounded-md font-semibold hover:bg-amber-400 transition-colors">
                Agendar Reunião
              </a>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-300 hover:text-white"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-slate-900 border-b border-slate-800"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-slate-300 hover:text-amber-500 hover:bg-slate-800 rounded-md">Home</a>
                <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-slate-300 hover:text-amber-500 hover:bg-slate-800 rounded-md">Sobre Nós</a>
                <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-slate-300 hover:text-amber-500 hover:bg-slate-800 rounded-md">Serviços</a>
                <a href="#contato" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-amber-500 hover:bg-slate-800 rounded-md">Agendar Reunião</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden flex items-center min-h-[90vh]">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80" 
            alt="Equipe em ambiente de trabalho moderno" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
          <div className="absolute inset-0 bg-slate-950/30"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-amber-500 text-sm font-medium mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
              Gestão Financeira & Liderança
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight"
            >
              Clareza, direção e segurança para <span className="text-amber-500">decisões estratégicas.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl"
            >
              Somos a referência que orienta empresários diante da complexidade financeira e contábil, transformando negócios em organizações lucrativas e bem governadas.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full"
            >
              <a href="#contato" className="inline-flex justify-center items-center gap-2 bg-amber-500 text-slate-900 px-8 py-4 rounded-md font-bold text-lg hover:bg-amber-400 transition-colors w-full sm:w-auto">
                Fale com um Especialista
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#sobre" className="inline-flex justify-center items-center gap-2 bg-slate-800 text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-slate-700 border border-slate-700 transition-colors w-full sm:w-auto">
                Conheça a Farol
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sobre Nós / Propósito */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Nossa Missão & Visão</h2>
              <div className="w-16 h-1 bg-amber-500 mb-8"></div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-3 mb-3">
                    <Target className="text-amber-500 w-6 h-6" /> Missão
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Conduzir empresas de pequeno e médio porte a uma gestão financeira, contábil e de liderança robusta, estratégica e sustentável, convertendo informações em decisões seguras, lucro consistente e crescimento responsável.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-3 mb-3">
                    <Building2 className="text-amber-500 w-6 h-6" /> Visão
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Ser referência nacional em finanças, contabilidade e gestão de liderança para empresas em expansão, reconhecida por transformar negócios em organizações lucrativas, bem governadas e alinhadas a princípios éticos e humanos.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              className="relative flex flex-col items-center md:block mt-8 lg:mt-0"
            >
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80" 
                alt="Equipe colaborando em mesa de reunião" 
                className="rounded-3xl shadow-2xl object-cover w-full h-[300px] sm:h-[400px] lg:h-[500px]"
                referrerPolicy="no-referrer"
              />
              <div className="md:absolute md:-bottom-6 md:-left-6 bg-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-xl w-[90%] sm:max-w-sm border border-slate-700/50 backdrop-blur-xl bg-slate-900/90 -mt-10 md:mt-0 relative z-10">
                <Lightbulb className="w-8 h-8 text-amber-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Nosso Propósito</h3>
                <p className="text-slate-300 font-light text-sm italic">
                  "Ser a referência que orienta empresários diante da <strong className="text-amber-500 font-medium not-italic">complexidade financeira e de gestão</strong>..."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Nossos Valores</h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600">
              O alicerce da nossa empresa e como nos relacionamos com cada negócio e parceiro.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="mb-6 bg-slate-50 w-16 h-16 rounded-lg flex items-center justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços (Placeholders baseados no briefing) */}
      <section id="servicos" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16"
          >
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white mb-4">Serviços Oferecidos</h2>
              <div className="w-16 h-1 bg-amber-500 mb-6"></div>
              <p className="text-lg text-slate-400">
                Soluções completas e personalizadas para a gestão, finanças e contabilidade do seu negócio.
              </p>
            </div>
            <a href="#contato" className="inline-flex items-center gap-2 text-amber-500 font-medium hover:text-amber-400 mt-6 md:mt-0">
              Ver todos os serviços <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                className="bg-slate-800 p-6 sm:p-8 rounded-xl border border-slate-700 group hover:border-amber-500/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <Briefcase className="w-8 h-8 text-amber-500 mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                    <p className="text-slate-400">{service.description}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-amber-500" />
                  </div>
                </div>
              </motion.div>
            ))}
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
              className="md:col-span-2 border-2 border-dashed border-slate-700 rounded-xl p-6 sm:p-8 text-center flex flex-col items-center justify-center text-slate-400"
            >
              <p className="mb-2">+ Outros serviços especializados</p>
              <p className="text-sm">Agende um diagnóstico para descobrirmos a melhor solução para o seu momento.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contato / CTA */}
      <section id="contato" className="py-24 bg-white relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <div className="bg-amber-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 sm:p-10 lg:p-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Pronto para dar o próximo passo?</h2>
                <p className="text-slate-800 text-base sm:text-lg mb-8 max-w-md font-medium">
                  Deixe-nos ser o farol que guiará o seu negócio rumo ao crescimento sustentável e lucro consistente.
                </p>
                
                <form className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Seu Nome ou Empresa" 
                      className="w-full px-4 py-3 rounded-md bg-white border-0 text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-slate-900 outline-none"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder="E-mail profissional" 
                      className="w-full px-4 py-3 rounded-md bg-white border-0 text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-slate-900 outline-none"
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      placeholder="Seu WhatsApp" 
                      className="w-full px-4 py-3 rounded-md bg-white border-0 text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-slate-900 outline-none"
                    />
                  </div>
                  <button type="button" className="w-full bg-slate-900 text-white font-bold py-4 rounded-md hover:bg-slate-800 transition-colors">
                    Solicitar Contato
                  </button>
                  <p className="text-xs text-slate-800 mt-4 opacity-80 text-center">
                    Prometemos não enviar spam. Seus dados estão seguros.
                  </p>
                </form>
              </div>
              
              <div className="relative p-8 sm:p-10 lg:p-16 text-white flex flex-col justify-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1556761175-5973dd0f32d7?auto=format&fit=crop&q=80" 
                    alt="Atendimento ao cliente em escritório moderno"
                    className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/95 backdrop-blur-[1px]"></div>
                </div>
                
                <div className="relative z-10 space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-8">Informações de Contato</h3>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white">Nosso Escritório</h4>
                      <p className="text-slate-400 mt-1">Avenida Empresarial, 1000 - Sl 405<br/>São Paulo, SP</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-amber-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white">WhatsApp</h4>
                      <p className="text-slate-400 mt-1">(11) 90000-0000</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-amber-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white">E-mail</h4>
                      <p className="text-slate-400 mt-1">contato@farolfinancas.com.br</p>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-12 pt-8 border-t border-slate-600/30">
                  <h4 className="font-semibold text-white mb-4">Siga-nos</h4>
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-500 hover:bg-white/20 transition-all backdrop-blur-sm">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-slate-300 hover:text-amber-500 hover:bg-white/20 transition-all backdrop-blur-sm">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 text-slate-400 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Lightbulb className="text-amber-500 w-6 h-6" />
            <span className="font-bold text-xl tracking-tight text-white">FAROL<span className="text-amber-500">.</span></span>
          </div>
          <p className="text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Farol Finanças e Consultoria. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-amber-500 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
