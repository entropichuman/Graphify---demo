import React, { useState } from "react";

const TwitterLogin = () => {
  const [user, setUser] = useState(null);
  
  const handleTwitterLogin = async () => {
    const accessToken = "YOUR_ACCESS_TOKEN";
    const accessTokenSecret = "YOUR_ACCESS_TOKEN_SECRET";
    
    try {
      const response = await fetch("https://api.twitter.com/2/users/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error("Twitter login failed");
      }
      
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error("Error logging in with Twitter:", error);
    }
  };
  
  return (
    <div className="flex items-center justify-center h-screen bg-blue-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Sign in to Twitter</h1>
        {user ? (
          <div>
            <p>Welcome, {user.name}!</p>
            <img src={user.profile_image_url} alt="Profile" className="rounded-full w-16 h-16 mx-auto" />
          </div>
        ) : (
          <button
            onClick={handleTwitterLogin}
            className="w-full bg-blue-500 text-white py-2 rounded-lg"
          >
            Sign in with Twitter
          </button>
        )}
      </div>
    </div>
  );
};

export default TwitterLogin;
