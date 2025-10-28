import react, { useEffect, useState } from "react";

function RandomDiv() {
  const [avatars, setAvatars] = useState([]);
  // const newItem = "avatar3.jpg";
  // // const avatars = ["avatar1.jpg", "avatar2.jpg"];
  // useEffect(() => {
  //   setAvatars((items) => [...items, "avatar3.jpg"]);
  // }, []);

  useEffect(() => {
    async function loadAvatars() {
      try {
        const response = await fetch("/api/avatars");
        const data = await response.json();
        // setAvatars(data.message);
        setAvatars(data.files);
        // const data = await response.text();
        // setAvatars([data]);
      } catch (err) {
        console.error("Error loading avatars: ", err);
      }
    }

    loadAvatars();
  }, []);

  return (
    <div className="max-w-md mx-auto">
      <h2 className="bg-blue-500 text-white text-2xl rounded-lg font-bold underline">
        Files Uploaded:
      </h2>
      <ul className="space-y-2">
        {avatars.map((avatar, index) => (
          <li key={index} className="flex items-center p-2 bg-gray-100">
            {avatar}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RandomDiv;
