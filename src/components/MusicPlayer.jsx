import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../data.json";
import {
  AiOutlineLike,
  AiFillLike,
  AiOutlineDislike,
  AiFillDislike,
} from "react-icons/ai";
import { FaShare, FaRegBookmark, FaBookmark, FaMusic } from "react-icons/fa";

const MusicPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [musicList, setMusicList] = useState([]);
  const [music, setMusic] = useState(null);
  const [step, setStep] = useState(1);

  // ⏳ Loader animatsiyasi
  useEffect(() => {
    if (step < 4) {
      const timer = setTimeout(() => setStep((prev) => prev + 1), 600);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // 🎵 Ma’lumotlarni olish va history saqlash
  useEffect(() => {
    const allMusic = data.music || [];
    const foundMusic = allMusic.find((m) => m.id.toString() === id);
    setMusicList(allMusic);
    setMusic(foundMusic);

    if (!foundMusic) return;

    // ❤️ Like
    const likedMusic = JSON.parse(localStorage.getItem("likedMusic")) || [];
    setLiked(likedMusic.some((v) => v.id === foundMusic.id));

    // 💾 Save
    const savedMusic = JSON.parse(localStorage.getItem("savedMusic")) || [];
    setSaved(savedMusic.some((v) => v.id === foundMusic.id));

    // 🔔 Subscribe
    const subs = JSON.parse(localStorage.getItem("subscribedChannels")) || [];
    setSubscribed(subs.some((v) => v.channel === foundMusic.channel));

    // 📜 History — avtomatik saqlash
    const history = JSON.parse(localStorage.getItem("musicHistory")) || [];
    const exists = history.find((v) => v.id === foundMusic.id);
    if (!exists) {
      const updated = [
        {
          id: foundMusic.id,
          title: foundMusic.title,
          thumbnail: foundMusic.thumbnail,
          channel: foundMusic.channel,
          url: foundMusic.url,
        },
        ...history,
      ];
      localStorage.setItem("musicHistory", JSON.stringify(updated));
    }
  }, [id]);

  if (!music)
    return (
      <div className="text-white text-center p-10 text-2xl">
        Musiqa topilmadi 😢
      </div>
    );

  // ❤️ Like
  const handleLike = () => {
    const likedMusic = JSON.parse(localStorage.getItem("likedMusic")) || [];
    const exists = likedMusic.find((v) => v.id === music.id);

    if (exists) {
      const updated = likedMusic.filter((v) => v.id !== music.id);
      localStorage.setItem("likedMusic", JSON.stringify(updated));
      setLiked(false);
    } else {
      const updated = [
        {
          id: music.id,
          title: music.title,
          thumbnail: music.thumbnail,
          channel: music.channel,
          url: music.url,
        },
        ...likedMusic,
      ];
      localStorage.setItem("likedMusic", JSON.stringify(updated));
      setLiked(true);
      setDisliked(false);
    }
  };

  // 👎 Dislike
  const handleDislike = () => {
    setDisliked(!disliked);
    if (!disliked) setLiked(false);
  };

  // 💾 Save
  const handleSave = () => {
    const savedMusic = JSON.parse(localStorage.getItem("savedMusic")) || [];
    const exists = savedMusic.find((v) => v.id === music.id);

    if (exists) {
      const updated = savedMusic.filter((v) => v.id !== music.id);
      localStorage.setItem("savedMusic", JSON.stringify(updated));
      setSaved(false);
    } else {
      const updated = [
        {
          id: music.id,
          title: music.title,
          thumbnail: music.thumbnail,
          channel: music.channel,
          url: music.url,
        },
        ...savedMusic,
      ];
      localStorage.setItem("savedMusic", JSON.stringify(updated));
      setSaved(true);
    }
  };

  // 🔔 Subscribe — endi “Unknown” chiqmaydi
  const handleSubscribe = () => {
    const subs = JSON.parse(localStorage.getItem("subscribedChannels")) || [];

    if (subscribed) {
      const updated = subs.filter((ch) => ch.channel !== music.channel);
      localStorage.setItem("subscribedChannels", JSON.stringify(updated));
      setSubscribed(false);
    } else {
      const updated = [
        ...subs,
        { channel: music.channel, thumbnail: music.thumbnail },
      ];
      localStorage.setItem("subscribedChannels", JSON.stringify(updated));
      setSubscribed(true);
    }
  };

  // 🎥 YouTube embed link tayyorlash
  const getMusicEmbed = (url) =>
    url.replace("watch?v=", "embed/") +
    "?autoplay=1&mute=1&loop=1&playlist=" +
    url.split("v=")[1];

  // 🔄 Loader
  const Loader = ({ color }) => (
    <div className="flex items-center justify-center py-10">
      <div
        className={`w-14 h-14 border-4 ${color} border-t-transparent rounded-full animate-spin`}
      ></div>
    </div>
  );

  return (
    <div className="flex-1 px-10 h-[calc(100vh-80px)] overflow-y-auto bg-[#0F0F0F] text-white">
      {step < 2 ? (
        <Loader color="border-blue-500" />
      ) : (
        <div className="flex gap-10 mt-10">
          {/* 🎧 Chap tomonda — Asosiy player */}
          <div className="flex-1">
            <iframe
              src={getMusicEmbed(music.url)}
              title={music.title}
              className="w-full h-[750px] rounded-lg shadow-[0_0_100px_50px_rgba(255,180,180,0.25)]"
              allow="autoplay; encrypted-media"
            />
            <h1 className="text-3xl font-bold mt-4">{music.title}</h1>
            <div className="flex items-center gap-[50px] mt-2">
              <p className="text-gray-400 text-lg">{music.channel}</p>
              <button
                onClick={handleSubscribe}
                className={`px-6 py-2 rounded-full text-lg font-semibold transition ${
                  subscribed
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {subscribed ? "Subscribed" : "Subscribe"}
              </button>
            </div>

            {/* 🎛 Tugmalar */}
            <div className="flex items-center gap-[15px] mt-6 flex-wrap">
              <button
                onClick={handleLike}
                className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
              >
                {liked ? <AiFillLike /> : <AiOutlineLike />} Like
              </button>

              <button
                onClick={handleDislike}
                className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
              >
                {disliked ? <AiFillDislike /> : <AiOutlineDislike />} Dislike
              </button>

              <button
                onClick={() =>
                  navigator.share?.({ title: music.title, url: music.url })
                }
                className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
              >
                <FaShare /> Share
              </button>

              <button
                onClick={handleSave}
                className="flex items-center gap-[6px] px-[16px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
              >
                {saved ? <FaBookmark /> : <FaRegBookmark />}{" "}
                {saved ? "Saved" : "Save"}
              </button>
            </div>
          </div>

          {/* 🎶 O‘ng tomonda — Boshqa musiqalar */}
          <div className="w-[420px] h-[calc(100vh-120px)] bg-[#181818] rounded-xl overflow-y-auto p-4">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FaMusic className="text-red-500" /> Boshqa musiqalar
            </h2>
            <div className="flex flex-col gap-4">
              {musicList
                .filter((item) => item.id !== music.id)
                .slice(0, 8)
                .map((m) => (
                  <div
                    key={m.id}
                    className="flex gap-3 cursor-pointer hover:bg-[#222] p-2 rounded-lg transition"
                    onClick={() => navigate(`/music/${m.id}`)}
                  >
                    <img
                      src={m.thumbnail}
                      alt={m.title}
                      className="w-[160px] h-[95px] object-cover rounded-lg"
                    />
                    <div className="flex flex-col justify-between">
                      <h3 className="text-white text-sm font-semibold line-clamp-2">
                        {m.title}
                      </h3>
                      <p className="text-gray-400 text-xs">{m.channel}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MusicPlayer;
