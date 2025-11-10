import Link from "next/link";
import { IoArrowBack } from 'react-icons/io5';

const BackButton = ({ href = "/", className = "" }) => {
  return (
    <Link href={href} className={`absolute top-4 left-4 cursor-pointer ${className}`}>
      <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-md cursor-pointer">
        <IoArrowBack size={20} className="text-black" />
      </button>
    </Link>
  );
};

export default BackButton;