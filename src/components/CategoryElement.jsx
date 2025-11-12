"use client";
import { useRouter } from "next/navigation";



const CategoryElement = ({ category }) => {
  const router = useRouter();
  
  return (
    <button 
      onClick={() => router.push(`?category=${category}`)}
      className="flex items-center gap-2 px-4 py-2 text-sm rounded-full border transition-all duration-200 cursor-pointer bg-transparent text-gray-800/40 border-gray-800/40 hover:bg-red-400 hover:text-white hover:border-rose-300 whitespace-nowrap"
    >
      {category}
    </button>
  );
};

export default CategoryElement;