"use client";
import useStore from "@/store/Favorite";
import { AiOutlineStar, AiFillStar } from "react-icons/ai";

const FavoriteButton = ({ id }) => {
  const { favorites, toggleFavorite } = useStore();
  
  const isFavorite = favorites.includes(id);
  
  if (isFavorite) {
    return (
      <button 
        onClick={() => toggleFavorite(id)}
        className="p-2 bg-white rounded-full shadow-md cursor-pointer"
      >
        <AiFillStar className="w-6 h-6 text-yellow fill-yellow" />
      </button>
    );
  } else {
    return (
      <button 
        onClick={() => toggleFavorite(id)}
        className="p-2 bg-white rounded-full shadow-md cursor-pointer"
      >
        <AiOutlineStar className="w-6 h-6 text-yellow fill-yellow" />
      </button>
    );
  }
};

export default FavoriteButton;