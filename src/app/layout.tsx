import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'Academia TimeFitness | Transforme Seu Corpo e Sua Vida',
  description: 'Treinos personalizados, equipamentos modernos e acompanhamento profissional na Academia TimeFitness. Alcance seus objetivos de saúde e bem-estar.',
  keywords: ["academia, TimeFitness, fitness, musculação, treino, saúde, bem-estar, emagrecimento, hipertrofia, personal trainer, ginásio, treino funcional"],
  openGraph: {
    "title": "Academia TimeFitness | Transforme Seu Corpo e Sua Vida",
    "description": "Treinos personalizados, equipamentos modernos e acompanhamento profissional na Academia TimeFitness. Alcance seus objetivos de saúde e bem-estar.",
    "url": "/",
    "siteName": "Academia TimeFitness",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/group-women-working-out-together-gym_23-2148430227.jpg",
        "alt": "Pessoas treinando intensamente na academia moderna"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Academia TimeFitness | Transforme Seu Corpo e Sua Vida",
    "description": "Treinos personalizados, equipamentos modernos e acompanhamento profissional na Academia TimeFitness. Alcance seus objetivos de saúde e bem-estar.",
    "images": [
      "http://img.b2bpic.net/free-photo/group-women-working-out-together-gym_23-2148430227.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
