import React, { useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";

import { RingLoader } from "react-spinners";
import Input from "./components/Input";
import UserList from "./components/UserList";
import ErrorMessage from "./components/ErrorMessage";

const githubAPI = import.meta.env.DEV
  ? import.meta.env.VITE_GITHUB_API || null
  : null;

const Header = ({ setUserProfile }) => {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const handleClearQuery = useCallback(() => {
    setQuery("");
    setUsers([]);
    setError(null);
  }, [setQuery]);

  const noUsersFound = useMemo(() => {
    return users.length === 0 && query && !loading && !error;
  }, [users, query, loading, error]);

  const searchUsers = useCallback(async () => {
    if (!query) return;

    setLoading(true);
    try {
      const headers = githubAPI
        ? {
            Authorization: `Bearer ${githubAPI}`,
          }
        : {};

      const response = await axios.get(
        `https://api.github.com/search/users?q=${query}`,
        { headers }
      );
      setUsers(response.data.items);
      setError(null);
    } catch (error) {
      setError(error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchUsers();
    }, 150);

    if (!query) {
      setUsers([]);
    }

    return () => clearTimeout(timer);
  }, [query, searchUsers]);

  // useMemo to avoid unnecessary recalculations or re-renders
  const memoizedUsers = useMemo(() => users, [users]);

  return (
    <div className="header">
      <Input
        query={query}
        setQuery={setQuery}
        handleClearQuery={handleClearQuery}
      />
      {loading ? (
        <div className="loading">
          <RingLoader color="white" size={30} />
        </div>
      ) : (
        <UserList
          users={memoizedUsers}
          setUserProfile={setUserProfile}
          handleClearQuery={handleClearQuery}
        />
      )}

      {noUsersFound && (
        <>
          <div className="backdrop" />
          <p className="no-users-found" aria-live="polite">
            🔍 No users found for "<span>{query}</span>"
          </p>
        </>
      )}

      {error && (
        <>
          <div className="backdrop" />
          <ErrorMessage error={error} />
        </>
      )}
    </div>
  );
};

export default React.memo(Header);
