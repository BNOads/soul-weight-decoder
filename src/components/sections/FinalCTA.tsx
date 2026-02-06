import { Button } from "@/components/ui/button";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const FinalCTA = () => {
  return (
    <section className="bg-warm section-padding">
      <div className="container-narrow text-center">
        <AnimateOnScroll>
          <p className="text-lg text-text-body font-body italic">Uma verdade que muda tudo:</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-heading text-text-heading leading-tight">
            Seu peso não é o problema.
          </h2>
          <p className="mt-2 text-2xl md:text-4xl font-heading text-primary italic">
            Ele é o sintoma.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <p className="mt-8 text-text-body text-lg max-w-lg mx-auto leading-relaxed">
            Chegou a hora de ouvir o que seu corpo tem a dizer.
            De se reconectar. De se libertar.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={400}>
          <div className="mt-10">
            <Button variant="cta" size="cta" className="animate-pulse-soft">
              Quero entender meu corpo
            </Button>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={500}>
          <p className="mt-8 text-sm text-muted-foreground font-body">
            📅 26 de fevereiro às 20:30h · Ao vivo + gravação disponível
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default FinalCTA;
