import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROJECTS, isLocale, type Locale } from "@/lib/content";

// Image d'aperçu quand on partage le lien (Discord, LinkedIn, iMessage…) : le verre et les lumières du site.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ibrahim Konaté · Full-stack dev";

const ROLE: Record<Locale, string> = { fr: "Développeur full stack, ouvert aux offres", en: "Full stack developer, open to opportunities" };

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang: Locale = isLocale(raw) ? raw : "fr";
  const dir = join(process.cwd(), "assets/og");
  const [semi, regular, mono] = await Promise.all([
    readFile(join(dir, "HostGrotesk-SemiBold.ttf")),
    readFile(join(dir, "HostGrotesk-Regular.ttf")),
    readFile(join(dir, "MartianMono-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
          backgroundColor: "#0A0A0B",
          backgroundImage: [
            "radial-gradient(circle at 8% 0%, rgba(255,138,76,.62) 0%, rgba(255,138,76,0) 46%)",
            "radial-gradient(circle at 100% 18%, rgba(139,92,246,.55) 0%, rgba(139,92,246,0) 44%)",
            "radial-gradient(circle at 62% 115%, rgba(110,168,255,.45) 0%, rgba(110,168,255,0) 45%)",
            "radial-gradient(circle at 0% 100%, rgba(255,90,95,.32) 0%, rgba(255,90,95,0) 40%)",
          ].join(", "),
          fontFamily: "Host Grotesk",
        }}
      >
        <div
          style={{
            width: 1040, height: 470, display: "flex", flexDirection: "column", justifyContent: "space-between",
            padding: "64px 72px 56px", borderRadius: 34,
            backgroundColor: "rgba(16,16,18,.72)", border: "1.5px solid rgba(255,255,255,.16)",
            boxShadow: "0 40px 80px -30px rgba(0,0,0,.8)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -3, color: "#F2F2F0", lineHeight: 1 }}>Ibrahim Konaté</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: 26, fontSize: 32, color: "#B4B4B9", fontWeight: 400 }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#7EE2A8", marginRight: 16 }} />
              {ROLE[lang]}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex" }}>
              {PROJECTS.map((p) => (
                <div key={p.id} style={{ display: "flex", alignItems: "center", marginRight: 14, padding: "12px 20px", borderRadius: 16, border: "1.5px solid rgba(255,255,255,.12)", backgroundColor: "rgba(255,255,255,.05)", fontSize: 26, color: "#F2F2F0" }}>
                  <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: p.palette[0], marginRight: 12 }} />
                  {p.label}
                </div>
              ))}
            </div>
            <div style={{ fontFamily: "Martian Mono", fontSize: 22, color: "#B4B4B9" }}>ibrahimko.fr</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Host Grotesk", data: semi, weight: 600, style: "normal" },
        { name: "Host Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "Martian Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
