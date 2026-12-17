export function FilterForm({ filterValue, onFilterChange }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="title-filter">Filter by title: </label>
      <input
        id="title-filter"
        type="text"
        value={filterValue}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Type to filter posts..."
      />
    </form>
  );
}