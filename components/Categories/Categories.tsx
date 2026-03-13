import { useChooseCategoris } from "./useChooseCategories";
import { categoriedataProps, categoriprops } from "./type";
import { CloseIcon } from "@/components";

export default function Categories({ register ,typedT , hasError ,defaultGenres }: categoriprops) {
  const {
    data,
    isOpne,
    handleCategoriesIsOpen,
    pushCategories,
    selectCategpries,
    RemoveFromCategories,
  } = useChooseCategoris({register, defaultGenres});
  return (
    <>
      <div
        onClick={handleCategoriesIsOpen}
        className={`flex items-center justify-between border ${hasError ? "border-red300" : "border-gray600 "} pr-2 py-1 relative`}
      >
        {selectCategpries.length > 0 ? (
          <div className="flex flex-row flex-wrap gap-2 px-3 py-1">
            {selectCategpries.map((id) => {
              const genre = data?.data?.genres.find(
                (g: categoriedataProps) => g.id === id
              );
              return (
                <div key={id} className="flex items-center justify-between bg-gray600 px-2 gap-2 rounded-sm">
                  <p  className="text-white font-family-helvetica-geo font-normal ">
                    {genre?.name}
                  </p>
                  <p
                    onClick={(e) => {
                      e.stopPropagation();
                      RemoveFromCategories(id);
                    }}
                    className="text-white cursor-pointer "
                  >
                    <CloseIcon  width={8} height={8}/>
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-customGray px-3">{typedT("genres")}</p>
        )}
        {isOpne && (
          <div className=" absolute flex flex-wrap gap-3 bg-gray900 top-11.75 z-20 w-full p-3 ">
            {data?.data?.genres.map((res: categoriedataProps) => (
              <div
                onClick={() => pushCategories(res.id)}
                key={res.id}
                className="flex flex-row flex-wrap"
              >
                <p className="text-white px-2 py-1 bg-slate hover:bg-gray-800 duration-200 rounded-lg cursor-pointer">
                  {res.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
