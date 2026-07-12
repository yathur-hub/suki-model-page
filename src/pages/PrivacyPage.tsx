import React from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function PrivacyPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-bone w-full min-h-screen py-12 md:py-20">
      <Seo
        title="Datenschutz – Sukarsan Kathirgamanathan"
        description="Datenschutzerklärung gemäss Schweizer Recht und DSG."
        canonicalPath="/datenschutz"
      />
      <Container className="max-w-2xl space-y-12">
        {/* Seiteneinstieg */}
        <div className="text-left space-y-4">
          <SectionHeading
            eyebrow="Rechtliches"
            headline="Datenschutzerklärung"
            subheadline="Informationen darüber, welche Personendaten beim Besuch und bei der Nutzung dieser Website bearbeitet werden, zu welchen Zwecken dies geschieht und welche Rechte Ihnen zustehen."
            isPageTitle={true}
            align="left"
          />
        </div>

        {/* Structured Legal Content */}
        <div className="space-y-10 pt-4 text-ink">

          {/* 1. Verantwortliche Stelle */}
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              1. Verantwortliche Stelle
            </h2>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p>Verantwortlich für die Bearbeitung von Personendaten im Zusammenhang mit dieser Website ist:</p>
              <p className="font-medium text-ink pt-2">Sukarsan Kathirgamanathan</p>
              <p>Wabernstrasse 63</p>
              <p>3007 Bern</p>
              <p>Schweiz</p>
              <div className="pt-2">
                <p>E-Mail: <a href="mailto:info@sugarsan.ch" className="text-caramel hover:underline">info@sugarsan.ch</a></p>
                <p>Telefon: <a href="tel:+41786328590" className="text-caramel hover:underline">+41 78 632 85 90</a></p>
              </div>
            </div>
          </div>

          {/* 2. Allgemeine Hinweise */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              2. Allgemeine Hinweise
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Der Schutz Ihrer Personendaten ist uns wichtig. Diese Datenschutzerklärung informiert darüber, welche Personendaten beim Besuch und bei der Nutzung dieser Website bearbeitet werden, zu welchen Zwecken dies geschieht und welche Rechte Ihnen zustehen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Bearbeitung von Personendaten erfolgt insbesondere nach dem schweizerischen Bundesgesetz über den Datenschutz, DSG. Soweit die Datenschutz-Grundverordnung der Europäischen Union, DSGVO, auf einzelne Bearbeitungen anwendbar ist, werden zusätzlich deren Vorgaben berücksichtigt.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Als Personendaten gelten alle Angaben, die sich auf eine bestimmte oder bestimmbare natürliche Person beziehen.
            </p>
          </div>

          {/* 3. Bearbeitungszwecke */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              3. Bearbeitungszwecke
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Personendaten können insbesondere zu folgenden Zwecken bearbeitet werden:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>Bereitstellung und Sicherstellung des Betriebs der Website</li>
              <li>Bearbeitung von Anfragen und Kontaktaufnahmen</li>
              <li>Anbahnung und Abwicklung von Model-, Werbe- und Produktionsanfragen</li>
              <li>Kommunikation mit Interessenten, Auftraggebern und Geschäftspartnern</li>
              <li>Analyse und Optimierung der Website</li>
              <li>Reichweitenmessung und Erfolgskontrolle</li>
              <li>Marketing und Ausspielung relevanter Werbung</li>
              <li>Schutz vor Missbrauch, Betrug und technischen Angriffen</li>
              <li>Erfüllung gesetzlicher Pflichten</li>
              <li>Durchsetzung oder Abwehr rechtlicher Ansprüche</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Wir bearbeiten nur diejenigen Personendaten, die für den jeweiligen Zweck erforderlich sind.
            </p>
          </div>

          {/* 4. Beim Besuch der Website bearbeitete Daten */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              4. Beim Besuch der Website bearbeitete Daten
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Beim Aufruf dieser Website können durch den Browser beziehungsweise die eingesetzte technische Infrastruktur automatisch bestimmte Informationen übermittelt und in Server-Protokolldateien erfasst werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Dazu können insbesondere gehören:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>IP-Adresse</li>
              <li>Datum und Zeit des Zugriffs</li>
              <li>aufgerufene Seite oder Datei</li>
              <li>übertragene Datenmenge</li>
              <li>zuvor besuchte Website</li>
              <li>Browsertyp und Browserversion</li>
              <li>Betriebssystem</li>
              <li>Gerätetyp</li>
              <li>Spracheinstellungen</li>
              <li>ungefähre geografische Region</li>
              <li>Statuscodes und technische Fehlermeldungen</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Diese Daten werden bearbeitet, um die Website technisch bereitzustellen, ihre Sicherheit zu gewährleisten, Störungen zu erkennen und die Nutzung statistisch auszuwerten.
            </p>
          </div>

          {/* 5. Kontaktaufnahme */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              5. Kontaktaufnahme
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Wenn Sie uns per E-Mail, Telefon oder über ein Kontaktformular kontaktieren, bearbeiten wir die von Ihnen übermittelten Angaben.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Dazu können insbesondere gehören:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>Vorname und Nachname</li>
              <li>E-Mail-Adresse</li>
              <li>Telefonnummer</li>
              <li>Unternehmen oder Organisation</li>
              <li>Art der Anfrage</li>
              <li>Angaben zur geplanten Produktion oder Zusammenarbeit</li>
              <li>gewünschter Zeitraum und Einsatzort</li>
              <li>Inhalt der Nachricht</li>
              <li>weitere freiwillig übermittelte Informationen</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Daten werden verwendet, um Ihre Anfrage zu prüfen, zu beantworten und eine mögliche Zusammenarbeit vorzubereiten oder abzuwickeln.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed italic">
              Bitte übermitteln Sie über das Kontaktformular keine besonders schützenswerten oder vertraulichen Personendaten, sofern dies nicht ausdrücklich erforderlich und vorgängig vereinbart wurde.
            </p>
          </div>

          {/* 6. Formspree */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              6. Formspree
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Für die technische Verarbeitung und Übermittlung von Kontaktformularen kann Formspree eingesetzt werden.
            </p>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">Anbieter ist:</p>
              <p>Formspree, Inc.</p>
              <p>USA</p>
            </div>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Wenn Sie ein Formular absenden, werden die von Ihnen eingegebenen Informationen an Formspree übermittelt, dort technisch verarbeitet und an uns weitergeleitet. Formspree kann Formularübermittlungen zudem in einem administrativen Posteingang speichern sowie Massnahmen zur Spam- und Missbrauchserkennung einsetzen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Bearbeitet werden können insbesondere:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>eingegebene Formularinhalte</li>
              <li>Kontaktdaten</li>
              <li>IP-Adresse</li>
              <li>Datum und Zeit der Übermittlung</li>
              <li>Browser- und Geräteinformationen</li>
              <li>technische Metadaten</li>
              <li>Informationen zur Spam-Erkennung</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Bearbeitung erfolgt zum Zweck der sicheren Übermittlung und Bearbeitung Ihrer Anfrage.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Formspree gibt an, bei der Auftragsbearbeitung unter anderem auf Standardvertragsklauseln als Schutzmechanismus für internationale Datenübermittlungen zurückzugreifen.
            </p>
          </div>

          {/* 7. HubSpot */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              7. HubSpot
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Für die Verwaltung und Bearbeitung von Anfragen, Kontakten und möglichen Geschäftsbeziehungen kann HubSpot eingesetzt werden.
            </p>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">Anbieter ist je nach Vertragsverhältnis eine Gesellschaft der HubSpot-Unternehmensgruppe, insbesondere:</p>
              <p>HubSpot, Inc.</p>
              <p>25 First Street</p>
              <p>Cambridge, Massachusetts 02141</p>
              <p>USA</p>
            </div>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              In HubSpot können insbesondere folgende Daten gespeichert und bearbeitet werden:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>Name</li>
              <li>Kontaktdaten</li>
              <li>Unternehmen</li>
              <li>Inhalt und Verlauf von Anfragen</li>
              <li>Kommunikationshistorie</li>
              <li>Informationen über eine mögliche Zusammenarbeit</li>
              <li>Website- und Interaktionsdaten</li>
              <li>Einwilligungs- und Präferenzinformationen</li>
              <li>technische Metadaten</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              HubSpot wird insbesondere für das Kontaktmanagement, die Bearbeitung von Anfragen, die Dokumentation der Kommunikation und gegebenenfalls für Analyse- oder Marketingfunktionen verwendet.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Je nach technischer Konfiguration kann HubSpot Cookies oder vergleichbare Technologien einsetzen und Interaktionen mit der Website erfassen. Nicht technisch notwendige HubSpot-Funktionen werden nur eingesetzt, wenn die hierfür erforderliche Einwilligung vorliegt.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              HubSpot veröffentlicht eine Datenschutzrichtlinie und ein Data Processing Agreement für die Bearbeitung von Kundendaten. HubSpot verweist für Übermittlungen zwischen der Schweiz und den USA unter anderem auf das Swiss-U.S. Data Privacy Framework sowie weitere vertragliche Schutzmechanismen.
            </p>
          </div>

          {/* 8. Google Tag Manager */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              8. Google Tag Manager
            </h2>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">Anbieter ist:</p>
              <p>Google Ireland Limited</p>
              <p>Gordon House, Barrow Street</p>
              <p>Dublin 4, Irland</p>
            </div>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Der Google Tag Manager dient der zentralen Verwaltung und Auslösung von Website-Tags. Über ihn können beispielsweise Analyse-, Marketing- oder Conversion-Tags eingebunden werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Der Tag Manager ist selbst primär ein Verwaltungswerkzeug. Die über ihn eingebundenen Dienste können jedoch Personendaten bearbeiten, Cookies setzen oder Informationen an Drittanbieter übermitteln.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Welche Daten tatsächlich bearbeitet werden, hängt von den über den Google Tag Manager ausgelösten Diensten und Ihren Einwilligungseinstellungen ab.
            </p>
          </div>

          {/* 9. Google Analytics 4 */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              9. Google Analytics 4
            </h2>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">Anbieter ist:</p>
              <p>Google Ireland Limited</p>
              <p>Gordon House, Barrow Street</p>
              <p>Dublin 4, Irland</p>
            </div>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Google Analytics kann Informationen darüber erfassen, wie Besucher diese Website nutzen. Dazu können insbesondere gehören:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>aufgerufene Seiten</li>
              <li>Besuchsdauer</li>
              <li>Scroll- und Klickverhalten</li>
              <li>ungefähre geografische Region</li>
              <li>Geräte- und Browserinformationen</li>
              <li>Bildschirmauflösung</li>
              <li>Betriebssystem</li>
              <li>Einstiegs- und Ausstiegsseiten</li>
              <li>Kampagnen- und Herkunftsinformationen</li>
              <li>technische Ereignisse</li>
              <li>Interaktionen mit Formularen und Schaltflächen</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Google erklärt, dass IP-Adressen von Besuchern aus der Schweiz, der Europäischen Union und dem Vereinigten Königreich vor der dauerhaften Speicherung verworfen und in Google Analytics 4 nicht protokolliert oder gespeichert werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Google Analytics wird eingesetzt, um die Nutzung der Website zu verstehen, technische und inhaltliche Schwachstellen zu erkennen und das Angebot zu optimieren.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Nutzung erfolgt, soweit erforderlich, nur nach Ihrer Einwilligung über die eingesetzte Einwilligungsverwaltung.
            </p>
          </div>

          {/* 10. Google Marketing Platform */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              10. Google Marketing Platform
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Diese Website kann Dienste der Google Marketing Platform einsetzen, um Marketingmassnahmen zu messen, Zielgruppen zu bilden und die Wirksamkeit von Werbekampagnen auszuwerten.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Je nach eingesetzten Funktionen können insbesondere folgende Daten bearbeitet werden:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>Cookie- und Gerätekennungen</li>
              <li>Browser- und Geräteinformationen</li>
              <li>besuchte Seiten</li>
              <li>Klicks und Interaktionen</li>
              <li>Conversion-Ereignisse</li>
              <li>Kampagneninformationen</li>
              <li>ungefähre geografische Daten</li>
              <li>Angaben zur Herkunft eines Websitebesuchs</li>
              <li>Informationen zur Ausspielung und Messung von Werbung</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Daten können dazu verwendet werden, den Erfolg von Werbekampagnen zu messen, wiederkehrende Besucher zu erkennen und Werbung relevanter auszuspielen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Marketing- und Werbetechnologien werden nur eingesetzt, wenn die hierfür erforderliche Einwilligung erteilt wurde.
            </p>
          </div>

          {/* 11. Einwilligungsverwaltung und Google Consent Mode */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              11. Einwilligungsverwaltung und Google Consent Mode
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Für Analyse- und Marketingdienste kann eine Einwilligungsverwaltung eingesetzt werden. Dabei können Sie entscheiden, welchen Kategorien von Cookies und Datenbearbeitungen Sie zustimmen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Ihre Auswahl kann insbesondere folgende Kategorien betreffen:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>notwendige Technologien</li>
              <li>Analyse und Statistik</li>
              <li>Marketing und Werbung</li>
              <li>externe Medien oder Dienste</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Google Consent Mode kann verwendet werden, um die Einwilligungsentscheidung an Google-Tags zu übermitteln. Die Google-Tags passen ihr Verhalten anschliessend an den erteilten oder verweigerten Einwilligungsstatus an.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Ihre Einwilligung ist freiwillig und kann jederzeit über die Cookie- beziehungsweise Datenschutzeinstellungen der Website geändert oder widerrufen werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Rechtmässigkeit der bis zum Widerruf erfolgten Bearbeitung bleibt davon unberührt.
            </p>
          </div>

          {/* 12. Cookies und vergleichbare Technologien */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              12. Cookies und vergleichbare Technologien
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Diese Website kann Cookies, Local Storage, Pixel, Tags und ähnliche Technologien einsetzen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Cookies sind kleine Dateien, die auf Ihrem Endgerät gespeichert werden. Sie können technisch notwendig sein oder der Analyse, Personalisierung und Vermarktung dienen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Wir unterscheiden insbesondere:
            </p>
            <div className="space-y-3 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <p><strong className="text-ink">Notwendige Technologien:</strong> Diese sind erforderlich, damit die Website sicher und funktionsfähig bereitgestellt werden kann. Sie können beispielsweise für Sicherheitsfunktionen, Formularübermittlungen oder die Speicherung Ihrer Datenschutzauswahl verwendet werden.</p>
              <p><strong className="text-ink">Analyse-Technologien:</strong> Diese helfen uns zu verstehen, wie die Website genutzt wird und wie sie verbessert werden kann.</p>
              <p><strong className="text-ink">Marketing-Technologien:</strong> Diese dienen der Messung und Optimierung von Werbekampagnen sowie gegebenenfalls der personalisierten Ansprache.</p>
            </div>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Nicht notwendige Technologien werden nur eingesetzt, wenn die erforderliche Einwilligung erteilt wurde.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Sie können Cookies zudem über die Einstellungen Ihres Browsers löschen, blockieren oder einschränken. Dies kann dazu führen, dass einzelne Funktionen der Website nicht mehr vollständig verfügbar sind.
            </p>
          </div>

          {/* 13. Cloudflare */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              13. Cloudflare
            </h2>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">Anbieter ist:</p>
              <p>Cloudflare, Inc.</p>
              <p>101 Townsend Street</p>
              <p>San Francisco, California 94107</p>
              <p>USA</p>
            </div>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Cloudflare kann insbesondere als Content Delivery Network, DNS-Dienst, Sicherheitsdienst, Proxy und Schutz vor automatisierten Angriffen eingesetzt werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Dabei können insbesondere folgende Daten bearbeitet werden:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>IP-Adresse</li>
              <li>Browser- und Geräteinformationen</li>
              <li>aufgerufene Inhalte</li>
              <li>Datum und Zeit des Zugriffs</li>
              <li>technische Protokolldaten</li>
              <li>Netzwerk- und Verbindungsinformationen</li>
              <li>Sicherheitsereignisse</li>
              <li>Informationen zur Erkennung missbräuchlicher Zugriffe</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Datenbearbeitung dient insbesondere der Auslieferung der Website, der Abwehr von Angriffen, der Sicherstellung der Verfügbarkeit und der Optimierung der Ladegeschwindigkeit.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Cloudflare bearbeitet Daten über ein weltweit verteiltes Netzwerk. Dadurch können Daten auch ausserhalb der Schweiz bearbeitet werden.
            </p>
          </div>

          {/* 14. GitHub */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              14. GitHub
            </h2>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">Anbieter ist:</p>
              <p>GitHub, Inc.</p>
              <p>88 Colin P. Kelly Jr. Street</p>
              <p>San Francisco, California 94107</p>
              <p>USA</p>
            </div>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Für die Entwicklung, Versionsverwaltung, Bereitstellung oder Speicherung des Quellcodes und einzelner Website-Assets kann GitHub verwendet werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Soweit öffentlich bereitgestellte Website-Dateien, Bilder oder technische Ressourcen über GitHub-Infrastrukturen abgerufen werden, können dabei technische Verbindungsdaten an GitHub übermittelt werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Dazu können insbesondere gehören:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>IP-Adresse</li>
              <li>Browser- und Geräteinformationen</li>
              <li>Datum und Zeit des Zugriffs</li>
              <li>angeforderte Datei oder Ressource</li>
              <li>technische Protokolldaten</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              GitHub kann zudem als reine Entwicklungs- und Versionsverwaltungsplattform verwendet werden. In diesem Fall erhalten Websitebesucher nicht zwingend direkten Kontakt zu GitHub-Systemen.
            </p>
          </div>

          {/* 15. Externe Links */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              15. Externe Links
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Diese Website kann Links zu Websites oder Diensten Dritter enthalten. Sobald Sie einen solchen Link aufrufen, gelten die Datenschutzbestimmungen des jeweiligen Drittanbieters.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Wir haben keinen Einfluss darauf, welche Personendaten externe Anbieter bearbeiten und wie lange diese gespeichert werden.
            </p>
          </div>

          {/* 16. Datenbekanntgabe an Dritte */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              16. Datenbekanntgabe an Dritte
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Personendaten können an Dienstleister und Vertragspartner weitergegeben werden, soweit dies für den Betrieb der Website, die Bearbeitung von Anfragen oder die Erbringung vereinbarter Leistungen erforderlich ist.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Zu den möglichen Empfängern gehören insbesondere:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>Hosting- und Infrastrukturprovider</li>
              <li>IT- und Sicherheitsdienstleister</li>
              <li>Formular- und Kommunikationsanbieter</li>
              <li>CRM-Anbieter</li>
              <li>Analyse- und Marketinganbieter</li>
              <li>Entwickler und technische Betreuungspartner</li>
              <li>Fotografen, Agenturen oder Produktionspartner, sofern dies zur Bearbeitung einer konkreten Anfrage erforderlich ist</li>
              <li>Behörden oder Gerichte, soweit eine gesetzliche Pflicht besteht</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Dienstleister bearbeiten Personendaten grundsätzlich nur im Rahmen ihrer jeweiligen Aufgaben und vertraglichen Verpflichtungen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Es findet kein Verkauf Ihrer Personendaten statt.
            </p>
          </div>

          {/* 17. Datenbearbeitung im Ausland */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              17. Datenbearbeitung im Ausland
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Einige der eingesetzten Dienstleister befinden sich ausserhalb der Schweiz oder bearbeiten Daten über internationale Infrastrukturen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Personendaten können insbesondere in Staaten des Europäischen Wirtschaftsraums und in den USA bearbeitet werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Bei Übermittlungen in Staaten ohne vom Bundesrat anerkanntes angemessenes Datenschutzniveau werden, soweit erforderlich, geeignete Schutzmassnahmen eingesetzt. Dazu gehören insbesondere:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>anerkannte Datenschutzrahmen</li>
              <li>Standarddatenschutzklauseln</li>
              <li>vertragliche Datenschutzvereinbarungen</li>
              <li>technische und organisatorische Schutzmassnahmen</li>
              <li>gesetzlich vorgesehene Ausnahmen</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Bei internationalen Datenübermittlungen kann trotz dieser Schutzmassnahmen nicht vollständig ausgeschlossen werden, dass ausländische Behörden im Rahmen der dort geltenden Rechtsordnung auf Daten zugreifen.
            </p>
          </div>

          {/* 18. Speicherdauer */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              18. Speicherdauer
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Personendaten werden nur so lange gespeichert, wie dies für den jeweiligen Bearbeitungszweck erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Speicherdauer richtet sich insbesondere nach:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>Dauer der Bearbeitung einer Anfrage</li>
              <li>Bestehen einer geschäftlichen Beziehung</li>
              <li>gesetzlichen Dokumentations- und Aufbewahrungspflichten</li>
              <li>berechtigten Interessen an der Beweissicherung</li>
              <li>technischen Sicherheitsanforderungen</li>
              <li>den Aufbewahrungseinstellungen der eingesetzten Dienste</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Anfragen, aus denen keine Zusammenarbeit entsteht, werden gelöscht oder anonymisiert, sobald sie für die Bearbeitungszwecke nicht mehr erforderlich sind, sofern keine gesetzlichen oder berechtigten Gründe für eine längere Aufbewahrung bestehen.
            </p>
          </div>

          {/* 19. Datensicherheit */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              19. Datensicherheit
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Wir treffen angemessene technische und organisatorische Massnahmen, um Personendaten vor Verlust, Missbrauch, unbefugtem Zugriff, Veränderung und unzulässiger Offenlegung zu schützen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Dazu können insbesondere gehören:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>verschlüsselte Datenübertragung</li>
              <li>Zugriffs- und Berechtigungskonzepte</li>
              <li>sichere Passwörter und Mehrfaktor-Authentifizierung</li>
              <li>regelmässige Softwareaktualisierungen</li>
              <li>Sicherheits- und Missbrauchsschutz</li>
              <li>beschränkter Zugriff auf Kontakt- und Geschäftsdaten</li>
              <li>vertragliche Vereinbarungen mit Dienstleistern</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Eine vollständig risikofreie Datenübertragung über das Internet kann jedoch nicht garantiert werden.
            </p>
          </div>

          {/* 20. Rechte betroffener Personen */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              20. Rechte betroffener Personen
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Im Rahmen des anwendbaren Datenschutzrechts können Ihnen insbesondere folgende Rechte zustehen:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4 font-body text-base text-ink/80 leading-relaxed">
              <li>Auskunft über die bearbeiteten Personendaten</li>
              <li>Berichtigung unrichtiger Daten</li>
              <li>Löschung von Personendaten</li>
              <li>Einschränkung bestimmter Bearbeitungen</li>
              <li>Herausgabe oder Übertragung bestimmter Daten</li>
              <li>Widerruf einer erteilten Einwilligung</li>
              <li>Widerspruch gegen bestimmte Datenbearbeitungen</li>
            </ul>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Ausübung dieser Rechte kann eingeschränkt oder ausgeschlossen sein, wenn gesetzliche Pflichten, überwiegende Interessen Dritter oder andere gesetzliche Ausnahmen entgegenstehen.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Zur Ausübung Ihrer Rechte können Sie uns unter folgender Adresse kontaktieren:
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              <a href="mailto:info@sugarsan.ch" className="text-caramel hover:underline">info@sugarsan.ch</a>
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed italic">
              Zur Verhinderung unberechtigter Auskünfte kann ein geeigneter Identitätsnachweis verlangt werden.
            </p>
          </div>

          {/* 21. Beschwerderecht */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              21. Beschwerderecht
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Sie haben das Recht, sich bei der zuständigen Datenschutzaufsichtsbehörde zu beschweren.
            </p>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p>In der Schweiz ist dies:</p>
              <p className="font-medium text-ink">Eidgenössischer Datenschutz- und Öffentlichkeitsbeauftragter (EDÖB)</p>
              <p>Feldeggweg 1</p>
              <p>3003 Bern</p>
              <p>Schweiz</p>
            </div>
          </div>

          {/* 22. Änderungen dieser Datenschutzerklärung */}
          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              22. Änderungen dieser Datenschutzerklärung
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Diese Datenschutzerklärung kann jederzeit angepasst werden, insbesondere wenn sich die Website, die eingesetzten Dienste oder die rechtlichen Anforderungen ändern.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Es gilt die jeweils auf dieser Website veröffentlichte Fassung.
            </p>
            <p className="font-body text-base text-ink/60 pt-2 font-medium">
              Stand: Juli 2026
            </p>
          </div>

        </div>

        {/* Dynamic CTA */}
        <Card className="bg-stone border border-stone/50 rounded-xl p-8 text-center space-y-6 shadow-none mt-12">
          <p className="text-base font-body text-ink/80 leading-relaxed max-w-md mx-auto">
            Fragen zum Datenschutz oder zu diesen Angaben beantworten wir gerne direkt.
          </p>
          <div>
            <Button
              variant="secondary"
              onClick={() => navigate("/kontakt")}
            >
              Kontakt aufnehmen
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
}
