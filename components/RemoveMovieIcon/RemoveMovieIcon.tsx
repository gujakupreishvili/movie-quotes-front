import { useRemoveMovie } from "@/hook/Movieshook/useRemoveMovie";
import { TrashIcon } from "../Icons";
import { Button } from "@/components";

export default function RemoveMovieIcon() {
  const { removeMovie } = useRemoveMovie();
  return <Button type="button" icon={TrashIcon} onClick={removeMovie} />;
}
