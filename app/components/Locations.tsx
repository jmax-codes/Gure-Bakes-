import React from 'react';

const locations = [
  {
    title: "Gure Bakes Outlet",
    address: "Ruko Golden 8, Jl. Ki Hajar Dewantara No.6 Blok C, Pakulonan Barat",
    phone: "0877 7008 8779",
    link: "https://maps.google.com/?q=QJ6P+5F+West+Pakulonan,+Tangerang+Regency,+Banten",
    hours: [
      { day: "Everyday", time: "closes 19:00" },
    ],
    tags: "DINE-IN – TAKEAWAY – DELIVERY",
  }
];

export default function Locations() {
  return (
    <div className="w-full bg-gure-cream py-24 md:py-32 px-6 md:px-8 flex justify-center border-t border-gure-gold border-opacity-30">
      <div className="max-w-7xl w-full flex flex-col items-center text-center md:text-left">
        <h6 className="font-sans font-bold text-[10px] md:text-sm tracking-[2px] uppercase mb-12 md:mb-16 text-gure-brown text-center w-full">Visit Us</h6>
        <div className="grid grid-cols-1 gap-12 md:gap-16 text-gure-darkbrown w-full max-w-2xl mx-auto">
          {locations.map((loc, i) => (
            <LocationBlock key={i} data={loc} />
          ))}
        </div>
      </div>
    </div>
  );
}

function LocationBlock({ data }: { data: any }) {
  return (
    <div className="flex flex-col items-center md:items-start font-sans">
      <h4 className="font-serif text-4xl md:text-5xl mb-4 md:mb-6 text-gure-darkbrown tracking-tighter text-center md:text-left text-balance">{data.title}</h4>
      <h6 className="text-[12px] md:text-[14px] leading-relaxed font-semibold tracking-[1.5px] uppercase mb-8 text-gure-brown max-w-md text-center md:text-left text-balance">
        <a href={data.link} target="_blank" rel="noopener noreferrer" className="hover:text-gure-gold transition-colors block mb-2">{data.address}</a>
        <a href={`tel:${data.phone.replace(/\s+/g, '')}`} className="hover:text-gure-gold transition-colors">{data.phone}</a>
      </h6>
      
      <p className="mb-4 text-gure-brown tracking-widest text-[10px] md:text-sm uppercase text-center md:text-left">Hours</p>
      
      <div className="w-full mb-8 md:mb-10 border-b border-gure-brown border-opacity-20 pb-4 max-w-md">
        {data.hours.map((hour: any, i: number) => (
          <div key={i} className="flex justify-between items-center py-2 md:py-3 border-b border-gure-brown border-opacity-10 last:border-b-0">
            <span className="font-medium text-[12px] md:text-sm w-1/2 text-gure-darkbrown text-left">{hour.day}</span>
            <div className="h-[1px] bg-gure-brown w-full mx-2 md:mx-4 opacity-10"></div>
            <span className="text-[12px] md:text-sm whitespace-nowrap text-gure-brown text-right">{hour.time}</span>
          </div>
        ))}
      </div>

      <h6 className="text-[10px] md:text-[12px] leading-tight font-bold tracking-[2px] uppercase text-gure-gold text-center md:text-left text-balance">
        {data.tags}
      </h6>
    </div>
  );
}
