import landing1 from "@/assets/landing-01.jpg";
import landing2 from "@/assets/landing-02.jpg";
import landing3 from "@/assets/landing-03.jpg";
import { Header, Parallax } from "@/components";
import { Button } from "@/components/Button";

export default function Home() {
  return (
    <div>
      <Header />
      <div className=" bg-[#08080D] h-[80vh] w-full flex flex-col items-center justify-center gap-4 ">
        <p className="text-2xl lg:text-6xl font-family-montserrat font-bold text-cream text-center w-[85%] lg:w-[50%]">
          Find any quote in millions of movie lines
        </p>
        <Button
          className="bg-red px-4 h-9 pt-0.5 text-white rounded font-family-helvetica font-normal cursor-pointer lg:mt-5"
          text="Get Started"
          type="button"
        />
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
