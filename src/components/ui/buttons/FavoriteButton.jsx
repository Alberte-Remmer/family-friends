import { AiOutlineStar, AiFillStar } from 'react-icons/ai';


const FavoriteButton = ({ onClick, isFavorite }) => {
  

  return ( 
    <button 
      className="w-10 h-10 bg-white/25 rounded-full shadow-md flex items-center justify-center  transition-all duration-200 cursor-pointer "
      onClick={onClick}
    >
      {isFavorite ? (
        <AiFillStar size={24} className="text-yellow-400" />
      ) : (
        <AiOutlineStar size={24} className="text-gray-400" />
      )}
    </button>
  );
}
 
export default FavoriteButton;