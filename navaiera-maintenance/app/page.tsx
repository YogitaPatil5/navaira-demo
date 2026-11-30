import { Hero } from "@/components/sections/Hero";
import { IntroVideo } from "@/components/sections/IntroVideo";

// NOTE ON SCOPE: In the original static site, src/pages/index.html contained
// six additional section placeholders — Courses, Services, Why, About, FAQ,
// Contact, CTA Band — but every one of them was empty in the source (verified
// against the built dist/index.html). The live homepage today is Hero +
// IntroVideo (added directly on request) + Footer. Rather than invent
// content that wasn't part of the original site, this page mirrors what
// ships today, and is the natural place to add the other sections as
// data-driven components once their real content is provided.

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroVideo />
    </>
  );
}
