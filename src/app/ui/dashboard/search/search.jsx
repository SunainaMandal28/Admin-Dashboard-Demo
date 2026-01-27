"use client";
import { MdSearch } from "react-icons/md";
import styles from "./search.module.css";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const Search = ({ placeholder }) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  

  const [query, setQuery] = useState(searchParams.get("q") || "");

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("q", query);
    } else {
      params.delete("q");
    }
    router.replace(`${pathname}?${params.toString()}`);
  }, [query]);

  return (
    <div className={styles.container}>
      <MdSearch />
      <input
        type="text"
        placeholder={placeholder}
        className={styles.input}
        value={query}
        onChange={handleChange}
      />
    </div>
  );
};

export default Search;
