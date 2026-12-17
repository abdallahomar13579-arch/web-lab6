import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi";
import { initialState, postsReducer } from "./reducer/postsReducer";
import { FilterForm } from "./components/FilterForm";
import { PostList } from "./components/PostList";

export default function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      dispatch({ type: "FETCH_START" });

      try {
        const data = await fetchPosts(controller.signal);
        dispatch({ type: "FETCH_SUCCESS", payload: data });
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }
        dispatch({
          type: "FETCH_ERROR",
          payload: err.message || "An unexpected error occurred.",
        });
      }
    }

    loadPosts();

    return () => {
      controller.abort();
    };
  }, []);

  // Derived state: filtered during render, never stored in state or useEffect
  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(filterText.trim().toLowerCase())
  );

  return (
    <main>
      <h1>Post Dashboard</h1>

      <FilterForm filterValue={filterText} onFilterChange={setFilterText} />

      {state.loading && <p>Loading posts...</p>}

      {state.error && <p role="alert">Error: {state.error}</p>}

      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <p>No posts found.</p>
      )}

      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </main>
  );
}