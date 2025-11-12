import { AiFillHome, AiOutlineStar, AiOutlineMessage, AiOutlineUser } from "react-icons/ai";

const NavigationBar = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200">
      <div className="flex justify-around items-center h-full px-4">
        {/* Home Icon */}
        <div className="flex flex-col items-center">
          <AiFillHome className="w-6 h-6 text-red-400" />
        </div>

        {/* Star Icon */}
        <div className="flex flex-col items-center">
          <AiOutlineStar className="w-6 h-6 text-gray-400" />
        </div>

        {/* Chat Icon */}
        <div className="flex flex-col items-center">
          <AiOutlineMessage className="w-6 h-6 text-gray-400" />
        </div>

        {/* Profile Icon */}
        <div className="flex flex-col items-center">
          <AiOutlineUser className="w-6 h-6 text-gray-400" />
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
