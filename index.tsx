import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import navigation from "@/assets/original-navigation.png.asset.json";
import waterTitle from "@/assets/original-water-title.png.asset.json";
import signature from "@/assets/original-signature-infinity.png.asset.json";
import wellbeing from "@/assets/original-wellbeing.png.asset.json";
import collage from "@/assets/original-photo-collage.png.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aligned Wellness — Health and Wealth" },
      {
        name: "description",
        content:
          "Aligned Wellness. Where health and financial health go together, and wellbeing is supported at all levels. Get in touch at hello@alignedwellnessco.space.",
      },
      { property: "og:title", content: "Aligned Wellness — Health and Wealth" },
      {
        property: "og:description",
        content: "Where health and financial health go together. Connect with Aligned Wellness.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div className="wellness-page" id="top">
      <header className="wellness-header">
        <img src={navigation.url} alt="" className="original-artwork" width="1138" height="143" />
        <a href="#top" className="original-home-link" aria-label="Aligned Wellness home" />
        <nav aria-label="Main navigation">
          <a href="#health" className="original-health-link" aria-label="Health" />
          <a href="#wealth" className="original-wealth-link" aria-label="Wealth" />
          <a href="#impact" className="original-impact-link" aria-label="Impact" />
          <a href="#contact" className="original-contact-link" aria-label="Contact" />
        </nav>
      </header>

      <main>
        <section className="original-hero" aria-labelledby="site-title">
          <h1 id="site-title" className="sr-only">
            Aligned Wellness
          </h1>
          <p className="sr-only">Being-ness</p>
          <img
            src={waterTitle.url}
            alt=""
            className="original-artwork"
            width="1138"
            height="426"
            fetchPriority="high"
          />
        </section>

        <section className="original-signature" aria-label="Aligned Wellness, health and wealth">
          <img
            src={signature.url}
            alt="Aligned Wellness. Health and wealth. Original foliage and red infinity symbol."
            className="original-artwork"
            width="1138"
            height="220"
          />
        </section>

        <section className="original-wellbeing" aria-labelledby="wellbeing-title">
          <h2 id="wellbeing-title" className="sr-only">
            Wellbeing
          </h2>
          <img src={wellbeing.url} alt="" className="original-artwork" width="1138" height="551" />
          <article id="health" className="sr-only original-health-content">
            <h3>Health</h3>
            <p>AW Aligned</p>
            <p>
              Where health and financial health go together. Where supporting one is supporting the
              other. Synergy.
            </p>
          </article>
          <article id="wealth" className="sr-only original-wealth-content">
            <h3>Wealth</h3>
            <p>AW Wellness</p>
            <p>Where wellbeing is supported at all levels.</p>
          </article>
        </section>

        <section
          id="impact"
          className="original-gallery"
          aria-label="Ocean, sunlight, and crystals"
        >
          <img
            src={collage.url}
            alt="Original collage of sunlight on coastal ocean water, a golden sunrise, the sun reflected across the sea, and sunlit amber-colored crystals."
            className="original-artwork"
            width="1138"
            height="580"
            loading="lazy"
          />
        </section>

        <section id="contact" className="wellness-contact" aria-label="Contact">
          <p>Questions or ideas? Send us an email.</p>
          <Button asChild variant="outline" className="wellness-email">
            <a href="mailto:hello@alignedwellnessco.space">hello@alignedwellnessco.space</a>
          </Button>
          <p className="contact-domain">Alignedwellnessco.space</p>
        </section>
      </main>
    </div>
  );
}
