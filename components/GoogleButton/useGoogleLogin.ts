import { useRouter } from "next/router";

export const useGoogleLogin = () => {
  const router = useRouter();
  const locale = router.locale || 'en'; 

  const handleGoogleLogin = () => {
    const backendUrl = process.env.NEXT_PUBLIC_API_URL;
    window.location.href = `${backendUrl}/auth/google?locale=${locale}`;
  };

  return { handleGoogleLogin };
};
