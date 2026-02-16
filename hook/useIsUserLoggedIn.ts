import { STORAGE_KEYS } from "@/config/storageKeys";

export const isUserLoggedIn = (): boolean => {
  
  return Boolean(localStorage.getItem(STORAGE_KEYS.TOKEN));
};
