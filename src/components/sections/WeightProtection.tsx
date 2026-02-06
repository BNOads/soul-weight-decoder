import { Button } from "@/components/ui/button";
import protectionImage from "@/assets/protection-image.jpg";
import { Shield, Heart, Lock, Eye } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const phrases = [
  { icon: Shield, text: "Proteção contra a vulnerabilidade de ser vista" },
  { icon: Heart, text: "Escudo contra a dor de não ser aceita como é" },
  { icon: Lock, text: "Barreira que impede a intimidade emocional" },
  { icon: Eye, text: "Forma de se tornar invisível para não sofrer" },
];

const WeightProtection = () => {
  return (
    <section className="bg-warm section-padding">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll>
            <img
              src={protectionImage}
              alt="Mulher em postura de autoproteção e acolhimento"
              className="w-full rounded-xl shadow-md object-cover aspect-square"
              loading="lazy"
            />
          </AnimateOnScroll>

          <div>
            <AnimateOnScroll>
              <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-balance">
                O peso como{" "}
                <span className="text-primary italic">armadura emocional</span>
              </h2>
            </AnimateOnScroll>

            <div className="mt-8 space-y-5">
              {phrases.map((item, i) => (
                <AnimateOnScroll key={i} delay={100 + i * 80}>
                  <div className="flex items-start gap-4 p-4 bg-background rounded-lg border border-border">
                    <item.icon className="w-6 h-6 text-primary mt-0.5 shrink-0" />
                    <p className="text-text-body text-base leading-relaxed">{item.text}</p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>

            <AnimateOnScroll delay={500}>
              <div className="mt-10 text-center md:text-left">
                <Button variant="cta" size="cta">
                  Quero quebrar esse padrão
                </Button>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeightProtection;
