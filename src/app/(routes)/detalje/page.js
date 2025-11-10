"use client"

import Image from "next/image";
import TagList from "@/components/ui/tags/TagList";
import ShelterTag from "@/components/ui/tags/ShelterTag";
import AdoptButton from "@/components/ui/buttons/AdoptButton";
import BackButton from "@/components/ui/buttons/BackButton";

const detalje = () => {
  return (

      <main className="min-h-screen bg-white">
      {/* Hero sektion med billede og tilbage-knap */}
      <div className="relative">
        <Image 
          src="https://placecats.com/neo/400/400" 
          alt="Samojed Willie"
          width={400}
          height={400}
          className="w-full h-96 object-cover rounded-3xl"
        />
        
        <BackButton href="/" />
        
        <ShelterTag shelterName="Baton Rouge" image="https://placecats.com/neo/30/30" className="absolute bottom-4 left-4" />
      </div>
      
      {/* Content sektion */}
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Samojed Willie</h1>
        
        <TagList type="Dog" gender="Male" age="Young" breed="Great Dane" />

        {/* Beskrivelse */}
        <p className="text-gray-600 mb-8">
          Den venligste Samojed, vi nogensinde har mødt. Elsker at lege med bold og er venlig over for andre dyr. På trods af sin hvide pels elsker den regn og vandpytter.
        </p>
        
        <p className="text-gray-400 text-sm mb-8">
          Opdateret den 13. Juli.
        </p>
        
        <AdoptButton 
          name="Samojed Willie" 
          onClick={() => console.log("Adopt clicked!")} 
        />
      </div>
        
        
        </main>
  );
};

export default detalje;
