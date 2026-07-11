import React from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { modelDetails } from "../data/modelDetails";

export default function ModelDetailsPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-bone w-full min-h-screen py-12 md:py-20">
      <Seo
        title="Modeldaten & Sedcard – Sukarsan Kathirgamanathan"
        description="Vollständige Modeldaten und Sedcard-Download von Sukarsan Kathirgamanathan, Model aus Bern."
        canonicalPath="/modeldaten"
      />
      <Container className="space-y-12 max-w-3xl">
        {/* 3.1 Seiteneinstieg */}
        <div className="text-center">
          <SectionHeading
            eyebrow="Masse & Details"
            headline="Modeldaten"
            subheadline="Alle relevanten Angaben auf einen Blick. Für den vollständigen Download steht die Sedcard als PDF bereit."
            isPageTitle={true}
            align="center"
          />
        </div>

        {/* 3.2 Datentabelle / Definitionsliste */}
        <div className="bg-bone rounded-xl overflow-hidden border border-taupe/30">
          {/* Mobile view: Stacked definition list */}
          <dl className="md:hidden divide-y divide-taupe/30">
            {modelDetails.map((detail, index) => (
              <div
                key={detail.label}
                className={`flex flex-col p-4 ${
                  index % 2 === 0 ? "bg-bone" : "bg-stone"
                }`}
              >
                <dt className="text-[11px] uppercase tracking-wider text-ink/65 font-body font-medium">
                  {detail.label}
                </dt>
                <dd className="text-base text-ink font-body font-normal mt-0.5">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Desktop view: Classic Table with Zebra stripes */}
          <table className="hidden md:table w-full border-collapse">
            <thead>
              <tr className="bg-stone border-b border-taupe/30">
                <th className="text-left py-4 px-6 text-sm uppercase tracking-wider text-ink/75 font-body font-medium w-1/2">
                  Merkmal
                </th>
                <th className="text-left py-4 px-6 text-sm uppercase tracking-wider text-ink/75 font-body font-medium w-1/2">
                  Angabe
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-taupe/30">
              {modelDetails.map((detail, index) => (
                <tr
                  key={detail.label}
                  className={`transition-colors duration-150 ${
                    index % 2 === 0 ? "bg-bone" : "bg-stone"
                  } hover:bg-taupe/10`}
                >
                  <td className="py-3.5 px-6 text-sm font-body font-medium text-ink">
                    {detail.label}
                  </td>
                  <td className="py-3.5 px-6 text-sm font-body font-normal text-ink/95">
                    {detail.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 3.3 Sedcard-Download */}
        <Card className="bg-stone border border-stone/50 rounded-xl p-8 text-center space-y-6 shadow-none">
          <p className="text-base font-body text-ink/80 leading-relaxed max-w-xl mx-auto">
            Die Sedcard fasst die wichtigsten Modeldaten und aktuelle Aufnahmen kompakt zusammen – ideal für Agentur- und Castinganfragen.
          </p>
          
          <div className="pt-2">
            {/* TODO: Datei /public/assets/sedcard/sukarsan-kathirgamanathan-sedcard.pdf muss vor Launch bereitgestellt werden. */}
            <a
              href="/assets/sedcard/sukarsan-kathirgamanathan-sedcard.pdf"
              download="sukarsan-kathirgamanathan-sedcard.pdf"
              className="inline-block"
            >
              <Button variant="primary">
                Sedcard herunterladen (PDF)
              </Button>
            </a>
          </div>
        </Card>

        {/* 3.4 Booking-CTA */}
        <div className="text-center pt-6">
          <Button
            variant="secondary"
            onClick={() => navigate("/kontakt")}
            className="px-8"
          >
            Verfügbarkeit anfragen
          </Button>
        </div>
      </Container>
    </div>
  );
}
