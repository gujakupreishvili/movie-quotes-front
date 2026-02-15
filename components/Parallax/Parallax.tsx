import { parallaxProps } from "./type";
import { useParallax } from "./useParallax";

export default function Parallax({ image, text, movie }: parallaxProps) {
  const isFixed = useParallax();
  const imageSrc = typeof image === "string" ? image : image.src;

  return (
    <div
      className={`w-full h-screen bg-center bg-cover bg-no-repeat ${
        isFixed ? "bg-fixed" : ""
      }`}
      style={{
        backgroundImage: `url(${imageSrc})`,
      }}
    >
      <div className="flex items-center h-screen  bg-opacity-30 px-8">
        <div className="flex items-start ">
          <div className="h-px w-5 lg:w-10 bg-white mr-4 mt-4"></div>
          <div className="flex flex-col gap-2 lg:gap-4">
            <p className="text-white    font-family-montserrat font-bold text-xl lg:text-5xl w-[90%] lg:w-[60%]">
              {text}
            </p>
            <p className=" opacity-75 text-lg font-family-montserrat font-bold text-gray300 lg:text-3xl">{movie}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
