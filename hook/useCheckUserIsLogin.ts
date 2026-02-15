import { STORAGE_KEYS } from "@/config/storageKeys";

export const checkUserIsLogin = (): boolean => {
  
  return Boolean(localStorage.getItem(STORAGE_KEYS.TOKEN));
};
