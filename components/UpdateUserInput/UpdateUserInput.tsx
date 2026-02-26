import { Button } from "@/components";
import { useUpdateUserInfo } from "@/hook/UserHook/useUpdateUserInfo";


interface UpdateUserInputProps {
  lable: string;
  field: 'name' | 'email' | 'password';
  onCancel: () => void;
}

export default function UpdateUserInput({ lable, field, onCancel }: UpdateUserInputProps) {
  const { register, handleSubmit, onSubmit, isPending } = useUpdateUserInfo(onCancel);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <p>{lable}</p>
        <input
          type={field === 'password' ? 'password' : 'text'}
          {...register(field)}
        />
      </div>
      {field === 'password' && (
        <input
          type="password"
          {...register('password_confirmation')}
          placeholder="Confirm password"
        />
      )}
      <div>
        <p onClick={onCancel}>Cancel</p>
        <Button type="submit" text={isPending ? 'Saving...' : 'Save'} className="text-red" />
      </div>
    </form>
  );
}