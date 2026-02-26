export type  UpdateUserInputProps = {
  lable: string;
  field: 'name' | 'email' | 'password';
  onCancel: () => void;
}
