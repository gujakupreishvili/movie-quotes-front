export type ErrorType = {
  message: string;
  errors?: Record<string, string[]>;
  response?: {
    data: {
      message: string;
      errors?: Record<string, string[]>;
    };
  };
};
