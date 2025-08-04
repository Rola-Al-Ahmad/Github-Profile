import { useState } from "react";

import Header from "./Header/Header";
import GithubProfile from "./GithubProfile/GithubProfile";
import { useGithubProfile } from "./hooks/useGithubProfile";

function App() {
  const [userProfile, setUserProfile] = useState(null);

  const {
    profile,
    repos,
    loading: profileLoading,
    error: profileError,
  } = useGithubProfile(userProfile);

  return (
    <>
      <Header setUserProfile={setUserProfile} />

      {profile ? (
        <GithubProfile
          repos={repos}
          profile={profile}
          profileLoading={profileLoading}
          profileError={profileError}
        />
      ) : (
        <p
          style={{
            textAlign: "center",
            marginTop: "2rem",
            fontSize: "1.1rem",
            color: "var(--quaternary-color)",
          }}
        >
          🔍 Start by searching for a GitHub username. Then click a user to view
          their profile.
        </p>
      )}
    </>
  );
}

export default App;
