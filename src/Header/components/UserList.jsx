import React from "react";
import GithubUser from "./GithubUser";

const UserList = ({ users, setUserProfile, handleClearQuery }) => {
  if (users.length === 0) return null;

  return (
    <>
      <div className="backdrop" />
      <div className="github-users">
        {users.map((user) => (
          <GithubUser
            key={user.id}
            user={user}
            setUserProfile={setUserProfile}
            handleClearQuery={handleClearQuery}
          />
        ))}
      </div>
    </>
  );
};

export default React.memo(UserList);
