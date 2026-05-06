'use client';
import Image from 'next/image';

function BakerySection() {
  return (
    <div className="relative w-full min-h-screen py-32 flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#F5EFE6" }}>
      <div className="w-full max-w-7xl flex flex-col justify-between items-center text-[#2B1E17] relative z-10 px-4 md:px-8">
        <h2 className="font-serif text-[60px] sm:text-[100px] md:text-[150px] lg:text-[200px] mb-4 md:mb-8 uppercase leading-none tracking-tighter mix-blend-multiply">Bakery</h2>
        
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 lg:gap-12 mt-8 md:mt-12 w-full px-[2%] md:px-[5%]">
           <p className="font-sans text-lg md:text-xl max-w-lg leading-relaxed text-[#3E2C23] font-medium text-center lg:text-left">
             At the beating heart of our business is the laboratory, a place where passion for the art of dough meets modern technologies. Our master bakers give life to varieties of bread, each with its own story to tell. With traditional doughs and slow leavening, we shape breads that bring authentic flavors of the past into the present.
           </p>
           <div 
             className="w-[150px] h-[56px] md:w-[170px] md:h-[64px] border border-[#D6B98C] rounded-full flex items-center justify-center cursor-pointer overflow-hidden relative shrink-0 hover:bg-[#D6B98C] transition-colors mt-6 lg:mt-0"
           >
               <span className="text-[#3E2C23] font-sans text-xs uppercase tracking-widest absolute">Discover More</span>
           </div>
        </div>
      </div>
    </div>
  );
}

function SaltBreadSection() {
  return (
    <div className="relative w-full min-h-screen py-32 flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#3E2C23" }}>
      <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center text-[#FAF7F2] gap-12 lg:gap-16 px-6 md:px-8 relative z-10">
        
        <div className="w-full md:w-1/2 flex flex-col items-center">
           <div className="h-[2px] bg-[#D6B98C] w-full mb-8 md:mb-12 opacity-50"></div>
           <div className="relative w-[90%] md:w-full aspect-square">
             <Image 
               src="https://images.unsplash.com/photo-1598373182133-52452f7691ef?q=80&w=800&auto=format&fit=crop" 
               fill 
               alt="Salt Bread by Gure Bakes" 
               className="z-10 object-cover drop-shadow-2xl rounded-2xl" 
               referrerPolicy="no-referrer"
             />
           </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-start mt-8 md:mt-0 text-center md:text-left items-center md:items-start">
           <h6 className="font-sans font-bold tracking-[3px] uppercase mb-4 text-[10px] md:text-xs opacity-80 text-[#D6B98C]">Signature</h6>
           <h2 className="font-serif text-[50px] sm:text-[70px] md:text-[100px] font-normal leading-none mb-6 md:mb-8 tracking-tighter">SALT BREAD</h2>
           <p className="font-sans text-base md:text-lg mb-8 max-w-[90%] md:max-w-lg leading-relaxed opacity-90 text-[#FAF7F2]">
             <b>Our Salt Bread is a masterpiece, loved by all.</b><br/><br/>
             Incredibly soft and fluffy, with a delicate crust that cracks just right. Baked fresh every morning, the subtle hint of premium sea salt elevates the rich, buttery interior to new heights.
           </p>
           <h5 className="font-serif text-xl md:text-2xl leading-relaxed italic max-w-[90%] md:max-w-lg opacity-80 text-[#C8A27C]">
             &quot;The perfect balance of comforting warmth and delicate seasoning. It's an unforgettable bite.&quot;
           </h5>
        </div>
      </div>
    </div>
  );
}

function PastrySection() {
  return (
    <div className="relative w-full min-h-screen py-32 flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#FAF7F2" }}>
      <div className="w-full max-w-7xl flex flex-col justify-between items-center text-[#2B1E17] relative z-10 px-4 md:px-8">
        
        <h2 className="font-serif text-[50px] sm:text-[100px] md:text-[150px] lg:text-[200px] mb-8 md:mb-12 uppercase leading-none tracking-tighter text-[#2B1E17] mix-blend-multiply mt-8 md:mt-16 text-center">Pastry</h2>
        
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 lg:gap-12 mt-4 md:mt-12 w-full px-[2%] md:px-[5%]">
           <p className="font-sans text-lg md:text-xl max-w-lg leading-relaxed text-[#3E2C23] opacity-90 font-medium text-center lg:text-left">
             In the enchanted world of our pastry shop, we transform selected ingredients into sweet works of art. From the fragrant aroma of freshly baked croissants to elaborate cakes for every occasion, there is a story of passion and creativity in every bite.
           </p>
           <div 
             className="w-[150px] h-[80px] md:w-[170px] md:h-[108px] bg-[#3E2C23] rounded-full flex items-center justify-center cursor-pointer shrink-0 hover:bg-[#2B1E17] transition-colors mt-6 lg:mt-0"
           >
               <span className="text-[#FAF7F2] font-sans text-sm font-bold uppercase tracking-widest">Taste</span>
           </div>
        </div>
      </div>
    </div>
  );
}

export default function StickyPanels() {
  return (
    <div className="w-full flex flex-col relative z-20">
      <BakerySection />
      <SaltBreadSection />
      <PastrySection />
    </div>
  );
}
