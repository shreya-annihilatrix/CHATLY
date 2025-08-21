import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, UserX } from "lucide-react";
import { axiosInstance } from "../lib/axios";

const Friends = () => {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const res = await axiosInstance.get("/users/friends");
        setFriends(res.data);
      } catch (err) {
        console.error("Error fetching friends", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFriends();
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-lg">Loading friends...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">👥 My Friends</h1>

      {friends.length === 0 ? (
        <p className="text-center text-gray-600">
          You don’t have any friends yet.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {friends.map((friend) => (
            <div
              key={friend._id}
              className="p-5 bg-white shadow-md rounded-2xl flex items-center justify-between hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={friend.profilePic || "/default-avatar.png"}
                  alt={friend.fullName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-lg font-semibold">{friend.fullName}</h2>
                  <p className="text-sm text-gray-500">
                    🏠 Native: {friend.nativeLanguage} | 📚 Learning:{" "}
                    {friend.learningLanguage}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  to={`/chat/${friend._id}`}
                  className="flex items-center gap-1 px-3 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
                >
                  <MessageCircle size={18} /> Chat
                </Link>
                <button
                  onClick={() => alert(`Remove ${friend.fullName}`)}
                  className="flex items-center gap-1 px-3 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                >
                  <UserX size={18} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Friends;
