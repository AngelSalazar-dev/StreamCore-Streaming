"use client";

import useDiscoverFilters from "@/hooks/useDiscoverFilters";
import { DiscoverContentType } from "@/types";
import { Anime, Movie, TV } from "@/utils/icons";
import { Tabs, Tab, TabsProps } from "@heroui/react";

interface ContentTypeSelectionProps extends TabsProps {
  onTypeChange?: (type: DiscoverContentType) => void;
  /** Anime tab is Discover-only; other views (Home, Library, Search) don't support anime rows */
  showAnime?: boolean;
}

const ContentTypeSelection: React.FC<ContentTypeSelectionProps> = ({
  onTypeChange,
  showAnime = false,
  ...props
}) => {
  const { content, setContent, resetFilters } = useDiscoverFilters();

  const handleTabChange = (key: DiscoverContentType) => {
    resetFilters();
    setContent(key);
    onTypeChange?.(key);
  };

  return (
    <Tabs
      size="lg"
      variant="underlined"
      selectedKey={content}
      aria-label="Content Type Selection"
      color={content === "movie" ? "primary" : "warning"}
      onSelectionChange={(value) => handleTabChange(value as DiscoverContentType)}
      classNames={{
        tabContent: "pb-2",
        cursor: "h-1 rounded-full",
      }}
      {...props}
    >
      <Tab
        key="movie"
        title={
          <div className="flex items-center space-x-2">
            <Movie />
            <span>Movies</span>
          </div>
        }
      />
      <Tab
        key="tv"
        title={
          <div className="flex items-center space-x-2">
            <TV />
            <span>TV Series</span>
          </div>
        }
      />
      {showAnime && (
        <Tab
          key="anime"
          title={
            <div className="flex items-center space-x-2">
              <Anime />
              <span>Anime</span>
            </div>
          }
        />
      )}
    </Tabs>
  );
};

export default ContentTypeSelection;
