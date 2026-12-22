// ---------------------------------------------------------- Hooks & Img
import chef from "../assets/chef-RB.png";
import { useState } from "react";

// ---------------------------------------------------------- Main FC
export default function Header() {
  const [isTriggered, setIsTriggered] = useState<boolean>(false);

  // ----- Chef icon animate when its container gets hover
  const handleIconShake = () => {
    setIsTriggered((prevVal) => (prevVal = true));
  };

  // ----- Clean chef icon animation when pointer leaves its container
  const cleanAnimation = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsTriggered((prevVal) => (prevVal = false));
  };

  return (
    <>
      <header
        className={`header select-none bg-[#fff0e2] rounded-tl-md rounded-tr-md shadow-[0_3px_10px_rgba(0,0,0,0.15)]`}
        onMouseOver={handleIconShake}
        onMouseLeave={cleanAnimation}
      >
        <section className="flex p-2 items-center justify-center gap-x-4">
          <div>
            <h1 className="text-2xl font-bold bg-linear-to-r to-orange-400 via-purple-500 from-orange-400 text-transparent bg-clip-text bg-size-[200%_200%] animate-[bgPosition_10s_linear_infinite]">
              Chef Bot
            </h1>
          </div>
          <div className="w-8 -order-1">
            <img
              className={`${isTriggered ? `animate-[wingy_1s_ease-in-out_1]` : ``} w-full`}
              src={chef}
              alt="chef Icon."
            />
          </div>
        </section>
      </header>
    </>
  );
}
