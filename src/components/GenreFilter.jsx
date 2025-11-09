import React from "react";

const GenerFilter = ({ genres, setSelectType }) => {
  return (
    <div className="genre-container">
      <h2>Filter by Genre</h2>
      <div className="btn-group">
        {["all", ...genres].map((genre) => (
          <button key={genre} onClick={() => setSelectType(genre)}>
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenerFilter;
