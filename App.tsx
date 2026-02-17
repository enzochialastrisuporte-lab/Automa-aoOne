
import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  MessageCircle, 
  Zap, 
  Puzzle, 
  Cpu, 
  Lock, 
  Layers, 
  TrendingUp,
  QrCode
} from 'lucide-react';
import { CHECKOUT_URL, WHATSAPP_URL, PRODUCT_FEATURES, BENCHMARKS } from './constants';

const App: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleCtaClick = () => {
    window.open(CHECKOUT_URL, '_blank');
  };

  return (
    <div className="min-h-screen bg-grid overflow-x-hidden">
      {/* Navbar (Fixed) */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 font-extrabold text-2xl tracking-tight bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            <Cpu className="text-blue-500" size={28} />
            <span>AutomaçãoOne</span>
          </div>
          <button 
            onClick={handleCtaClick}
            className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition-all text-white px-5 py-2.5 rounded-full font-semibold shadow-lg shadow-blue-500/20"
          >
            Começar Agora
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-bold mb-6 tracking-wide uppercase">
              Tecnologia de Alta Performance
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
              Escale seus Resultados e Recupere seu Tempo com a <span className="text-blue-500 italic">AutomaçãoOne</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              A solução definitiva para empresas que buscam alta performance através de fluxos de trabalho inteligentes e automação de ponta. Elimine processos manuais e foque no que realmente importa.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <button 
                onClick={handleCtaClick}
                className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl text-xl font-bold transition-all transform hover:scale-105 shadow-xl shadow-blue-500/30 group"
              >
                🚀 QUERO ESCALAR MEU NEGÓCIO AGORA
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-slate-500 text-sm">
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-blue-500" /> Acesso Imediato</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-blue-500" /> Tecnologia 2026</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-blue-500" /> Suporte Prioritário</span>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-10 -right-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      </section>

      {/* Bubbles Section - Puzzle style */}
      <section className="py-20 bg-slate-900/40 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Eficiência Sem Limites</h2>
            <p className="text-slate-400">Um ecossistema completo projetado para o crescimento exponencial da sua empresa.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCT_FEATURES.map((feature, idx) => (
              <div 
                key={idx}
                className={`p-8 bg-slate-800/50 backdrop-blur-sm border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all group animate-float${idx % 2 === 0 ? '' : '-delayed'}`}
                style={{ animationDelay: feature.delay }}
              >
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why AutomaçãoOne? */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Por que a <span className="text-blue-500">AutomaçãoOne</span> é o seu próximo passo?
              </h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="mt-1 bg-blue-600/20 p-2 rounded-lg text-blue-500"><Puzzle size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg">Flexibilidade Total</h4>
                    <p className="text-slate-400">Integre ferramentas, CRMs e plataformas sem barreiras técnicas ou custos ocultos.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 bg-blue-600/20 p-2 rounded-lg text-blue-500"><Lock size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg">Processos Blindados</h4>
                    <p className="text-slate-400">Dados protegidos e fluxos consistentes que trabalham para você, não o contrário.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 bg-blue-600/20 p-2 rounded-lg text-blue-500"><TrendingUp size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg">Crescimento Sustentável</h4>
                    <p className="text-slate-400">Escale sua operação sem a necessidade de aumentar o seu time operacional.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-600/20 to-indigo-600/20 rounded-[40px] border border-white/10 p-8 flex items-center justify-center">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                       <Layers className="text-blue-500 mb-2" />
                       <span className="text-xs font-bold text-slate-500">Inteligência</span>
                    </div>
                    <div className="bg-blue-600 p-6 rounded-2xl shadow-lg shadow-blue-500/20 flex flex-col items-center justify-center transform translate-y-4">
                       <Zap className="text-white mb-2" />
                       <span className="text-xs font-bold text-white">Velocidade</span>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center transform -translate-y-4">
                       <Cpu className="text-slate-400 mb-2" />
                       <span className="text-xs font-bold text-slate-500">Sistemas</span>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                       <MessageCircle className="text-green-500 mb-2" />
                       <span className="text-xs font-bold text-slate-500">Conversão</span>
                    </div>
                 </div>
              </div>
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500 blur-[80px] opacity-20 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Benchmarks */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-12 text-slate-500 uppercase tracking-widest">Impacto Direto no seu Negócio</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {BENCHMARKS.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-6xl font-black text-blue-500 mb-2">{item.value}</span>
                <span className="text-xl font-bold text-white">{item.label}</span>
                <span className="text-slate-500 mt-1">{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / CTA Section */}
      <section id="checkout" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="bg-slate-900 border border-white/10 rounded-[40px] p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
            {/* Top Glow */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 italic tracking-tight uppercase leading-tight">Assuma o Controle Total do seu Tempo</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Diga adeus à sobrecarga manual e transforme sua empresa em uma máquina de lucro previsível com a AutomaçãoOne.
            </p>
            
            <div className="mb-10">
              <span className="text-slate-500 line-through text-xl">De R$ 997,00</span>
              <div className="flex flex-col items-center justify-center mt-2">
                 <span className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">Assinatura Mensal Exclusive</span>
                 <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-black text-blue-500">R$ 597,00</span>
                    <span className="text-2xl font-bold text-slate-400">/ mês</span>
                 </div>
                 <span className="text-slate-400 text-sm mt-4 font-medium">Liberação instantânea via Pix Automático</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 mb-8">
              <button 
                onClick={handleCtaClick}
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-5 rounded-2xl text-2xl font-bold transition-all transform hover:scale-105 shadow-2xl shadow-blue-500/40"
              >
                ✅ SIM, QUERO ESCALAR MEU NEGÓCIO AGORA
              </button>
              
              <div className="flex items-center justify-center gap-4 py-3 px-6 bg-slate-800/50 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-blue-400 font-bold">
                  <QrCode size={20} />
                  <span>Pagamento Recorrente via Pix Automático</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-500" />
                <span>Segurança Garantida pela Cakto</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-blue-500" />
                <span>Cancele quando quiser</span>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative background for checkout */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-2 font-extrabold text-2xl tracking-tight text-white mb-6">
              <Cpu className="text-blue-500" size={28} />
              <span>AutomaçãoOne</span>
            </div>
            <p className="text-slate-500 max-w-sm">
              Líder em soluções de automação para empresas que não aceitam nada menos que a excelência operacional.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-center">
            <h4 className="font-bold mb-4">Precisa de ajuda? Fale conosco:</h4>
            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              className="flex items-center gap-2 text-green-500 hover:text-green-400 font-bold text-xl transition-colors"
            >
              <MessageCircle />
              (34) 99334-7153
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-slate-600 text-sm">
          &copy; 2026 AutomaçãoOne. Todos os direitos reservados.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={WHATSAPP_URL} 
        target="_blank"
        className="fixed bottom-6 right-6 z-[60] bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all group"
        title="Tire suas dúvidas"
      >
        <MessageCircle size={28} />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Tem alguma dúvida?
        </span>
      </a>
    </div>
  );
};

export default App;
