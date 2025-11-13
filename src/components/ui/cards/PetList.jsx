
import Link from "next/link";
import { Suspense } from "react";
import Image from "next/image";
import FavoriteButton from "../buttons/FavoriteButton";


const PetList = ({category}) => {
  return(
    <Suspense fallback={<div>Loading products...</div>}>
      <FetchProduct category={category}
      //toggleFavorite={toggleFavorite} favorites={favorites} 
      />  
    </Suspense>
  )
};

const FetchProduct = async ({category}) => {
  // "use server"
const url = category
    ? `https://dummyjson.com/products/category/${category}`
    : "https://dummyjson.com/products";

  const response = await fetch(url);
  const {products} = await response.json();
    return products.map((product) => (

      <div className="shadow-md rounded-2xl relative" key={product.id}>
        <Image loading="eager"
         alt={product.title} 
         src={product.thumbnail}
          width={300} 
          height={200} 
          className=" mb-2 w-[calc(100%+1rem)]max-w-none rounded-2xl" />
        
        {/* Favorite button positioned absolutely */}
        <div className="absolute top-2 right-2">
          <FavoriteButton id={product.id}
            // onClick={() => toggleFavorite(product.id)}
            // isFavorite={favorites[product.id] || false}
          />
        </div>
        
        {/* Kun tekst området er klikbart */}
        <Link href={`/detalje/${product.id}`} key={product.id}>
          <div className="p-2 grid grid-cols-2 gap-2 cursor-pointer transition-colors rounded-b-2xl">
            <h2 className="font-semibold">{product.title}</h2>
            <p className="text-sm text-gray-500 text-right">{product.price} USD</p>
            <p className="text-sm text-gray-500">{product.brand ? product.brand : "Ukendt brand"}</p> 
          </div>
        </Link>
      </div>
  ));
}

export default PetList;
