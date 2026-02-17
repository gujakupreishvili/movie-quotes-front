import { useTokenFromQuery } from "@/hook/useTokenFromQuery";

export default function NewsFeed() {
  useTokenFromQuery();
  return (
    <div>
      <p>News Feed</p>
    </div>
  );
}
