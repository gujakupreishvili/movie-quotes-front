import { useRemoveMovie } from "@/hook/Movieshook/useRemoveMovie";
import { Button, TrashIcon } from "@/components";

export default function RemoveMovieIcon() {
  const { removeMovie } = useRemoveMovie();
  return <Button type="button" icon={TrashIcon} onClick={removeMovie} />;
}
