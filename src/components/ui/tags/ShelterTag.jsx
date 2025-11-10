import Image from "next/image";

const ShelterTag = ({ shelterName, image, className = "" }) => {
  return (
    <div className={`bg-white/75 backdrop-blur-sm rounded-full px-3 py-2 flex items-center gap-2 shadow-lg cursor-default ${className}`}>
      <Image 
        src={image} 
        alt="Shelter icon"
        width={24}
        height={24}
        className="rounded-full"
      />
      <span className="text-gray-800 text-sm font-medium">{shelterName}</span>
    </div>
  );
};

export default ShelterTag;