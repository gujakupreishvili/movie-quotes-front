import landing1 from "@/assets/landing-01.jpg";
import landing2 from "@/assets/landing-02.jpg";
import landing3 from "@/assets/landing-03.jpg";
import { Header, Parallax } from "@/components";

export default function Home() {
  return (
    <div>
      <Header />
      <div className=" bg-black h-[80vh] w-full flex flex-col items-center justify-center gap-4 ">
        <p className="text-white text-xl">
          Find any quote in millions of movie lines
        </p>
        <button className="bg-red-400 px-6 py-2 text-white rounded">
          Get Started
        </button>
      </div>

      <Parallax
        image={landing1}
        text="“You have to leave somethig behind to go forward”"
        movie="Interstellar, 2014"
      />

      <Parallax
        image={landing2}
        text=" “ I think we’re just gonna haveto be secretly in love with earch other and leave it that “"
        movie="The Royal Tenenbaums,2001"
      />

      <Parallax
        image={landing3}
        text=" “I think we’re just gonna hav to be secretly in love with earch other and leave it that “ "
        movie="The Royal Tenenbaums,2001 "
      />
    </div>
  );
}
