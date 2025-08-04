import React, { useCallback } from "react";

import Search from "../../assets/Search.svg";

const Input = ({ query, setQuery, handleClearQuery }) => {
  const handleInputChange = useCallback(
    (e) => setQuery(e.target.value),
    [setQuery]
  );
  return (
    <div className="github-input">
      <img src={Search} alt="" />
      <input
        type="text"
        placeholder="Search for a GitHub Profile"
        value={query}
        onChange={handleInputChange}
      />
      {query && <i className="ri-close-line" onClick={handleClearQuery}></i>}
    </div>
  );
};

export default React.memo(Input);
