import { useState } from "react";

export default function useSearch({ data }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredResources = data.filter((resource) =>
    resource.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredResources,
  };
}
