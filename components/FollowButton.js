"use client";

import { useEffect, useState } from "react";

// useEffect runs after the page is shown, when localStorage is available.
export default function FollowButton({ subjectId }) {
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("ssFollowed") || "[]");
    setFollowing(saved.includes(subjectId));
  }, [subjectId]);

  function toggleFollow() {
    const saved = JSON.parse(localStorage.getItem("ssFollowed") || "[]");
    const updated = following
      ? saved.filter((id) => id !== subjectId)
      : [...saved, subjectId];
    localStorage.setItem("ssFollowed", JSON.stringify(updated));
    setFollowing(!following);
  }

  return (
    <button
      type="button"
      onClick={toggleFollow}
      className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
        following ? "bg-slate-600 hover:bg-slate-700" : "bg-indigo-600 hover:bg-indigo-700"
      }`}
    >
      {following ? "Following ✓" : "Follow this subject"}
    </button>
  );
}
