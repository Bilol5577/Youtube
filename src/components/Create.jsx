import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [title, setTitle] = useState("");
  const [channel, setChannel] = useState("");
  const [url, setUrl] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSave = () => {
    if (!title || !url || !channel || !thumbnail) {
      alert("Iltimos, barcha maydonlarni to‘ldiring 😅");
      return;
    }

    const newVideo = {
      id: Date.now(),
      title,
      channel,
      url,
      thumbnail,
      description,
      date: new Date().toLocaleDateString(),
    };

    const existing = JSON.parse(localStorage.getItem("createdVideos")) || [];
    localStorage.setItem("createdVideos", JSON.stringify([newVideo, ...existing]));

    alert("Video muvaffaqiyatli yaratildi ✅");

    // 🔁 Tozalash
    setTitle("");
    setChannel("");
    setUrl("");
    setThumbnail("");
    setDescription("");

    // 👤 Account sahifasiga o'tkazish
    navigate("/account#created");
  };

  return (
    <div className="w-full min-h-screen bg-[#0F0F0F] text-white p-10 pt-[100px]">
      <h1 className="text-4xl font-bold mb-8 text-center">🎬 Create New Video</h1>

      <div className="flex flex-col gap-6 w-[600px] mx-auto">
        <input
          type="text"
          placeholder="Video title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-[#1c1c1c] p-3 rounded-lg focus:outline-none"
        />
        <input
          type="text"
          placeholder="Channel name"
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          className="bg-[#1c1c1c] p-3 rounded-lg focus:outline-none"
        />
        <input
          type="text"
          placeholder="YouTube video URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="bg-[#1c1c1c] p-3 rounded-lg focus:outline-none"
        />
        <input
          type="text"
          placeholder="Thumbnail image URL"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
          className="bg-[#1c1c1c] p-3 rounded-lg focus:outline-none"
        />
        <textarea
          placeholder="Video description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-[#1c1c1c] p-3 rounded-lg h-[120px] focus:outline-none"
        ></textarea>

        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold transition-all"
        >
          Save Video
        </button>
      </div>
    </div>
  );
};

export default Create;
