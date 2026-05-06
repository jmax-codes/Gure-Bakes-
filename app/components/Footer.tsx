import React from 'react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full bg-gure-darkbrown flex flex-col items-center">
      <div className="w-full py-16 md:py-20 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 px-6 md:px-10">
        <div className="relative w-[120px] h-[120px] md:w-[200px] md:h-[200px] mix-blend-plus-lighter opacity-80 hover:opacity-100 transition-opacity shrink-0">
          <Image
            src="https://storage.googleapis.com/m2-resourcedir/project-159670/6fd7de1f-7bde-46da-a7a2-fde907931f6e.png"
            fill
            alt="Gure Bakes Logo"
            className="object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <h2 className="font-serif text-5xl sm:text-6xl md:text-[80px] lg:text-[100px] text-gure-cream uppercase tracking-widest text-center leading-none">
          Gure Bakes
        </h2>
      </div>

      <div className="w-full max-w-7xl px-8 pb-24 md:pb-32 pt-10 border-t border-gure-gold border-opacity-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-start gap-12 lg:gap-8 text-gure-cream">
          
          <div className="flex flex-col">
            <h6 className="font-sans font-bold text-sm tracking-widest uppercase mb-4 text-gure-caramel">Visit Us</h6>
            <h5 className="font-sans text-xl font-medium mb-1">Gure Bakes Outlet</h5>
            <p className="font-sans text-sm opacity-80 max-w-[200px] leading-relaxed">
              Ruko Golden 8, Jl. Ki Hajar Dewantara No.6 Blok C, Tangerang, Banten 15810
            </p>
          </div>

          <div className="flex flex-col">
            <h6 className="font-sans font-bold text-sm tracking-widest uppercase mb-4 text-gure-caramel">Contact</h6>
            <h5 className="font-sans text-xl font-medium mb-2 lowercase">
              <a href="mailto:hello@gurebakes.id" className="hover:text-gure-gold transition-colors">hello@gurebakes.id</a>
            </h5>
            <h5 className="font-sans text-xl font-medium">
              <a href="tel:087770088779" className="hover:text-gure-gold transition-colors">0877-7008-8779</a>
            </h5>
          </div>

          <div className="flex flex-col">
            <h6 className="font-sans font-bold text-sm tracking-widest uppercase mb-4 text-gure-caramel">Social</h6>
            <h5 className="font-sans text-xl font-medium mb-2 capitalize">
              <a href="https://www.instagram.com/gurebakes" target="_blank" rel="noreferrer noopener" className="hover:text-gure-gold transition-colors">Instagram</a>
            </h5>
            <h5 className="font-sans text-xl font-medium capitalize">
              <a href="https://linktr.ee/gurebakes" target="_blank" rel="noreferrer noopener" className="hover:text-gure-gold transition-colors">Linktree</a>
            </h5>
          </div>

          <div className="flex flex-col">
            <h6 className="font-sans font-bold text-sm tracking-widest uppercase mb-6 flex flex-col gap-2">
              <a href="/privacy" className="hover:text-gure-gold transition-colors text-gure-cream opacity-80">PRIVACY POLICY</a>
              <a href="/terms" className="hover:text-gure-gold transition-colors text-gure-cream opacity-80">TERMS OF SERVICE</a>
            </h6>
          </div>

        </div>
      </div>
    </footer>
  );
}
