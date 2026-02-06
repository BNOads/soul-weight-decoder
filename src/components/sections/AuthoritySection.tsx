import facilitatorImage from "@/assets/facilitator-image.jpg";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const AuthoritySection = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-center text-balance">
            Sobre a{" "}
            <span className="text-primary italic">facilitadora</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <div className="mt-12 grid md:grid-cols-5 gap-10 items-center">
            <div className="md:col-span-2">
              <img
                src={facilitatorImage}
                alt="Foto da facilitadora Eva Carla"
                className="w-full max-w-xs mx-auto rounded-xl shadow-md object-cover aspect-[3/4]"
                loading="lazy"
              />
            </div>
            <div className="md:col-span-3 space-y-5">
              <h3 className="text-2xl font-heading text-text-heading font-semibold">
                Eva Carla
              </h3>
              <p className="text-text-body text-lg leading-relaxed">
                Especialista em transformação emocional e comportamental relacionada ao peso.
                Há anos ajuda mulheres a entenderem que o peso não é o inimigo —
                é o mensageiro.
              </p>
              <p className="text-text-body text-lg leading-relaxed">
                Sua abordagem une ciência, consciência corporal e acolhimento
                profundo, guiando mulheres numa jornada de reencontro com seus
                corpos e suas histórias.
              </p>
              <p className="text-text-body text-lg leading-relaxed font-medium">
                Já impactou milhares de mulheres que decidiram parar de lutar
                contra si mesmas e começar a se ouvir.
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default AuthoritySection;
