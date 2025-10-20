import React, { useEffect, useState } from "react";
import {
//   FaHeart,
//   FaRegHeart,
  FaCommentDots,
  FaShare,
  FaPlay,
} from "react-icons/fa";
import data from "../data.json";

import { AiOutlineLike, AiFillLike, AiOutlineDislike, AiFillDislike } from "react-icons/ai";

const Shorts = () => {
  const [shorts, setShorts] = useState([]);

  useEffect(() => {
    setShorts(data.shorts || []);
  }, []);

  const [subscribed, setSubscribed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
    if (!liked && like) setDisliked(false);
  };

  const toggleDislike = () => {
    setDisliked(!disliked);
    if (!disliked && dislike) setLiked(false);
  };

  const toggleSave = () => setSaved(!saved);




  return (
    <div
      className="w-full h-screen overflow-y-scroll snap-y snap-mandatory bg-black text-white"
      style={{
        scrollSnapType: "y mandatory",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {shorts.map((short) => (
        <div
          key={short.id}
          className="mx-auto relative w-[620px] h-[950px] flex items-center justify-between snap-center overflow-hidden bg-black"
        >
          {/* YouTube Shorts video (autoplay + loop + mute) */}
          <iframe
            className="w-[520px] h-full object-cover"
            src={`${short.url.replace("shorts/", "embed/")}?autoplay=1&mute=1&loop=1&playlist=${short.url
              .split("/")
              .pop()}&playsinline=1`}
            title={short.title}
            // frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>

          {/* Video title */}
          <div className="flex absolute bottom-0 items-center left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <div>
                <p className="text-xl">@{short.channel}</p>
                <p className="text-[15px] font-semibold">{short.title}</p>
            </div>

            <button
              onClick={() => setSubscribed(!subscribed)}
              className={`cursor-pointer p-1.5 px-[25px] rounded-full text-[15px] ml-[10px] transition-all duration-300 ${
                subscribed
                  ? "bg-[#ffffff1a] text-white hover:bg-[#ffffff3a]"
                  : "bg-white text-black hover:bg-[#ffffffc6]"
              }`}
            >
              {subscribed ? (
                <div className="flex gap-[8px] items-center">
                  <FaBell
                    className={`text-[18px] ${
                      subscribed ? "animate-bell" : ""
                    }`}
                  />{" "}
                  Subscribed
                </div>
              ) : (
                "Subscribe"
              )}
            </button>
          </div>

          {/* Right-side buttons */}
          <div className="absolute right-3 bottom-32 flex flex-col items-center gap-6">
              <button
                onClick={toggleLike}
                className={`w-[60px] h-[60px] flex items-center gap-[6px] px-[14px] py-[8px] rounded-full text-[18px] font-medium transition-all ${
                    liked
                    ? "bg-[#2a2929] text-white"
                    : "bg-[#2a2929] hover:bg-[#2a2929] text-white"
                }`}
                >
                {liked ? (
                    <>
                    <AiFillLike className="text-3xl hover:scale-110" />
                    </>
                ) : (
                    <>
                    <AiOutlineLike className="text-3xl hover:scale-110" />
                    </>
                )}
              </button>
              <button
                onClick={toggleDislike}
                className={`w-[60px] h-[60px] flex items-center gap-[6px] px-[14px] py-[8px] rounded-full text-3xl font-medium transition-all ${
                  disliked
                    ? "bg-[#2a2929] text-white hover:scale-110"
                    : "bg-[#2a2929] hover:bg-[#2a2929] text-white hover:scale-110"
                }`}
              >
                {disliked ? <AiFillDislike /> : <AiOutlineDislike />} 
              </button>
            <div className="w-[60px] h-[60px] bg-[#2a2929] rounded-full flex items-center justify-center">
                <FaCommentDots className="text-white text-3xl hover:scale-110 transition-transform" />
            </div>
            <div className="w-[60px] h-[60px] bg-[#2a2929] rounded-full flex items-center justify-center">
                <FaShare className="text-white text-3xl hover:scale-110 transition-transform" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Shorts;
