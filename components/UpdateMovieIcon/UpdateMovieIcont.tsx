import { Button, EditIcon } from "@/components";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import MovieForm from "@/components/Form/MovieForm/MovieForm";

import { useGetMovieByIdBothLocales } from "@/hook/Movieshook/useGetMovieByIdBothLocales";
import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";

export default function UpdateMovieIcon({typedT}:{typedT: (key: keyof MovieInnerTranslate) => string}) {
  const { data, isPopUp, handlePopUp} = useGetMovieByIdBothLocales();

  return (
    <>
      <Button type="button" icon={EditIcon} onClick={handlePopUp} />
      {isPopUp && (
        <InnerPagePopUpLayout name={typedT("edtiMovie")} onClose={handlePopUp}>
          <MovieForm onClose={handlePopUp} defaultValues={data?.data.movie} />
        </InnerPagePopUpLayout>
      )}
    </>
  );
}
