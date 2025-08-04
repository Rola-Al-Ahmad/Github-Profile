import React, { useCallback } from "react";

const GithubUser = ({ user, setUserProfile, handleClearQuery }) => {
  const handleUserClick = useCallback(
    (user) => {
      setUserProfile(user);
      handleClearQuery();
    },
    [setUserProfile, handleClearQuery]
  );
  return (
    <div
      className="github-profile"
      key={user.id}
      onClick={() => handleUserClick(user)}
      style={{ cursor: "pointer" }}
    >
      <img src={user.avatar_url} alt="Profile img" />
      <div className="github-profile-info">
        <h1>{user.name || user.login}</h1>
        <p>{user.bio || "Bio Not Specified"} </p>
      </div>
    </div>
  );
};

export default React.memo(GithubUser);
