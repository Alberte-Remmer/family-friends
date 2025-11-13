import Image from "next/image";
import TagList from "@/components/ui/tags/TagList";
import ShelterTag from "@/components/ui/tags/ShelterTag";
import AdoptButton from "@/components/ui/buttons/AdoptButton";
import BackButton from "@/components/ui/buttons/BackButton";
import {Suspense} from "react";
import FavoriteButton from "@/components/ui/buttons/FavoriteButton";

export default function detalje({params}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DetaljeContent params={params} />
    </Suspense>
  );
}

async function DetaljeContent({params}) {
  const { id } = await params;
  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await response.json();
  
  return (
    <main className="min-h-screen bg-white">
      <FavoriteButton id={product.id} />
    {/* Hero sektion med billede og tilbage-knap */}
    <div className="relative">
      <Image 
        src={product.thumbnail} 
        alt={product.title}
        width={400}
        height={400}
        className="w-full h-96 object-cover rounded-3xl"
      />
      
      <BackButton href="/" />
      
      <ShelterTag shelterName={product.category} image={product.thumbnail} className="absolute bottom-4 left-4" />
    </div>
    
    {/* Content sektion */}
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
      
      <TagList type={product.category} gender={`USD ${product.price}`} age={`vægt: ${product.weight} g`} breed={product.availabilityStatus} />

      {/* Beskrivelse */}
      <p className="text-gray-600 mb-8">
        {product.description}
      </p>
      
      <p className="text-gray-400 text-sm mb-8">
       SKU:  {product.sku}
      </p>
      
      <AdoptButton 
        name={product.title} 
        // onClick={() => console.log("Adopt clicked!")} 
      />
    </div>
     
      
      </main>
  );
}


