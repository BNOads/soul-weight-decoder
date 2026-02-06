import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowRight, RotateCcw } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const cycleSteps = [
  { label: "Emoção não processada", sublabel: "Estresse, ansiedade, tristeza" },
  { label: "Comer para anestesiar", sublabel: "Busca de conforto na comida" },
  { label: "Culpa e restrição", sublabel: "Dieta rígida e autopunição" },
  { label: "Novo gatilho emocional", sublabel: "O ciclo recomeça" },
];

const InvisibleCycle = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-center text-balance">
            O ciclo invisível que{" "}
            <span className="text-primary italic">aprisiona mulheres</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <div className="mt-14 flex flex-col items-center gap-4">
            {cycleSteps.map((step, i) => (
              <div key={i} className="w-full max-w-md">
                <div className="bg-card border border-border rounded-xl p-5 text-center shadow-sm">
                  <p className="font-heading text-lg text-text-heading font-semibold">
                    {step.label}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">{step.sublabel}</p>
                </div>
                {i < cycleSteps.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown className="w-6 h-6 text-primary" />
                  </div>
                )}
                {i === cycleSteps.length - 1 && (
                  <div className="flex justify-center py-3">
                    <div className="flex items-center gap-2 text-primary">
                      <RotateCcw className="w-5 h-5" />
                      <span className="text-sm font-medium font-body">E o ciclo se repete...</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={400}>
          <div className="mt-12 text-center">
            <Button variant="cta" size="cta">
              Quero sair desse ciclo
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default InvisibleCycle;
