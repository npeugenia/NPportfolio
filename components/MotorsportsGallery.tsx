"use client";

import Image from "next/image";

/**
 * Photos motorsport : place les fichiers dans public/hobbies/motorsports/
 * puis ajoute une entrée par image (chemin depuis /public, ex. /hobbies/motorsports/mon-shot.jpg).
 */
export const MOTORSPORTS_PHOTOS: { src: string; alt: string }[] = [
  { src: "/hobbies/motorsports/ms-01.png", alt: "Voiture de sport au salon — plan rapproché avant" },
  { src: "/hobbies/motorsports/ms-02.png", alt: "Ferrari 458 Italia GT2, livrée tricolore et sponsors, exposition Girardo & Co." },
  { src: "/hobbies/motorsports/ms-03.png", alt: "Ferrari 512 S de course, numéro 27, exposition musée" },
  { src: "/hobbies/motorsports/ms-04.png", alt: "BMW Art Car n°2 — BMW 3.0 CSL, Frank Stella, 1976, motif quadrillage" },
  { src: "/hobbies/motorsports/ms-05.png", alt: "Lamborghini Aventador SVJ bleue, aileron et jante bronze" },
  { src: "/hobbies/motorsports/ms-06.png", alt: "Bentley Batur Cabriolet vert métallisé, bande centrale et détails orange" },
  { src: "/hobbies/motorsports/ms-07.png", alt: "Ferrari SF90 XX Stradale rouge, aileron fixe et jantes carbone" },
  { src: "/hobbies/motorsports/ms-08.png", alt: "Mazda 787B livrée Renown, numéro 55, avant-piste Le Mans" },
  { src: "/hobbies/motorsports/ms-09.png", alt: "Détail avant d'une supercar en exposition" },
  { src: "/hobbies/motorsports/ms-10.png", alt: "Pagani Utopia verte, phares doubles et carbone apparent" },
  { src: "/hobbies/motorsports/ms-11.png", alt: "Exposition automobile — détail avant gauche d'une sportive" },
  { src: "/hobbies/motorsports/ms-12.png", alt: "Supercar en exposition — plan rapproché carrosserie et phare" },
  { src: "/hobbies/motorsports/ms-13.png", alt: "BMW Art Car n°17 — BMW M3 GT2, Jeff Koons, 2010, traits multicolores" },
  { src: "/hobbies/motorsports/ms-14.png", alt: "McLaren F1 GTR — vainqueur Le Mans 1995, livrée Ueno Clinic / Michelin" },
  { src: "/hobbies/motorsports/ms-15.png", alt: "Voiture de sport au salon — détail carrosserie" },
  { src: "/hobbies/motorsports/ms-16.png", alt: "Exposition automobile — plan serré sur une sportive" },
  { src: "/hobbies/motorsports/ms-17.png", alt: "BMW 2002 Turbo blanche, bandeau turbo sur spoiler avant" },
  { src: "/hobbies/motorsports/ms-18.png", alt: "Bugatti Veyron deux tons rouge et carbone, stand Bugatti" },
  { src: "/hobbies/motorsports/ms-19.png", alt: "BMW Art Car n°20 — BMW M Hybrid V8, Julie Mehretu, 2024" },
  { src: "/hobbies/motorsports/ms-20.png", alt: "Supercar ou Art Car BMW en exposition" },
  { src: "/hobbies/motorsports/ms-21.png", alt: "Stand Pagani — plusieurs hypercars, écran Ultimate Supercar Garage" },
  { src: "/hobbies/motorsports/ms-22.png", alt: "BMW Art Car — BMW 320i Turbo Group 5, Roy Lichtenstein, 1977" },
  { src: "/hobbies/motorsports/ms-23.png", alt: "Ferrari bleue métallisée, bandes blanches sur capot, logo Cavallino" },
];

export default function MotorsportsGallery() {
  if (MOTORSPORTS_PHOTOS.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 px-6 py-12 text-center">
        <p className="text-sm text-zinc-500">Galerie motorsport — photos à venir.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {MOTORSPORTS_PHOTOS.map((p) => (
        <div
          key={p.src}
          className="relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 shadow-sm"
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ))}
    </div>
  );
}
