import { Button } from "@/components/ui/button";
import consciousnessImage from "@/assets/consciousness-image.jpg";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const ConsciousnessSection = () => {
  return (
    <section className="bg-warm section-padding">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-center text-balance">
            O peso não é apenas{" "}
            <span className="text-primary italic">gordura acumulada.</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <p className="text-text-body text-lg leading-relaxed">
                Ele é um grito silencioso do seu corpo pedindo atenção.
                Um pedido que você talvez tenha ignorado por anos enquanto
                tentava mais uma dieta, mais um protocolo, mais uma restrição.
              </p>
              <p className="text-text-body text-lg leading-relaxed">
                E se eu te dissesse que o problema nunca foi a comida?
                Que cada quilo acumulado carrega uma história,
                uma emoção engolida, uma dor que não encontrou outro caminho?
              </p>
              <p className="text-text-body text-lg leading-relaxed font-medium">
                Seu corpo fala. Ele sempre falou.
                Mas ninguém te ensinou a ouvir.
              </p>
            </div>
            <div className="relative">
              <img
                src={consciousnessImage}
                alt="Mulher em momento de reflexão e autoconhecimento"
                className="w-full rounded-xl shadow-md object-cover aspect-square"
                loading="lazy"
              />
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <div className="mt-12 text-center">
            <Button variant="cta" size="cta">
              Quero entender o que meu corpo está mostrando
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default ConsciousnessSection;
