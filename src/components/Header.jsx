import chef from "../assets/chef-RB.png";
import { useRef } from "react";

// console.log(section.firstElementChild);

// let imgElm = header;
// console.log(imgElm);

export default function Header() {
  const imgRef = useRef(null);

  function runAnimation() {
    if (imgRef.current) {
      // animate-[wiggle_1s_ease-in-out_infinite]
      imgRef.current.classList.add("animate-[wingy_1s_ease-in-out]");
    }
  }
  // "wingy 1s ease-in-out";
  function stopAnimation() {
    if (imgRef.current) {
      setTimeout(() => {
        imgRef.current.classList.remove("animate-[wingy_1s_ease-in-out]");
      }, 1000);
    }
  }

  return (
    <>
      <header
        className="header select-none bg-[#fffbf8] rounded-tl-md rounded-tr-md shadow-[0_3px_10px_rgba(0,0,0,0.15)]"
        onMouseOver={runAnimation}
        onMouseLeave={stopAnimation}
      >
        <section className="flex p-2 items-center justify-center gap-x-4">
          <div>
            <p className="text-2xl font-bold">Chef Claude</p>
          </div>
          <div className="w-8 -order-1">
            <img
              className="w-full"
              ref={imgRef}
              src={chef}
              alt="chef"
            />
          </div>
        </section>
      </header>
    </>
  );
}
