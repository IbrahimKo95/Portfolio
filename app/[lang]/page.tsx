import { notFound } from "next/navigation";
import Portfolio from "@/components/Portfolio";
import { isLocale } from "@/lib/content";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Portfolio lang={lang} />;
}
