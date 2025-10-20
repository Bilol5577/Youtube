import React from 'react';
import { IoMdHome } from "react-icons/io";
import { SiYoutubeshorts } from "react-icons/si";
import { MdOutlineSubscriptions, MdHistory, MdOutlineWatchLater } from "react-icons/md";
import { CgPlayList } from "react-icons/cg";
import { PiVideoFill } from "react-icons/pi";
import { AiOutlineLike } from "react-icons/ai";
import { FaChevronRight, FaGamepad, FaGraduationCap } from "react-icons/fa";
import { CiMusicNote1 } from "react-icons/ci";
import { BsBroadcastPin } from "react-icons/bs";
import { LuNewspaper } from "react-icons/lu";
import { TfiCup } from "react-icons/tfi";
import { TbHanger2Filled } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const items1 = [
    { icon: <IoMdHome />, label: "Home", path: "/main" },
    { icon: <SiYoutubeshorts />, label: "Shorts", path: "/shorts" },
    { icon: <MdOutlineSubscriptions />, label: "Subscriptions", path: "/account" },
  ];

  const items2 = [
    { icon: <MdHistory />, label: "History", path: "/account#history" },
    { icon: <CgPlayList />, label: "Playlists", path: "/account#playlist" },
    { icon: <PiVideoFill />, label: "Your videos", path: "/account#created" },
    { icon: <MdOutlineWatchLater />, label: "Watch later", path: "/account#saved" },
    { icon: <AiOutlineLike />, label: "Liked", path: "/account#liked" },
  ];
  

  const items3 = [
    { icon: <CiMusicNote1 />, label: "Music", path: "/music" },
    { icon: <BsBroadcastPin />, label: "Broadcasts", path: "/broadcasts" },
    { icon: <FaGamepad />, label: "Video games", path: "/games" },
    { icon: <LuNewspaper />, label: "News", path: "/news" },
    { icon: <TfiCup />, label: "Sport", path: "/sport" },
    { icon: <FaGraduationCap />, label: "Courses", path: "/courses" },
    { icon: <TbHanger2Filled />, label: "Fashion", path: "/fashion" },
  ];

  return (
    <div className="sticky top-[60px]  w-[270px] h-screen overflow-y-auto pl-4 pr-2">

      <div className="mb-4">
        {items1.map((item, i) => (
          <Link 
            key={i} 
            to={item.path}
            className="flex items-center gap-3 text-white text-lg px-4 py-2 rounded-lg hover:bg-[#ffffff22] cursor-pointer"
          >
            {item.icon} {item.label}
          </Link>
        ))}
      </div>

      <hr className="border border-[#8080808d] my-3" />


      <div className="mb-4">
        <p className="flex items-center gap-2 text-white text-lg px-4 py-2">
          You <FaChevronRight className="text-sm" />
        </p>
        {items2.map((item, i) => (
          <Link 
            key={i} 
            to={item.path}
            className="flex items-center gap-3 text-white text-lg px-4 py-2 rounded-lg hover:bg-[#ffffff22] cursor-pointer"
          >
            {item.icon} {item.label}
          </Link>
        ))}
      </div>

      <hr className="border border-[#8080808d] my-3" />


      <div>
        <h1 className="text-white text-xl mb-2">Navigator</h1>
        {items3.map((item, i) => (
          <Link 
            key={i} 
            to={item.path}
            className="flex items-center gap-3 text-white text-lg px-4 py-2 rounded-lg hover:bg-[#ffffff22] cursor-pointer"
          >
            {item.icon} {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
