import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { TrendingSection } from "@/components/home/trending-section";
import { ExamplePrompts } from "@/components/home/example-prompts";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <TrendingSection />
      <ExamplePrompts />
    </>
  );
}
