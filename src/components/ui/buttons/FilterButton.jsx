import Image from "next/image";
import { Suspense } from "react";
import CategoryElement from "../../CategoryElement.jsx";

const FilterButton = ({ text, isActive, onClick, icon }) => {
  return (
    <button
     //onClick={onClick} 
     className={` flex items-center gap-3 px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer ${isActive ? "bg-red-400 text-white border-rose-300" : "bg-transparent text-gray-800/40 border-gray-800/40"}`}>
      {icon && ( //Hvis der er et ikon, så hvis det (truthy - icon har en værdi)
        <Image src={icon}
         alt={text}
          width={32} 
          height={32}  />)}
      {text}
    </button>
  );
};

const FetchCategories = async () => {
  "use server";
  const response = await fetch("https://dummyjson.com/products/category-list");
  const categories = await response.json();
  return categories.map((category, index) => <CategoryElement category={category} key={index} />);
};

export default FilterButton;



