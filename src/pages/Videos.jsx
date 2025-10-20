import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaBell,
  FaShare,
  FaRegBookmark,
  FaBookmark,
  FaMusic,
} from "react-icons/fa";
import {
  AiOutlineLike,
  AiFillLike,
  AiOutlineDislike,
  AiFillDislike,
} from "react-icons/ai";
import data from "../data.json";

const Videos = ({ videos = [] }) => {
  const { id } = useParams();
  const [comments, setComments] = useState(data.comments || []);
  const [newComment, setNewComment] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);

  // 🔹 JSON va LocalStorage videolarini birlashtirish
  const createdVideos = JSON.parse(localStorage.getItem("createdVideos")) || [];
  const allVideos = [...videos, ...createdVideos];

  const video = allVideos.find((v) => v.id.toString() === id);

  if (!video)
    return (
      <div className="text-white text-center p-10 text-2xl">
        Video topilmadi 😢
      </div>
    );

  // 🔹 YouTube embed link generatsiyasi
  const getVideoEmbedUrl = (url) => {
    if (!url) return "";
    let videoId = "";
    if (url.includes("watch?v=")) {
      videoId = url.split("v=")[1].split("&")[0];
    } else if (url.includes("/shorts/")) {
      videoId = url.split("/shorts/")[1].split("?")[0];
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
    }
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=1`;
  };

  // 🔹 Avatar uchun rang gradienti
  const getRandomGradientFromName = (name) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue1 = Math.abs(hash % 360);
    const hue2 = (hue1 + 80) % 360;
    const angle = hash % 360;
    return `linear-gradient(${angle}deg, hsl(${hue1}, 80%, 55%), hsl(${hue2}, 80%, 60%))`;
  };

  // 🔹 LIKE funksiyasi
  const handleLike = () => {
    const likedVideos = JSON.parse(localStorage.getItem("likedVideos")) || [];
    const exists = likedVideos.find((v) => v.id === video.id);

    if (exists) {
      const updated = likedVideos.filter((v) => v.id !== video.id);
      localStorage.setItem("likedVideos", JSON.stringify(updated));
      setLiked(false);
      alert("Video like ro‘yxatidan olib tashlandi ❌");
    } else {
      const updated = [
        {
          id: video.id,
          title: video.title,
          thumbnail: video.thumbnail,
          channel: video.channel,
          date: video.date,
        },
        ...likedVideos,
      ];
      localStorage.setItem("likedVideos", JSON.stringify(updated));
      setLiked(true);
      setDisliked(false);
      alert("Video like ro‘yxatiga qo‘shildi 👍");
    }
  };

  // 🔹 DISLIKE funksiyasi
  const handleDislike = () => {
    setDisliked(!disliked);
    if (!disliked) setLiked(false);
  };

  // 🔹 SUBSCRIBE funksiyasi
  const handleSubscribe = () => {
    const subs = JSON.parse(localStorage.getItem("subscribedChannels")) || [];
    const exists = subs.find((ch) => ch.channel === video.channel);

    if (exists) {
      const updated = subs.filter((ch) => ch.channel !== video.channel);
      localStorage.setItem("subscribedChannels", JSON.stringify(updated));
      setSubscribed(false);
      alert("Kanal obunalardan olib tashlandi ❌");
    } else {
      const updated = [
        {
          channel: video.channel,
          avatar: video.thumbnail,
          subscribers: video.subscribers,
        },
        ...subs,
      ];
      localStorage.setItem("subscribedChannels", JSON.stringify(updated));
      setSubscribed(true);
      alert("Kanalga obuna bo‘ldingiz 🔔");
    }
  };

  // 🔹 SAVE funksiyasi
  const handleSaveVideo = () => {
    const savedVideos = JSON.parse(localStorage.getItem("savedVideos")) || [];
    const exists = savedVideos.find((v) => v.id === video.id);

    if (exists) {
      const updated = savedVideos.filter((v) => v.id !== video.id);
      localStorage.setItem("savedVideos", JSON.stringify(updated));
      setSaved(false);
      alert("Video saqlanganlardan olib tashlandi ❌");
    } else {
      const updated = [
        {
          id: video.id,
          title: video.title,
          thumbnail: video.thumbnail,
          channel: video.channel,
          date: video.date,
        },
        ...savedVideos,
      ];
      localStorage.setItem("savedVideos", JSON.stringify(updated));
      setSaved(true);
      alert("Video saqlanganlar ro‘yxatiga qo‘shildi 💾");
    }
  };

  // 🔹 PLAYLISTGA qo‘shish
  const handleAddToPlaylist = () => {
    const playlist = JSON.parse(localStorage.getItem("playlist")) || [];
    const exists = playlist.find((v) => v.id === video.id);

    if (exists) {
      alert("Bu video allaqachon playlistda 🎵");
      return;
    }

    const updated = [
      {
        id: video.id,
        title: video.title,
        thumbnail: video.thumbnail,
        channel: video.channel,
        date: video.date,
      },
      ...playlist,
    ];
    localStorage.setItem("playlist", JSON.stringify(updated));
    alert("Video playlistga qo‘shildi ✅");
  };

  // 🔹 KOMMENT qo‘shish
  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const newC = {
      id: comments.length + 1,
      username: "User",
      avatar: "https://i.pravatar.cc/150?img=64",
      comment: newComment,
      likes: 0,
      time: "hozirgina",
    };
    setComments([newC, ...comments]);
    setNewComment("");
  };

  // 🔹 LocalStorage’dagi statuslarni tekshirish
  useEffect(() => {
    const savedVideos = JSON.parse(localStorage.getItem("savedVideos")) || [];
    const likedVideos = JSON.parse(localStorage.getItem("likedVideos")) || [];
    const subs = JSON.parse(localStorage.getItem("subscribedChannels")) || [];

    if (savedVideos.find((v) => v.id === video.id)) setSaved(true);
    if (likedVideos.find((v) => v.id === video.id)) setLiked(true);
    if (subs.find((ch) => ch.channel === video.channel)) setSubscribed(true);
  }, [video.id, video.channel]);

  // 🔹 HISTORYga qo‘shish
  useEffect(() => {
    if (video) {
      const history = JSON.parse(localStorage.getItem("history")) || [];
      const exists = history.find((v) => v.id === video.id);
      if (!exists) {
        const newHistory = [
          {
            id: video.id,
            title: video.title,
            thumbnail: video.thumbnail,
            channel: video.channel,
            date: video.date,
          },
          ...history,
        ];
        localStorage.setItem("history", JSON.stringify(newHistory));
      }
    }
  }, [video]);

  return (
    <div className="w-full flex bg-[#0F0F0F] text-white p-6">
      {/* 🎬 Asosiy video */}
      <div className="flex-1 flex flex-col">
        <iframe
          src={getVideoEmbedUrl(video.url)}
          title={video.title}
          className="w-[85%] rounded-lg overflow-hidden h-[800px] shadow-[0_0_140px_70px_rgba(255,180,180,0.35)]"
          allow="autoplay; encrypted-media"
        />
        <div className="pt-4">
          <h1 className="text-3xl font-bold mb-2">{video.title}</h1>

          <div className="flex items-center gap-[10px]">
            <div
              className="w-[60px] h-[60px] text-[25px] flex items-center justify-center rounded-full cursor-pointer"
              style={{ background: getRandomGradientFromName(video.channel) }}
            >
              {video.channel[0].toUpperCase()}
            </div>

            <div>
              <p className="text-xl">{video.channel}</p>
              <p className="text-sm text-gray-400">{video.subscribers}</p>
            </div>

            {/* 🔔 SUBSCRIBE */}
            <button
              onClick={handleSubscribe}
              className={`cursor-pointer p-2 px-[25px] rounded-full text-[20px] ml-[10px] transition-all duration-300 ${
                subscribed
                  ? "bg-[#ffffff1a] text-white hover:bg-[#ffffff3a]"
                  : "bg-white text-black hover:bg-[#ffffffc6]"
              }`}
            >
              {subscribed ? (
                <div className="flex gap-[8px] items-center">
                  <FaBell className="text-[18px]" /> Subscribed
                </div>
              ) : (
                "Subscribe"
              )}
            </button>

            {/* ❤️ Tugmalar */}
            <div className="flex items-center gap-[15px] ml-[530px]">
              <button
                onClick={handleLike}
                className={`flex items-center gap-[6px] px-[14px] py-[8px] rounded-full text-[18px] ${
                  liked
                    ? "bg-[#ffffff1a] text-white"
                    : "bg-[#ffffff1a] hover:bg-[#ffffff33]"
                }`}
              >
                {liked ? <AiFillLike /> : <AiOutlineLike />} Like
              </button>

              <button
                onClick={handleDislike}
                className={`flex items-center gap-[6px] px-[14px] py-[8px] rounded-full text-[18px] ${
                  disliked
                    ? "bg-[#ffffff1a] text-white"
                    : "bg-[#ffffff1a] hover:bg-[#ffffff33]"
                }`}
              >
                {disliked ? <AiFillDislike /> : <AiOutlineDislike />} Dislike
              </button>

              <button
                onClick={() =>
                  navigator.share?.({ title: video.title, url: video.url })
                }
                className="flex items-center gap-[6px] px-[14px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
              >
                <FaShare /> Share
              </button>

              <button
                onClick={handleAddToPlaylist}
                className="flex items-center gap-[6px] px-[14px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
              >
                <FaMusic /> Playlist
              </button>

              <button
                onClick={handleSaveVideo}
                className="flex items-center gap-[6px] px-[14px] py-[8px] rounded-full text-[18px] bg-[#ffffff1a] hover:bg-[#ffffff33]"
              >
                {saved ? <FaBookmark /> : <FaRegBookmark />}{" "}
                {saved ? "Saved" : "Save"}
              </button>
            </div>
          </div>

          {/* 💬 Kommentlar */}
          <div className="mt-8 w-[86%]">
            <h2 className="text-2xl font-bold mb-4">
              Comments ({comments.length})
            </h2>

            <div className="flex items-start gap-3 mb-6">
              <div className="w-[45px] h-[45px] rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 flex items-center justify-center text-lg font-bold">
                U
              </div>
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-500 text-white focus:outline-none pb-2 placeholder-gray-400"
                />
                <button
                  onClick={handleAddComment}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all"
                >
                  Send
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="flex gap-4 items-start bg-[#ffffff0a] p-4 rounded-2xl hover:bg-[#ffffff15] transition-all"
                >
                  <img
                    src={c.avatar}
                    alt={c.username}
                    className="w-[50px] h-[50px] rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[18px]">{c.username}</p>
                    <p className="text-gray-400 text-[14px] mb-1">{c.time}</p>
                    <p className="text-[17px] mb-2">{c.comment}</p>
                    <div className="flex items-center gap-2 text-gray-400 text-[15px]">
                      <AiOutlineLike /> {c.likes}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-[500px] flex flex-col gap-4 ml-[-200px]">
        {allVideos.slice(0, 50).map((v) => (
          <div
            key={v.id}
            className="flex gap-3 items-center cursor-pointer hover:bg-[#181818] p-2 rounded-lg"
          >
            <img
              src={v.thumbnail}
              alt={v.title}
              className="w-[240px] h-[130px] rounded object-cover"
            />
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-semibold line-clamp-2">
                {v.title}
              </h3>
              <p className="text-sm text-gray-400">{v.channel}</p>
              <p className="text-sm text-gray-400">
                {v.views || "1.2K"} views · {v.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
