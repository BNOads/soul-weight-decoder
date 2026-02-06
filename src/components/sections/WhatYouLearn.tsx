import { Button } from "@/components/ui/button";
import { Brain, Heart, Flame, Sparkles, Compass, Sun } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const learnings = [
  { icon: Brain, text: "A raiz emocional do peso — por que você come quando não tem fome" },
  { icon: Heart, text: "Como emoções não processadas se transformam em quilos" },
  { icon: Flame, text: "O papel dos hormônios no ganho de peso (cortisol, insulina, leptina)" },
  { icon: Sparkles, text: "Por que dietas restritivas sabotam seu metabolismo" },
  { icon: Compass, text: "O caminho para uma relação saudável com a comida e o corpo" },
  { icon: Sun, text: "Primeiros passos para sair do ciclo e iniciar a transformação real" },
];

const WhatYouLearn = () => {
  return (
    <section className="bg-warm section-padding">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-center text-balance">
            O que você vai aprender{" "}
            <span className="text-primary italic">nessa masterclass</span>
          </h2>
        </AnimateOnScroll>

        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {learnings.map((item, i) => (
            <AnimateOnScroll key={i} delay={100 + i * 80}>
              <div className="flex items-start gap-4 p-5 bg-background rounded-xl border border-border hover:shadow-md transition-shadow duration-300">
                <div className="w-10 h-10 rounded-full bg-highlight-soft flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-text-body leading-relaxed">{item.text}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={600}>
          <div className="mt-12 text-center">
            <Button variant="cta" size="cta">
              Quero participar da Masterclass
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default WhatYouLearn;
