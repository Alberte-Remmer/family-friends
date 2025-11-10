const AdoptButton = ({ name, onClick, className = "" }) => {
  return (
    <button 
      className={`w-full bg-red-400 text-white py-4 rounded-2xl font-semibold hover:bg-red-500 transition-colors cursor-pointer ${className}`}
      onClick={onClick}
    >
      Adoptér {name}
    </button>
  );
};

export default AdoptButton;