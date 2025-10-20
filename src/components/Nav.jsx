import logo from "/logo-y.png";
import { FaBars } from "react-icons/fa";
import { CiSearch, CiCirclePlus } from "react-icons/ci";
import { MdKeyboardVoice } from "react-icons/md";
import { Link } from "react-router-dom";

const Nav = ({ searchTerm, setSearchTerm }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      console.log("Qidiruv:", searchTerm);
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full h-[56px] pl-[30px] pr-[30px] flex items-center justify-between bg-[#0f0f0f]">
      {/* 🟡 Logo qismi */}
      <Link to="/main">
        <div className="flex gap-[10px] items-center">
          <FaBars className="text-white text-[25px] cursor-pointer" />
          <img
            src={logo}
            alt="Logo"
            className="w-[123px] h-[56px] cursor-pointer"
          />
        </div>
      </Link>

      {/* 🔍 Qidiruv paneli */}
      <div className="w-[670px] h-[40px] flex items-center rounded-[20px]">
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-[536px] h-[40px] text-[#757575] bg-[#ffffff0c] pl-[10px] focus:outline-none rounded-l-[20px]"
        />
        <button className="w-[64px] h-[40px] bg-[#ffffff1d] flex items-center justify-center rounded-r-[20px]">
          <CiSearch className="text-white text-[25px]" />
        </button>
        <button className="w-[40px] h-[40px] bg-[#ffffff1d] rounded-full ml-[25px] flex justify-center items-center cursor-pointer">
          <MdKeyboardVoice className="text-white text-[25px]" />
        </button>
      </div>

      {/* 🟢 O‘ng taraf: Create va Profil */}
      <div className="w-[250px] justify-between flex items-center">
        {/* ✅ Create tugmasi /create sahifasiga olib boradi */}
        <Link to="/create">
          <button className="text-white flex gap-[10px] text-[25px] items-center bg-[#ffffff1d] px-5 py-1 cursor-pointer rounded-full hover:bg-[#ffffff33] transition-all">
            <CiCirclePlus className="text-[25px] text-white" />
            Create
          </button>
        </Link>

        <Link to="/account">
          <button className="text-[25px] bg-[#065FD4] text-white flex items-center gap-[10px] cursor-pointer w-[40px] justify-center rounded-full">
            B
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Nav;
