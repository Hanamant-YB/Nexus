import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import api from "../api/axios";
import useAuthStore from "../store/authStore";

const ROLES = ["member"];

const ROLE_BADGE = {
  owner:  "bg-indigo-950 text-indigo-400 border border-indigo-900",
  admin:  "bg-amber-950  text-amber-400  border border-amber-900",
  member: "bg-gray-800   text-gray-400   border border-gray-700",
};

// Keep a single member shape in the modal, regardless of API response.
const normalizeMembers = (items = []) =>
  items.map((member) => ({
    id: String(member.userId?._id ?? member.id ?? member.userId ?? ""),
    name: member.userId?.name ?? member.name ?? "",
    email: member.userId?.email ?? member.email ?? "",
    role: member.role,
  }));

// Single member row in the list
const MemberRow = ({ member, isOwner, currentUserId, onRemove, removing }) => {
  const isCurrentUser = String(member.id) === String(currentUserId);
  const memberRole    = member.role;
          
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-800 last:border-0">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-indigo-950 border border-indigo-900
                      flex items-center justify-center flex-shrink-0">
        <span className="text-indigo-400 text-xs font-medium">
          {member.name?.charAt(0).toUpperCase()}
        </span>
      </div>

      {/* Name + email */}
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium truncate">
          {member.name}
          {isCurrentUser && (
            <span className="text-gray-600 text-xs ml-1">(you)</span>
          )}
        </p>
        <p className="text-gray-600 text-xs truncate">
          {member.email}
        </p>
      </div>

      {/* Role badge */}
      <span className={`text-xs px-2 py-0.5 rounded-full ${ROLE_BADGE[memberRole]}`}>
        {memberRole}
      </span>

      {/* Remove button — only owner can remove, can't remove owner */}
      {isOwner && memberRole !== "owner" && (
        <button
          onClick={() => onRemove(member.id)}
          disabled={removing === member.id}
          className="text-gray-600 hover:text-red-400 text-xs px-2 py-1
                     rounded transition disabled:opacity-40"
        >
          {removing === member.id ? "..." : "Remove"}
        </button>
      )}
    </div>
  );
};

const MembersModal = ({ project, onClose, onProjectUpdate }) => {
  const { user } = useAuthStore();

  // Current members (keep in local state so we can update live)
  const [members, setMembers] = useState(
    normalizeMembers(project.members || [])
  );
  const [loadingMembers, setLoadingMembers] = useState(true);
  const [membersError, setMembersError] = useState("");

  // Search state
  const [searchEmail,   setSearchEmail]   = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching,     setSearching]     = useState(false);
  const [selectedUser,  setSelectedUser]  = useState(null);
  const [selectedRole,  setSelectedRole]  = useState("member");

  // Add/remove loading state
  const [adding,   setAdding]   = useState(false);
  const [removing, setRemoving] = useState(null); // stores userId being removed

  const searchRef   = useRef(null);
  const debounceRef = useRef(null);

  const isOwner = project.ownerId?.toString() === user?.id?.toString()
               || project.ownerId === user?.id;

  // The project list only contains member IDs; fetch full user details.
  useEffect(() => {
    let active = true;

    const fetchMembers = async () => {
      setLoadingMembers(true);
      setMembersError("");
      try {
        const res = await api.get(`/projects/${project._id}/members`);
        if (active) setMembers(normalizeMembers(res.data.data));
      } catch (err) {
        if (active) {
          setMembersError(
            err.response?.data?.message || "Unable to load team members"
          );
        }
      } finally {
        if (active) setLoadingMembers(false);
      }
    };

    fetchMembers();
    return () => { active = false; };
  }, [project._id]);

  // Debounced search — waits 400ms after user stops typing
  useEffect(() => {
    if (searchEmail.length < 3) {
      setSearchResults([]);
      return;
    }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await api.get(
          `/users/search?email=${encodeURIComponent(searchEmail)}`
        );
        // Filter out people already in the project
        const memberIds = members.map((m) => m.id);
        setSearchResults(
          res.data.data.filter((u) => !memberIds.includes(String(u._id)))
        );
      } catch {
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [searchEmail, members]);

  const handleSelectUser = (u) => {
    setSelectedUser(u);
    setSearchEmail(u.email);
    setSearchResults([]);
  };

  const handleAdd = async () => {
    if (!selectedUser) return;
    setAdding(true);
    try {
      const res = await api.post(`/projects/${project._id}/members`, {
        userId: selectedUser._id,
        role:   selectedRole,
      });
      // Update local member list from server response
      setMembers(normalizeMembers(res.data.data.members));
      if (onProjectUpdate) onProjectUpdate(res.data.data);
      toast.success(`${selectedUser.name} added as ${selectedRole}`);
      setSelectedUser(null);
      setSearchEmail("");
      setSelectedRole("member");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add member");
    } finally {
      setAdding(false);
    }
  };

  const handleRemove = async (targetUserId) => {
    setRemoving(targetUserId);
    try {
      const res = await api.delete(
        `/projects/${project._id}/members/${targetUserId}`
      );
      setMembers(normalizeMembers(res.data.data.members));
      if (onProjectUpdate) onProjectUpdate(res.data.data);
      toast.success("Member removed");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove member");
    } finally {
      setRemoving(null);
    }
  };

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleBackdrop}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50
                   flex items-center justify-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{    opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-gray-900 border border-gray-800 rounded-2xl
                     w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between
                          px-6 py-5 border-b border-gray-800 flex-shrink-0">
            <div>
              <h2 className="text-white font-semibold">Team members</h2>
              <p className="text-gray-500 text-xs mt-0.5">
                {members.length} member{members.length !== 1 ? "s" : ""} · {project.name}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-white w-7 h-7 flex
                         items-center justify-center rounded-lg
                         hover:bg-gray-800 text-xl transition"
            >
              ×
            </button>
          </div>

          <div className="overflow-y-auto flex-1 px-6 py-5 flex flex-col gap-6">

            {/* Add member section — only shown to owner/admin */}
            {isOwner && (
              <div>
                <label className="text-gray-500 text-xs uppercase
                                  tracking-wide mb-2 block">
                  Add member
                </label>

                {/* Search input */}
                <div className="relative" ref={searchRef}>
                  <input
                    value={searchEmail}
                    onChange={(e) => {
                      setSearchEmail(e.target.value);
                      setSelectedUser(null);
                    }}
                    placeholder="Search by email address..."
                    className="w-full bg-gray-800 border border-gray-700
                               text-white rounded-lg px-4 py-2.5 text-sm
                               focus:outline-none focus:border-indigo-500
                               placeholder-gray-600"
                  />

                  {/* Search results dropdown */}
                  <AnimatePresence>
                    {(searchResults.length > 0 || searching) && (
                      <motion.div
                        initial={{ opacity:0, y:-4 }}
                        animate={{ opacity:1, y:0 }}
                        exit={{    opacity:0, y:-4 }}
                        transition={{ duration:0.1 }}
                        className="absolute top-full left-0 right-0 mt-1
                                   bg-gray-800 border border-gray-700
                                   rounded-xl shadow-xl z-10 overflow-hidden"
                      >
                        {searching && (
                          <p className="px-4 py-3 text-xs text-gray-500">
                            Searching...
                          </p>
                        )}
                        {searchResults.map((u) => (
                          <button
                            key={u._id}
                            onClick={() => handleSelectUser(u)}
                            className="w-full text-left px-4 py-3
                                       hover:bg-gray-700 transition
                                       flex items-center gap-3"
                          >
                            <div className="w-7 h-7 rounded-full
                                            bg-indigo-950 border border-indigo-900
                                            flex items-center justify-center
                                            flex-shrink-0">
                              <span className="text-indigo-400 text-xs font-medium">
                                {u.name?.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="text-white text-sm">{u.name}</p>
                              <p className="text-gray-500 text-xs">{u.email}</p>
                            </div>
                          </button>
                        ))}
                        {!searching && searchResults.length === 0 &&
                         searchEmail.length >= 3 && (
                          <p className="px-4 py-3 text-xs text-gray-500">
                            No users found with that email
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Role selector + Add button — shown after user selected */}
                <AnimatePresence>
                  {selectedUser && (
                    <motion.div
                      initial={{ opacity:0, height:0 }}
                      animate={{ opacity:1, height:"auto" }}
                      exit={{    opacity:0, height:0 }}
                      className="mt-3 flex items-center gap-3"
                    >
                      {/* Selected user chip */}
                      <div className="flex items-center gap-2 bg-indigo-950
                                      border border-indigo-900 rounded-lg
                                      px-3 py-2 flex-1 min-w-0">
                        <div className="w-5 h-5 rounded-full bg-indigo-800
                                        flex items-center justify-center flex-shrink-0">
                          <span className="text-indigo-200 text-xs">
                            {selectedUser.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <p className="text-indigo-200 text-xs truncate">
                          {selectedUser.name}
                        </p>
                        <button
                          onClick={() => {
                            setSelectedUser(null);
                            setSearchEmail("");
                          }}
                          className="ml-auto text-indigo-500
                                     hover:text-indigo-300 text-sm"
                        >
                          ×
                        </button>
                      </div>

                      {/* Role select */}
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="bg-gray-800 border border-gray-700 text-white
                                   rounded-lg px-3 py-2 text-sm focus:outline-none
                                   focus:border-indigo-500"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r.charAt(0).toUpperCase() + r.slice(1)}
                          </option>
                        ))}
                      </select>

                      {/* Add button */}
                      <button
                        onClick={handleAdd}
                        disabled={adding}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500
                                   text-white text-sm rounded-lg
                                   disabled:opacity-40 transition flex-shrink-0"
                      >
                        {adding ? "Adding..." : "Add"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Current members list */}
            <div>
              <label className="text-gray-500 text-xs uppercase
                                tracking-wide mb-2 block">
                Current members
              </label>
              <div className="bg-gray-800/50 rounded-xl px-4">
                {loadingMembers ? (
                  <p className="text-gray-400 text-sm py-4">Loading members...</p>
                ) : membersError ? (
                  <p className="text-red-400 text-sm py-4">{membersError}</p>
                ) : members.length === 0 ? (
                  <p className="text-gray-400 text-sm py-4">No members found.</p>
                ) : (
                  members.map((m) => (
                    <MemberRow
                      key={m.id}
                      member={m}
                      isOwner={isOwner}
                      currentUserId={user?.id}
                      onRemove={handleRemove}
                      removing={removing}
                    />
                  ))
                )}
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MembersModal;