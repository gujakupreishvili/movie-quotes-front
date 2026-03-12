import { useCreateComment } from "@/hook/NewsFeedhook/useCreateComment";

export default function Quotecomment({ id }: { id: number }) {
  const { register, handleSubmit, onSubmit, data } = useCreateComment(id);

  return (
    <form
    onSubmit={handleSubmit(onSubmit)}
      className="flex gap-3"
    >
      <img  src={data?.data.avatar} className="h-10 w-10 rounded-3xl"/>
      <input
        type="text"
        placeholder="Write a comment"
        className="bg-gray800 w-full outline-none rounded-sm px-3 text-white font-family-helvetica"
        {...register("content")}
      />
    </form>
  );
}
