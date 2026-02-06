import { Button } from "@/components/ui/button";
import { Calendar, Video } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const Hero = () => {
  return (
    <section className="relative bg-background overflow-hidden">
      <div className="container-wide section-padding">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <AnimateOnScroll className="order-2 lg:order-1 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading leading-tight text-text-heading text-balance">
              O que o seu peso está tentando{" "}
              <span className="text-primary italic">te mostrar</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-text-body leading-relaxed max-w-xl mx-auto lg:mx-0">
              Aula profunda para entender a raiz emocional, hormonal e comportamental
              do peso e parar de brigar com o corpo.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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

          {/* Image */}
          <AnimateOnScroll className="order-1 lg:order-2" delay={200}>
            <div className="relative">
              <div className="absolute -inset-4 bg-accent rounded-2xl -z-10" />
              <img
                src={heroImage}
                alt="Mulher em momento de autoconexão e paz interior"
                className="w-full rounded-2xl shadow-lg object-cover aspect-[4/3]"
                loading="eager"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Hero;
