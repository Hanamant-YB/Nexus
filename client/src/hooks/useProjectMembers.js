import { useState, useEffect } from "react";
import api from "../api/axios";

const useProjectMembers = (projectId) => {
  const [members, setMembers] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [membersError, setMembersError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchMembers = async () => {
      setFetching(true);
      setMembersError("");
      setMembers([]);

      try {
        const res = await api.get(
          `/projects/${projectId}/members`
        );

        if (active) {
          setMembers(res.data.data);
        }
      } catch {
        if (active) {
          setMembersError("Unable to load project members.");
        }
      } finally {
        if (active) {
          setFetching(false);
        }
      }
    };

    fetchMembers();

    return () => {
      active = false;
    };
  }, [projectId]);

  return { members, fetching, membersError };
};

export default useProjectMembers;