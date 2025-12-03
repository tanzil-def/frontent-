import { useEffect, useState } from "react";
import add1 from "../assets/add1.png";
import add2 from "../assets/add2.png";

const Header = () => {
  const images = [add1, add2];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 5000); // 5 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full">
      {/* HEADER IMAGE */}
      <div
        className="
          w-full
          h-[calc(50vh-300px)] /* reduced height by ~6 inches */
          overflow-hidden
          relative
        "
      >
        <img
          src={images[index]}
          alt="header slideshow"
          className="
            w-full
            h-full
            object-cover /* fills div behind navbar */
            transition-all
            duration-700
          "
        />
        {/* IMAGE INDEX INDICATORS */}
        <div className="absolute bottom-6 flex justify-center w-full">
          <div className="flex items-center gap-2 bg-white bg-opacity-80 px-8 py-3 rounded-full shadow-lg text-[#595959] text-sm">
            {images.map((_, i) => (
              <span
                key={i}
                className={`
                  w-3 h-3 rounded-full cursor-pointer transition-colors
                  ${i === index ? "bg-blue-600" : "bg-gray-400 hover:bg-gray-500"}
                `}
                onClick={() => setIndex(i)}
                title={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
