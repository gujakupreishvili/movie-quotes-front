import { Button } from "../Button";

export default function Header() {
  return (
    <header className="fixed flex it justify-between w-full">
      <h1 className="text-white">Movie quotes</h1>
      <div className="flex gap-2">
        <div>
          <p className="text-white">en</p>
        </div>
        <div>
          <Button className="" text="Sign up" type="button" />
          <Button className="border border-white rounded-lg text-white w-15 h-10" text="Log in " type="button" />
        </div>
      </div>
    </header>
  );
}
