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
        <div className="h-px w-5 bg-white mr-4"></div>
        <div>
          <p className="text-white text-2xl font-light mb-2">{text}</p>
          <p className="text-white text-sm opacity-75">{movie}</p>
        </div>
      </div>
    </div>
  );
}
