import React from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-bone min-h-[60vh] flex items-center justify-center py-16 px-4">
      <Seo
        title="Seite nicht gefunden – Sukarsan Kathirgamanathan"
        description="Die gesuchte Seite existiert nicht oder wurde verschoben."
        canonicalPath="/404"
        noIndex={true}
      />
      <Container className="max-w-md text-center space-y-6">
        <h1 className="text-3xl md:text-4xl font-heading font-light text-ink leading-[1.15]">
          Seite nicht gefunden
        </h1>
        <p className="text-base font-body text-ink/80 leading-relaxed">
          Die gesuchte Seite existiert nicht oder wurde verschoben.
        </p>
        <div className="pt-4">
          <Button variant="primary" onClick={() => navigate("/")} className="px-8">
            Zurück zur Startseite
          </Button>
        </div>
      </Container>
    </div>
  );
}

