import { FiBell, FiUser, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">

      {/* Left – Title */}
      <h2 className="text-2xl font-bold text-gray-800 tracking-wide">
        Admin Panel 
      </h2>
       

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Notification Icon */}
        {/* <button className="relative group">
          <FiBell className="h-6 w-6 text-gray-600 group-hover:text-teal-600 transition" />
          <span className="absolute -top-1 -right-1 bg-teal-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            2
          </span>
        </button> */}

        {/* User Info */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-100 transition cursor-pointer">
          <FiUser className="h-7 w-7 text-gray-700" />
          <div>
            <p className="text-sm font-semibold text-gray-800">Admin</p>
            <p className="text-xs text-gray-500">Online</p>
          </div>
        </div>

        {/* Logout Button */}
        <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md transition"
        onClick={()=>{
          localStorage.removeItem("admin_auth");
          navigate('/login')
        }}
        >
          <FiLogOut className="h-5 w-5" />
          Logout
        </button>

      </div>
    </header>
  );
};

export default Header;
