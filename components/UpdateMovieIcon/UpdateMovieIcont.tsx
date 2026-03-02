import { Button, EditIcon } from "@/components";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import MovieForm from "../Form/MovieForm/MovieForm";

import { useGetMovieByIdBothLocales } from "@/hook/Movieshook/useGetMovieByIdBothLocales";

export default function UpdateMovieIcon() {
  const { data, isPopUp, handlePopUp } = useGetMovieByIdBothLocales();

  return (
    <>
      <Button type="button" icon={EditIcon} onClick={handlePopUp} />
      {isPopUp && (
        <InnerPagePopUpLayout name="Edit movie" onClose={handlePopUp}>
          <MovieForm onClose={handlePopUp} defaultValues={data?.data.movie} />
        </InnerPagePopUpLayout>
      )}
    </>
  );
}
