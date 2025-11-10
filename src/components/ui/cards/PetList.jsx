import Link from "next/link";
import Image from "next/image";
import FavoriteButton from "../buttons/FavoriteButton";

const PetList = ({name, breed, age, handleClick, isFavorite}) => {
  return (
    <>
      <div className="shadow-md rounded-2xl relative">
        <Image loading="eager"
         alt="Cat" 
         src="https://placecats.com/neo/300/200"
          width={300} 
          height={200} 
          className=" mb-2 w-[calc(100%+1rem)]max-w-none rounded-2xl" />
        
        {/* Favorite button positioned absolutely */}
        <div className="absolute top-2 right-2">
          <FavoriteButton 
            onClick={handleClick}
            isFavorite={isFavorite}
          />
        </div>
        
        {/* Kun tekst området er klikbart */}
        <Link href="/detalje">
          <div className="p-2 grid grid-cols-2 gap-2 cursor-pointer transition-colors rounded-b-2xl">
            <h2 className="font-semibold">{name}</h2>
            <p className="text-sm text-gray-500 text-right">{age}</p>
            <p className="text-sm text-gray-500">{breed}</p>
          </div>
        </Link>
      </div>
    </>
  );
};

export default PetList;
