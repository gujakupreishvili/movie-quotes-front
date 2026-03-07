import { PasswordRulesProps } from "./type";
import { usePasswordRules } from "./usePasswordRules";

export default function PasswordRules({ watch }: PasswordRulesProps) {
  const { isMaxLength, isMinLength, typedT } = usePasswordRules({ watch });

  return (
    <div className="border rounded-xs border-gray600 w-[80%] bg-slate p-6 mt-4">
      <p className="text-white text-sm font-family-helvetica font-normal pb-4">
      {typedT("passwordShoulContainc")}
      </p>
      <div className="flex items-center gap-2 pb-2">
        <div
          className={`w-1 h-1 rounded-xs ${
            isMinLength ? "bg-green-500" : "bg-gray500"
          }`}
        />
        <p
          className={`text-sm font-family-helvetica font-normal ${
            isMinLength ? "text-white" : "text-gray500"
          }`}
        >
          {typedT("8 or more characters")}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div
          className={`w-1 h-1 rounded-xs ${
            isMaxLength ? "bg-green-500" : "bg-gray500"
          }`}
        />
        <p
          className={`text-sm font-family-helvetica font-normal ${
            isMaxLength ? "text-white" : "text-gray500"
          }`}
        >
        {typedT("15 lowercase character")}
        </p>
      </div>
    </div>
  );
}
