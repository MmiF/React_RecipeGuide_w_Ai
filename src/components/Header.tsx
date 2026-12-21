// import chef from "../assets/chef-RB.png";
import { useRef } from "react";

// console.log(section.firstElementChild);

// let imgElm = header;
// console.log(imgElm);

export default function Header() {
  // const imgRef = useRef(null);

  // function runAnimation() {
  //   if (imgRef.current) {
  //     // animate-[wiggle_1s_ease-in-out_infinite]
  //     imgRef.current.classList.add("animate-[wingy_1s_ease-in-out]");
  //   }
  // }
  // // "wingy 1s ease-in-out";
  // function stopAnimation() {
  //   if (imgRef.current) {
  //     setTimeout(() => {
  //       imgRef.current.classList.remove("animate-[wingy_1s_ease-in-out]");
  //     }, 1000);
  //   }

  return (
    <>
      <header
        className="header select-none bg-[#fff0e2] rounded-tl-md rounded-tr-md shadow-[0_3px_10px_rgba(0,0,0,0.15)]"
        // onMouseOver={runAnimation}
        // onMouseLeave={stopAnimation}
      >
        <section className="flex p-2 items-center justify-center gap-x-4">
          <div>
            <h1 className="text-2xl font-bold bg-linear-to-r to-orange-400 via-purple-500 from-orange-400 text-transparent bg-clip-text bg-size-[200%_200%] animate-[bgPosition_10s_linear_infinite]">
              Chef Claude
            </h1>
          </div>
          <div className="w-8 -order-1">
            {/* <img className="w-full" ref={imgRef} src={chef} alt="chef" /> */}
          </div>
        </section>
      </header>
    </>
  );
}
