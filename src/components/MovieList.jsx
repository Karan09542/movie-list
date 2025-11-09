import React from "react";

const MovieList = ({ movies }) => {
  return (
    <div>
      <table>
        <tr>
          {Object.keys(movies[0]).map((key) => (
            <th key={key}>{key}</th>
          ))}
        </tr>
        {movies.map((movie) => (
          <tr>
            <td>{movie.title}</td>
            <td>{movie.genre}</td>
            <td>{movie.year}</td>
          </tr>
        ))}
      </table>
    </div>
  );
};

export default MovieList;
