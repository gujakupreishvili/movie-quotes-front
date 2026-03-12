export const ROUTES = {
  NEWSFEED: "/news-feed",
  MOVIES: '/movies',
  PROFILE: "/profile",
  HOME: "/",
  MOVIE_BY_ID: (id: number) => `movies/${id}`,
  FORBIDDEN : "/forbidden",
  NOTFOUND : "/404"
};
