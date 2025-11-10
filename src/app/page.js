"use client"
import { useState } from "react";
import {Suspense} from "react";
import PetList from "@/components/ui/cards/PetList";
import Link from "next/link";
import Notification from "@/components/ui/icons/Notification";
import FilterButton from "@/components/ui/buttons/FilterButton";
import FavoriteButton from "@/components/ui/buttons/FavoriteButton";

export default function Home() {

  // State til at holde styr på den aktive filterknap
  const [activeFilter, setActiveFilter] = useState("Alle");

  // State til favoritknap
  const [isFavorite, setIsFavorite] = useState({});
  const toggleFavorite = (productID) => {
  setIsFavorite({ ...isFavorite, // Bevar de gamle værdier (Husker om dyrene er favoritter eller ej)
    [productID]: !isFavorite[productID]}); //Læser udfra dyrenes navn og vender værdien
};
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <main>
        
        <section className="flex gap-3 mb-8">
          <FilterButton
            text="Alle"
            isActive={activeFilter === "Alle"}
            onClick={() => setActiveFilter("Alle")}
            icon="/assets/images/all.png"
          ></FilterButton>
          <FilterButton
            text="Katte"
            isActive={activeFilter === "Katte"}
            onClick={() => setActiveFilter("Katte")}
            icon="/assets/images/cats.png"
          ></FilterButton>
          <FilterButton
            text="Hunde"
            isActive={activeFilter === "Hunde"}
            onClick={() => setActiveFilter("Hunde")}
            icon="/assets/images/dogs.png"
          ></FilterButton>
        </section>

      
        <section className="grid grid-cols-2 gap-8 ">
          <PetList 
            toggleFavorite={toggleFavorite}
            favorites={isFavorite} 
          />
          {/* <PetList name="Pjercik" breed="Blandingsrace" age="2,5 år" handleClick={() => toggleFavorite("Pjercik")} 
  isFavorite={isFavorite["Pjercik"] || false} />
          <PetList name="Whitney" breed="Britisk langhåret kat" age="2 mdr." handleClick={() => toggleFavorite("Whitney")} 
  isFavorite={isFavorite["Whitney"] || false} />
          <PetList name="Baggy" breed="Jack Russell terrier" age="4 mdr." handleClick={() => toggleFavorite("Baggy")} 
  isFavorite={isFavorite["Baggy"] || false} /> */}
        </section>
  
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200"></nav>
    </Suspense>
  );
}
