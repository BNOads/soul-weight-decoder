import { Button } from "@/components/ui/button";
import { Clock, Zap } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const PricingSection = () => {
  return (
    <section className="bg-warm section-padding">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-center text-balance">
            Valores promocionais e{" "}
            <span className="text-primary italic">vagas limitadas</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <div className="mt-12 grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Lote 1 */}
            <div className="bg-background border-2 border-border rounded-2xl p-8 text-center shadow-sm relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-muted-foreground px-4 py-1 rounded-full">
                <span className="text-xs font-bold text-primary-foreground uppercase tracking-wider font-body">Esgotado</span>
              </div>
              <p className="text-muted-foreground font-body font-medium text-sm uppercase tracking-wider">1º Lote</p>
              <p className="mt-3 text-3xl font-heading font-bold text-muted-foreground line-through">R$ 29,90</p>
              <p className="mt-2 text-sm text-muted-foreground">Encerrado</p>
            </div>

            {/* Lote 2 */}
            <div className="bg-background border-2 border-primary rounded-2xl p-8 text-center shadow-lg relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full">
                <span className="text-xs font-bold text-primary-foreground uppercase tracking-wider font-body">Últimas vagas</span>
              </div>
              <p className="text-primary font-body font-medium text-sm uppercase tracking-wider">2º Lote</p>
              <p className="mt-3 text-4xl font-heading font-bold text-text-heading">R$ 67,00</p>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-primary">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium font-body">Vagas limitadas</span>
              </div>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={300}>
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 bg-highlight-soft px-4 py-2 rounded-full mb-8">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary font-body">
                Acesso à gravação incluso para quem garantir a vaga
              </span>
            </div>
          </div>

          <div className="text-center">
            <Button variant="cta" size="cta" className="animate-pulse-soft">
              Garantir minha vaga agora
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default PricingSection;
