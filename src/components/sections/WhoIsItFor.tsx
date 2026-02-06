import { Check } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const identifications = [
  "Já tentou várias dietas e sempre volta ao peso anterior",
  "Sente que come por ansiedade, estresse ou tristeza",
  "Tem uma relação difícil com o espelho e com seu corpo",
  "Sente culpa depois de comer e entra em ciclo de restrição",
  "Sabe que precisa mudar, mas não sabe por onde começar",
  "Quer entender o que está por trás do peso de uma vez por todas",
];

const WhoIsItFor = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-heading text-text-heading text-center text-balance">
            Essa aula é para{" "}
            <span className="text-primary italic">você que:</span>
          </h2>
        </AnimateOnScroll>

        <div className="mt-12 space-y-4 max-w-2xl mx-auto">
          {identifications.map((item, i) => (
            <AnimateOnScroll key={i} delay={100 + i * 80}>
              <div className="flex items-start gap-4 p-4">
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-primary-foreground" />
                </div>
                <p className="text-text-body text-lg leading-relaxed">{item}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoIsItFor;
