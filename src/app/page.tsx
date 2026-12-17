import { NextPage } from "next";
import dynamic from "next/dynamic";
const ContinueWatching = dynamic(() => import("@/components/sections/Home/ContinueWatching"));
const HomePageList = dynamic(() => import("@/components/sections/Home/List"));
const AnimeGenres = dynamic(() => import("@/components/sections/Home/AnimeGenres"));

const HomePage: NextPage = () => {
  return (
    <div className="flex flex-col gap-3 md:gap-8">
      <ContinueWatching />
      <HomePageList />
      <AnimeGenres />
    </div>
  );
};

export default HomePage;
