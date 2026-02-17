export const ModalTypes = {
  LOGIN: "login",
  FORGOT: "forgot",
  RESET: "reset",
  SIGNUP: "signup",
  ISACTIVATED: "isActivated",
} as const;

export type ModalType = (typeof ModalTypes)[keyof typeof ModalTypes];
