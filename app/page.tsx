'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck, FlaskConical, Leaf, Brain, Zap,
  Sun, Moon, Check, Star, Lock, Package, Globe2, Mail
} from 'lucide-react';

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
      {children}
    </span>
  );
}

export default function Page() {
  const fade = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 antialiased selection:bg-emerald-300/20 selection:text-emerald-300">
      {/* Backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-52 right-1/2 h-[640px] w-[640px] translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-neutral-950/70 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/50">
        <div className="mx-auto max-w-7xl container-px">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 shadow-glow" />
              <span className="text-sm tracking-[0.25em] text-neutral-300">GENYON</span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-300">
              <a href="#system" className="hover:text-white">Day & Night</a>
              <a href="#science" className="hover:text-white">Ciência</a>
              <a href="#faq" className="hover:text-white">FAQ</a>
              <a href="#preorder" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10">Pré‑encomenda</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl container-px py-20 md:py-28">
          <motion.div variants={fade} initial="hidden" animate="show" className="max-w-3xl">
            <p className="text-emerald-300/90 text-xs font-medium tracking-[0.25em]">ORGANIC ALGORITHM™</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              GENYON is not a supplement.<br />
              <span className="text-white/90">It’s an organic algorithm.</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-300 leading-relaxed">
              Desenvolvido com ciência. Potenciado por IA. GENYON é sistema biológico inteligente: Day & Night.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="#preorder" className="btn-primary">Pré‑encomendar</a>
              <a href="#b2b" className="btn-secondary">B2B Partner — NDA</a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
              <Badge><ShieldCheck className="h-3.5 w-3.5"/> GMP</Badge>
              <Badge><ShieldCheck className="h-3.5 w-3.5"/> ISO</Badge>
              <Badge><Leaf className="h-3.5 w-3.5"/> 100% Natural</Badge>
              <Badge><Leaf className="h-3.5 w-3.5"/> Cápsulas vegetais</Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* System */}
      <section id="system" className="py-16 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-7xl container-px">
          <div className="mb-10 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Sistema Day & Night</h2>
            <p className="mt-3 text-neutral-400 max-w-2xl">Não corrige. Prevê. Não repara. Previna. Dois momentos, um algoritmo orgânico.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Day */}
            <div className="card p-6 md:p-8">
              <div className="flex items-center gap-3">
                <Sun className="h-5 w-5 text-emerald-300" />
                <h3 className="text-xl font-semibold">SLIMPRO — Day</h3>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-neutral-300">
                <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-300 mt-0.5"/> Metabolismo ativo & gestão de apetite</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-300 mt-0.5"/> Energia limpa, foco e bem‑estar</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-emerald-300 mt-0.5"/> Fitocomplexo com suporte clínico</li>
              </ul>
            </div>

            {/* Night */}
            <div className="card p-6 md:p-8">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-cyan-300" />
                <h3 className="text-xl font-semibold">RESETPRO — Night</h3>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-neutral-300">
                <li className="flex gap-2"><Check className="h-4 w-4 text-cyan-300 mt-0.5"/> Reset digestivo & eixo intestino‑cérebro</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-cyan-300 mt-0.5"/> Sono reparador & equilíbrio</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-cyan-300 mt-0.5"/> Pre/Pro/Postbióticos de última geração</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Science */}
      <section id="science" className="py-16 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-7xl container-px">
          <div className="mb-10 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Ciência & Princípios</h2>
            <p className="mt-3 text-neutral-400 max-w-2xl">Inspirado em mecanismos como GLP‑1, termogénese e microbiota. Semaglutida não incluída. Sem alegações terapêuticas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <Brain className="h-5 w-5 text-emerald-300" /><h3 className="font-semibold">Eixo Gut‑Brain</h3>
              </div>
              <p className="mt-3 text-sm text-neutral-300">Formulações com foco no diálogo intestino‑cérebro e sinais de saciedade.</p>
            </div>
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <FlaskConical className="h-5 w-5 text-cyan-300" /><h3 className="font-semibold">Fitociência</h3>
              </div>
              <p className="mt-3 text-sm text-neutral-300">Compostos naturais com evidência publicada e sinergias multi‑alvo.</p>
            </div>
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-300" /><h3 className="font-semibold">Qualidade</h3>
              </div>
              <p className="mt-3 text-sm text-neutral-300">GMP / ISO | Cápsulas vegetais | Testes microbiológicos & metais pesados.</p>
            </div>
          </div>

          <p className="mt-8 text-xs text-neutral-400">*Este produto não se destina a diagnosticar, tratar, curar ou prevenir qualquer doença. Consulte profissionais de saúde antes de usar.</p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-7xl container-px">
          <div className="mb-10 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Confiança & Prova Social</h2>
            <p className="mt-3 text-neutral-400 max-w-2xl">Feedback inicial de utilizadores e parceiros.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card p-6">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, s) => <Star key={s} className="h-4 w-4 text-yellow-300/90" />)}
                </div>
                <p className="mt-4 text-sm text-neutral-300">“Experiência muito positiva nas primeiras 3 semanas — energia estável e melhor gestão de apetite.”</p>
                <p className="mt-3 text-xs text-neutral-400">— Beta Tester {i+1}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preorder */}
      <section id="preorder" className="py-16 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-7xl container-px">
          <div className="mb-10 md:mb-14 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Pré‑encomenda</h2>
              <p className="mt-3 text-neutral-400 max-w-2xl">Garantir acesso prioritário ao primeiro lote. Europa, EUA, Canadá e Austrália.</p>
            </div>
            <div className="hidden md:flex items-center gap-3 text-xs text-neutral-400">
              <Badge><Package className="h-3.5 w-3.5" /> Envios globais</Badge>
              <Badge><Globe2 className="h-3.5 w-3.5" /> Mercado internacional</Badge>
              <Badge><Lock className="h-3.5 w-3.5" /> NDA B2B</Badge>
            </div>
          </div>

          <div className="card p-6 md:p-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4">
                <input className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" placeholder="Nome completo" />
                <input className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" placeholder="Email" type="email" />
                <input className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" placeholder="País" />
                <textarea className="w-full min-h-[120px] rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" placeholder="Mensagem (opcional)" />
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a href="mailto:ceo@genyon.eu?subject=Pré-encomenda%20GENYON" className="btn-primary">Enviar por Email</a>
                  <a href="#b2b" className="btn-secondary">Sou revendedor / laboratório</a>
                </div>
              </div>
              <div className="space-y-3 text-sm text-neutral-300">
                <div className="flex items-start gap-2"><Check className="h-4 w-4 text-emerald-300 mt-0.5" /> Lote inicial limitado</div>
                <div className="flex items-start gap-2"><Check className="h-4 w-4 text-emerald-300 mt-0.5" /> Prioridade por ordem de chegada</div>
                <div className="flex items-start gap-2"><Check className="h-4 w-4 text-emerald-300 mt-0.5" /> Política de privacidade rigorosa</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-7xl container-px">
          <div className="mb-10 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">FAQ</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="font-semibold">GENYON contém semaglutida (Ozempic)?</h3>
              <p className="mt-2 text-sm text-neutral-300">Não. GENYON é um sistema natural que se inspira em mecanismos como GLP‑1, mas não contém fármacos.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold">É um produto medicinal?</h3>
              <p className="mt-2 text-sm text-neutral-300">Não. É um suplemento alimentar. Não substitui uma dieta equilibrada nem um estilo de vida saudável.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold">Certificações & qualidade?</h3>
              <p className="mt-2 text-sm text-neutral-300">Processo com boas práticas de fabrico (GMP), matérias‑primas certificadas e controlo de qualidade.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold">Envios internacionais?</h3>
              <p className="mt-2 text-sm text-neutral-300">Planeados para UE, EUA, Canadá e Austrália, cumprindo requisitos locais.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="mx-auto max-w-7xl container-px py-10 md:py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400" />
              <div>
                <p className="text-sm tracking-[0.25em] text-neutral-300">GENYON</p>
                <p className="text-xs text-neutral-500">“Sistema biológico inteligente”</p>
              </div>
            </div>
            <div className="text-xs text-neutral-500 max-w-2xl">
              Desenvolvido com base em ciência de ponta. Potenciado por IA. GENYON é mais do que um suplemento — é “medicina orgânica”: é o corpo que trabalha.
            </div>
            <div className="text-sm text-neutral-300 flex items-center gap-2">
              <Mail className="h-4 w-4"/><a href="mailto:ceo@genyon.eu" className="hover:underline">ceo@genyon.eu</a>
            </div>
          </div>
          <p className="mt-6 text-[11px] text-neutral-500">© {new Date().getFullYear()} GENYON Group. Todas as marcas e termos são propriedade dos seus detentores. Este conteúdo é informativo e não constitui aconselhamento médico.</p>
        </div>
      </footer>
    </main>
  );
}
