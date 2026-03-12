import { Button, Elips } from "@/components";
import { ErrorPageProps } from "./type";

export default function ErrorPage({
  errorMessage,
  description,
  isElips,
  icon,
  buttonText
}: ErrorPageProps) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate gap-6 px-3">
      {icon}
      {isElips && <Elips />}
      <p className="lg:text-4xl text-3xl font-semibold  text-white font-family-helvetica-geo">{errorMessage}</p>
      <p className="lg:text-2xl text-xl font-medium  text-white font-family-helvetica-geo text-center">{description}</p>
      <Button
        type="button"
        text={buttonText}
        className="bg-red text-white rounded-sm px-4 h-12 cursor-pointer text-xl font-family-helvetica-geo"
      />
    </div>
  );
}
