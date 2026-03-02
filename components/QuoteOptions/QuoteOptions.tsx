import { CloseIcon, EditIcon, EyeIcon, TrashIcon } from "@/components";

export default function QuoteOptions() {
  return (
    <div className="flex flex-col bg-gray800  w-50  z-10  pl-8 py-6 rounded-lg gap-5">
      <div className="flex items-center gap-4">
        <EyeIcon />
        <p className="text-white font-family-helvetica-geo font-normal">view quote</p>
      </div>
      <div className="flex items-center gap-4">
        <EditIcon />
        <p className="text-white font-family-helvetica-geo font-normal">Edit</p>
      </div>
      <div className="flex items-center gap-4">
        <TrashIcon />
        <p className=" text-white font-family-helvetica-geo font-normal">Delete</p>
      </div>
    </div>
  );
}
