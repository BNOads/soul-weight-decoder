import { Button } from "@/components/ui/button";
import { Calendar, Video } from "lucide-react";
import logoEvaCarla from "@/assets/logo-eva-carla.png";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const Hero = () => {
  return (
    <section className="relative bg-background overflow-hidden">
      <div className="container-narrow section-padding">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <AnimateOnScroll>
            <img
              src={logoEvaCarla}
              alt="Eva Carla Terapeuta"
              className="w-20 md:w-28 mx-auto mb-10"
              loading="eager"
            />
          </AnimateOnScroll>

          {/* Text Content */}
          <AnimateOnScroll delay={100}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading leading-tight text-text-heading text-balance">
              O que o seu peso está tentando{" "}
              <span className="text-primary italic">te mostrar</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-text-body leading-relaxed max-w-xl mx-auto">
              Aula profunda para entender a raiz emocional, hormonal e comportamental
              do peso e parar de brigar com o corpo.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center gap-2 text-text-body">
                <Calendar className="w-5 h-5 text-primary" />
                <span className="font-medium">26/02 às 20:30h</span>
              </div>
              <div className="flex items-center gap-2 text-text-body">
                <Video className="w-5 h-5 text-primary" />
                <span className="font-medium">Ao vivo + acesso à gravação</span>
              </div>
            </div>

            <div className="mt-10">
              <Button variant="cta" size="cta">
                Quero garantir minha vaga
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Hero;
