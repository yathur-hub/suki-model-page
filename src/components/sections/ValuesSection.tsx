import React from "react";
import { motion } from "motion/react";
import Container from "../ui/Container";
import { usePrefersReducedMotion } from "../layout/PageTransition";

interface ValueItem {
  number: string;
  title: string;
  description: string;
}

const VALUES_DATA: ValueItem[] = [
  {
    number: "01",
    title: "Respekt",
    description: "Ein professionelles Miteinander beginnt für mich mit Respekt. Ich begegne Fotografen, Kreativteams, Stylisten, Models und allen weiteren Beteiligten aufmerksam und wertschätzend. Unterschiedliche Perspektiven und Arbeitsweisen sehe ich als Bereicherung für das gemeinsame Ergebnis.",
  },
  {
    number: "02",
    title: "Professionalität",
    description: "Ich trete vorbereitet, fokussiert und verantwortungsbewusst auf. Dazu gehören ein gepflegtes Erscheinungsbild, eine konzentrierte Arbeitsweise und ein verlässlicher Umgang mit Anforderungen am Set. Auch in anspruchsvollen Situationen bewahre ich Ruhe und arbeite lösungsorientiert weiter.",
  },
  {
    number: "03",
    title: "Verbindlichkeit",
    description: "Absprachen sind für mich verbindlich. Ich kommuniziere frühzeitig, halte vereinbarte Termine ein und übernehme Verantwortung für meinen Beitrag zur Produktion. Auftraggeber und Teams sollen sich darauf verlassen können, dass Zusagen eingehalten werden.",
  },
  {
    number: "04",
    title: "Offenheit",
    description: "Jede Produktion bringt neue Ideen, Menschen und Anforderungen mit sich. Ich bin offen für Regieanweisungen, Feedback und kreative Veränderungen. Diese Flexibilität ermöglicht es mir, mich schnell auf unterschiedliche Konzepte, Rollen und Situationen einzustellen.",
  },
  {
    number: "05",
    title: "Teamgeist",
    description: "Starke Ergebnisse entstehen durch gute Zusammenarbeit. Ich bringe mich aktiv und positiv in das Team ein, unterstütze einen effizienten Ablauf und trage zu einer angenehmen Atmosphäre am Set bei. Dabei steht nicht die einzelne Person, sondern das gemeinsame Resultat im Mittelpunkt.",
  },
];

export const ValuesSection: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: prefersReduced ? 0 : 16,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReduced ? 0.01 : 0.45,
        ease: [0.25, 0.1, 0.25, 1.0],
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-bone border-t border-stone/30">
      <Container>
        {/* Intro-Text "Arbeitsverständnis" */}
        <div className="max-w-3xl mx-auto text-left space-y-6 mb-16 md:mb-20">
          <span className="block text-[13px] font-body font-medium uppercase tracking-[0.08em] text-caramel">
            Arbeitsphilosophie
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-light text-ink leading-[1.15]">
            Arbeitsverständnis
          </h2>
          <div className="space-y-6 text-base md:text-lg font-body text-ink/80 leading-[1.7]">
            <p>
              Zuverlässigkeit und Pünktlichkeit sind für mich selbstverständlich. Ich bereite mich auf jedes Shooting sorgfältig vor, arbeite konzentriert und bin offen für Regieanweisungen sowie konstruktives Feedback am Set. Eine klare Kommunikation vor der Produktion zu Ablauf, Erwartungen und Rahmenbedingungen ist mir besonders wichtig.
            </p>
            <p>
              Meine Zusammenarbeit basiert auf fünf zentralen Werten: Respekt, Professionalität, Verbindlichkeit, Offenheit und Teamgeist. Ich begegne allen Beteiligten wertschätzend, halte Absprachen konsequent ein und bringe mich mit einer positiven und lösungsorientierten Haltung in jede Produktion ein. Gleichzeitig bin ich offen für neue Ideen, unterschiedliche kreative Perspektiven und kurzfristige Anpassungen am Set.
            </p>
            <p>
              Mein Ziel ist eine angenehme, effiziente und professionelle Zusammenarbeit, bei der sich alle Beteiligten aufeinander verlassen können und gemeinsam das bestmögliche Ergebnis entsteht.
            </p>
          </div>
        </div>

        {/* 5 Werte als hochwertige, reduzierte Karten */}
        <div className="max-w-5xl mx-auto w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 md:gap-8"
          >
            {VALUES_DATA.map((item, index) => {
              // Responsive grid mapping to achieve:
              // - Mobile: 1 col (all cards col-span-1)
              // - Tablet: 2 cols (card 1-4 are col-span-1, card 5 is col-span-2)
              // - Desktop: 6 cols (cards are col-span-2, row 2 centers cards 4 & 5 using lg:col-start-2)
              let colSpanClass = "col-span-1";
              if (index === 0 || index === 1 || index === 2) {
                colSpanClass = "col-span-1 md:col-span-1 lg:col-span-2";
              } else if (index === 3) {
                colSpanClass = "col-span-1 md:col-span-1 lg:col-start-2 lg:col-span-2";
              } else if (index === 4) {
                colSpanClass = "col-span-1 md:col-span-2 lg:col-span-2";
              }

              return (
                <motion.div
                  key={item.number}
                  variants={cardVariants}
                  className={`${colSpanClass} group relative bg-stone/20 border border-stone/50 rounded-xl p-8 md:p-10 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-caramel/30 hover:bg-stone/30 hover:shadow-[0_12px_40px_rgba(108,71,58,0.015)] flex flex-col justify-between`}
                >
                  <div className="space-y-4 text-left">
                    <span className="font-mono text-xs text-caramel/60 tracking-widest block transition-colors duration-300 group-hover:text-caramel font-semibold">
                      {item.number}
                    </span>
                    <h3 className="font-heading font-medium text-xl md:text-2xl text-ink leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm md:text-[15px] text-ink/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default ValuesSection;
