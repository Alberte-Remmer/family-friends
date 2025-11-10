import { IoMdNotificationsOutline } from "react-icons/io";

const Header = () => {
  return (
    <header className="flex justify-between items-center py-4 bg-white safe-area-pt ">
      <h1 className="text-2xl font-bold text-gray-800 tracking-tighter">FamilyFriends</h1>
      <button className="p-2">
        <IoMdNotificationsOutline size={24} className="text-gray-700" />
      </button>
    </header>
  );
};

export default Header;
