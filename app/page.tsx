import ProgressBar from './components/ProgressBar';
import ScrollDownIndicator from './components/ScrollDownIndicator';
import CircleMaskImage from './components/CircleMaskImage';
import RevealText from './components/RevealText';
import Features from './components/Features';
import SiamoQuiSection from './components/SiamoQuiSection';
import Locations from './components/Locations';
import StickyPanels from './components/StickyPanels';
import ImageSlider from './components/ImageSlider';
import Story from './components/Story';
import Footer from './components/Footer';
import FloatingBreads from './components/FloatingBreads';
import Image from 'next/image';

const galleryImages1 = [
  "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&q=80",
  "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&q=80",
  "https://images.unsplash.com/photo-1589367920969-ab8e050bfc19?w=800&q=80",
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
  "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=800&q=80",
  "https://images.unsplash.com/photo-1495147466023-ff5a44336585?w=800&q=80",
];

const galleryImages2 = [
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
  "https://images.unsplash.com/photo-1606019551408-db2af425121f?w=800&q=80",
  "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&q=80",
  "https://images.unsplash.com/photo-1599882650047-98fa2021c54b?w=800&q=80",
  "https://images.unsplash.com/photo-1519869325930-281384150729?w=800&q=80",
];

export default function Home() {
  return (
    <main className="w-full relative bg-gure-cream min-h-screen">
      <ProgressBar />
      
      {/* Hero Logo & Scroll indicator */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center pt-24 bg-gure-cream isolate">
        <FloatingBreads />
        <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] mix-blend-multiply z-10 pointer-events-auto hover:scale-105 transition-transform duration-500">
          <Image
            src="https://storage.googleapis.com/m2-resourcedir/project-159670/6fd7de1f-7bde-46da-a7a2-fde907931f6e.png"
            fill
            alt="Gure Bakes Logo"
            className="object-contain"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
        <ScrollDownIndicator />
      </section>

      {/* Circle Mask Image Animation */}
      <CircleMaskImage />

      {/* First Reveal Text */}
      <section className="w-full flex justify-center py-40 px-4">
        <div className="max-w-6xl w-full">
           <RevealText 
             text="An intimate, artisanal bakery crafting goodness and satisfaction in each bite. We believe in creating memorable experiences through careful baking and warm service." 
             bg="#C8A27C" fg="#2B1E17" 
           />
        </div>
      </section>

      <Features />

      <SiamoQuiSection />

      {/* Gallery 1 */}
      <section className="w-full py-20 bg-gure-cream">
         <div className="w-full max-w-4xl mx-auto px-8">
           <p className="font-sans text-xl leading-relaxed text-gure-brown">
             Every bake is a labor of love, bringing together quality ingredients and time-honored techniques. From our signature salt bread to our rich pastries, experience the warmth of Gure Bakes.
           </p>
         </div>
         <ImageSlider images={galleryImages1} />
      </section>

      <StickyPanels />

      <Story />

      <Locations />

      <section className="w-full py-20 bg-gure-cream">
         <div className="w-full max-w-4xl mx-auto px-8 mb-12">
           <p className="font-sans text-xl leading-relaxed text-gure-brown text-center">
             Baking is our art form, and every day we strive to create the perfect balance of flavors and textures. Have a look at our creations.
           </p>
         </div>
         <ImageSlider images={galleryImages2} />
      </section>
      
      {/* Signature Items Section or Feedback */}
      <section className="bg-gure-offwhite w-full py-40 px-8 flex flex-col items-center text-gure-darkbrown">
         <div className="w-[2px] h-[200px] bg-gure-gold mb-12"></div>
         <h6 className="font-sans font-bold text-sm tracking-[2px] uppercase mb-16 text-gure-brown">Loved By Many</h6>
         <h2 className="font-serif text-5xl md:text-[100px] mb-8 leading-none tracking-tighter text-center">4.9 ★ RATING</h2>
         <p className="font-serif text-2xl italic text-center max-w-2xl text-gure-brown mb-8">
           &quot;The bread was incredibly soft and fluffy, and the flavors were delicious. We really enjoyed it and will definitely be coming back!&quot;
         </p>
         <h5 className="font-sans text-lg font-medium text-center">
            - MELBIEFY, Local Guide
         </h5>
      </section>

      <Footer />
    </main>
  );
}
