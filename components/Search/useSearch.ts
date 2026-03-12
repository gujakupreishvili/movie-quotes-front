import { useRouter } from "next/router";
import { useState } from "react";

export const useSearch = () => {
  const router = useRouter();
  const [searchIsOpen, setSearchIsOpen] = useState(false);

  const searchValue = (router.query.search as string) || "";

  const handlSearch = () => setSearchIsOpen((prev) => !prev);

  const handleSearchChange = (value: string) => {
    const query = { ...router.query };
    if (!value) {
      delete query.search;
    } else {
      query.search = value;
    }
    router.push({ query }, undefined, { shallow: true });
  };

  return { handlSearch, searchIsOpen, handleSearchChange, searchValue };
};