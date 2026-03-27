import React, { useState } from "react";
import toast from "react-hot-toast";
// App.jsx 혹은 가장 바깥쪽 파일
import { Toaster } from "react-hot-toast";

const ProfileImage = () => {
  const [clickCount, setClickCount] = useState(0);

  const handleImageClick = (e) => {
    console.log(e, "클릭");
    const nextCount = clickCount + 1;
    console.log(nextCount);
    setClickCount(nextCount);

    if (nextCount === 10) {
      toast.success("🎁 토스뱅크 1000-2714-5327", {
        duration: 5000,
        position: "center",
      });
      setClickCount(0);
    }
  };

  return (
    <div>
      <Toaster />
      <img
        src="myphoto.jpg" // 본인 사진 경로
        alt="이규형"
        onClick={handleImageClick}
      />
    </div>
  );
};

export default ProfileImage;
