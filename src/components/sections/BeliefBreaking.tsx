import { Button } from "@/components/ui/button";
import beliefImage from "@/assets/belief-image.jpg";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const BeliefBreaking = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-center text-balance">
            Por que emagrecer é{" "}
            <span className="text-primary italic">tão difícil?</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="mt-10 space-y-6">
            <p className="text-text-body text-lg leading-relaxed">
              Porque você está lutando contra o <strong className="text-primary">efeito</strong>, não contra a{" "}
              <strong className="text-primary">causa</strong>.
            </p>
            <p className="text-text-body text-lg leading-relaxed">
              Dietas tratam o corpo como uma máquina. Calorias entram, calorias saem.
              Mas você não é uma máquina. Você é uma mulher com história,
              com marcas, com memórias no corpo.
            </p>
            <p className="text-text-body text-lg leading-relaxed">
              Enquanto você não olhar para{" "}
              <strong className="text-text-heading">o que alimenta o ciclo por dentro</strong>,
              nenhuma dieta do mundo vai funcionar de verdade.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <div className="mt-10">
            <img
              src={beliefImage}
              alt="Mulher se libertando, braços abertos ao vento"
              className="w-full rounded-xl shadow-md object-cover aspect-[16/9]"
              loading="lazy"
            />
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={300}>
          <div className="mt-10 text-center">
            <Button variant="cta" size="cta">
              Quero parar de lutar contra meu corpo
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default BeliefBreaking;
