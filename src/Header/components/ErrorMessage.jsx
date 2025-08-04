import React from "react";

function ErrorMessage({ error }) {
  if (!error) return null;

  if (error.response?.status === 403) {
    return (
      <div className="error-box">
        <h1>Request blocked:</h1>
        <p>
          GitHub API rate limit reached or the access token is invalid. Please
          wait a few minutes and try again.
        </p>
      </div>
    );
  }

  if (error.response?.status === 404) {
    return (
      <div className="error-box">
        <h1>User not found:</h1>
        <p>Please check the username and try again.</p>
      </div>
    );
  }

  return (
    <div className="error-box">
      <h1>Error:</h1>
      <p>Something went wrong. Please try again later.</p>
    </div>
  );
}

export default React.memo(ErrorMessage);
