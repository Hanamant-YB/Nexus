
import { useState, useEffect } from "react";
import {
  Users,
  Search,
  UserPlus,
  UserMinus,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../api/axios";
import useAuthStore from "../store/authStore";

import ModalShell, {
  fieldClass,
  primaryButton,
  secondaryButton,
} from "./ModalShell";

const ROLE_BADGE = {
  owner: "bg-primary/10 text-primary",
  admin: "bg-warning/10 text-warning",
  member: "bg-surface-hover text-secondary",
};

const normalizeMembers = (items = []) =>
  items.map((member) => ({
    id: String(
      member.userId?._id ??
      member.id ??
      member.userId ??
      ""
    ),
    name: member.userId?.name ?? member.name ?? "",
    email: member.userId?.email ?? member.email ?? "",
    role: member.role,
  }));

const Avatar = ({ name }) => (
  <div className="w-9 h-9 shrink-0 rounded-full bg-primary/10
                  flex items-center justify-center">
    <span className="text-sm font-medium text-primary">
      {name?.charAt(0).toUpperCase() || "U"}
    </span>
  </div>
);

const MemberRow = ({
  member,
  isOwner,
  currentUserId,
  onRemove,
  removing,
  busy,
}) => {
  const isCurrentUser =
    String(member.id) === String(currentUserId);

  return (
    <div className="flex items-center gap-3 py-3
                    border-b border-border last:border-0">
      <Avatar name={member.name} />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {member.name || "Unknown user"}

          {isCurrentUser && (
            <span className="text-xs text-muted ml-1">
              (you)
            </span>
          )}
        </p>

        <p className="text-xs text-muted truncate">
          {member.email}
        </p>
      </div>

      <span
        className={`text-xs capitalize px-2 py-1 rounded-md ${
          ROLE_BADGE[member.role] || ROLE_BADGE.member
        }`}
      >
        {member.role}
      </span>

      {isOwner && member.role !== "owner" && !isCurrentUser && (
        <button
          type="button"
          onClick={() => onRemove(member.id)}
          disabled={busy}
          aria-label={`Remove ${member.name}`}
          title={`Remove ${member.name}`}
          className="p-2 text-muted hover:text-danger
                     hover:bg-danger/10 rounded-lg
                     transition disabled:opacity-50"
        >
          {removing === member.id ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <UserMinus size={16} />
          )}
        </button>
      )}
    </div>
  );
};

const MembersModal = ({ project, onClose, onProjectUpdate }) => {
  const { user } = useAuthStore();

  const [members, setMembers] = useState(
    normalizeMembers(project.members || [])
  );

  const [loadingMembers, setLoadingMembers] = useState(true);
  const [membersError, setMembersError] = useState("");

  const [searchEmail, setSearchEmail] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchCompleted, setSearchCompleted] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState(null);
  const [confirmRemove, setConfirmRemove] = useState(null);

  const ownerId = project.ownerId?._id ?? project.ownerId;

  const isOwner =
    Boolean(ownerId && user?.id) &&
    String(ownerId) === String(user.id);

  const busy = adding || removing !== null;

  // Fetch full member information.
  useEffect(() => {
    let active = true;

    const fetchMembers = async () => {
      setLoadingMembers(true);
      setMembersError("");

      try {
        const res = await api.get(
          `/projects/${project._id}/members`
        );

        if (active) {
          setMembers(normalizeMembers(res.data.data));
        }
      } catch (err) {
        if (active) {
          setMembersError(
            err.response?.data?.message ||
            "Unable to load team members"
          );
        }
      } finally {
        if (active) setLoadingMembers(false);
      }
    };

    fetchMembers();

    return () => {
      active = false;
    };
  }, [project._id]);

  // Debounced user search.
  useEffect(() => {
    const query = searchEmail.trim();

    setSearchResults([]);
    setSearchCompleted(false);
    setSearchError("");
    setSearching(false);

    if (
      !isOwner ||
      selectedUser ||
      query.length < 3 ||
      loadingMembers ||
      membersError ||
      busy
    ) {
      return;
    }

    let active = true;

    const timer = setTimeout(async () => {
      setSearching(true);

      try {
        const res = await api.get(
          `/users/search?email=${encodeURIComponent(query)}`
        );

        if (!active) return;

        const memberIds = new Set(
          members.map((member) => String(member.id))
        );

        setSearchResults(
          res.data.data.filter(
            (u) => !memberIds.has(String(u._id))
          )
        );

        setSearchCompleted(true);
      } catch (err) {
        if (active) {
          setSearchError(
            err.response?.data?.message || "Search failed"
          );
        }
      } finally {
        if (active) setSearching(false);
      }
    }, 400);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [
    searchEmail,
    selectedUser,
    members,
    isOwner,
    loadingMembers,
    membersError,
    busy,
  ]);

  const handleSelectUser = (u) => {
    setSelectedUser(u);
    setSearchEmail(u.email);
    setSearchResults([]);
  };

  const handleAdd = async () => {
    if (!selectedUser || !isOwner || busy) return;

    setAdding(true);

    try {
      const res = await api.post(
        `/projects/${project._id}/members`,
        {
          userId: selectedUser._id,
          role: "member",
        }
      );

      const updated = res.data.data;

      setMembers(normalizeMembers(updated.members));
      onProjectUpdate?.(updated);

      toast.success(`${selectedUser.name} added to project`);

      setSelectedUser(null);
      setSearchEmail("");
      setSearchResults([]);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to add member"
      );
    } finally {
      setAdding(false);
    }
  };

  const handleRemove = async (targetUserId) => {
    if (!isOwner || busy) return;

    const target = members.find(
      (member) => member.id === targetUserId
    );

    if (!target || target.role === "owner") return;

    setRemoving(targetUserId);

    try {
      const res = await api.delete(
        `/projects/${project._id}/members/${targetUserId}`
      );

      const updated = res.data.data;

      setMembers(normalizeMembers(updated.members));
      onProjectUpdate?.(updated);

      toast.success("Member removed successfully");
      setConfirmRemove(null);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to remove member"
      );
    } finally {
      setRemoving(null);
    }
  };

  return (
    <ModalShell
      title="Team members"
      subtitle={`${members.length} ${
        members.length === 1 ? "member" : "members"
      } · ${project.name}`}
      icon={Users}
      onClose={onClose}
      busy={busy}
      footer={
        <button
          type="button"
          onClick={onClose}
          disabled={busy}
          className={secondaryButton}
        >
          Done
        </button>
      }
    >
      <div className="space-y-6">
        {/* Add member */}
        {isOwner && (
          <section className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Add a team member
              </h3>

              <p className="text-xs text-muted mt-1">
                Search for a registered user by email.
              </p>
            </div>

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2
                           -translate-y-1/2 text-muted"
              />

              <input
                type="text"
                aria-label="Search users by email"
                value={searchEmail}
                onChange={(e) => {
                  setSearchEmail(e.target.value);
                  setSelectedUser(null);
                  setSearchResults([]);
                  setSearchCompleted(false);
                  setSearchError("");
                }}
                disabled={busy || loadingMembers || !!membersError}
                placeholder="Search by email address..."
                className={`${fieldClass} pl-10`}
              />
            </div>

            {/* Search results */}
            {!selectedUser && searchEmail.trim().length >= 3 && (
              <div className="bg-background border border-border
                              rounded-lg max-h-52 overflow-y-auto">
                {searching ? (
                  <div className="flex items-center gap-2 p-3
                                  text-xs text-muted">
                    <Loader2 size={15} className="animate-spin" />
                    Searching...
                  </div>
                ) : searchError ? (
                  <p className="text-xs text-danger p-3">
                    {searchError}
                  </p>
                ) : searchCompleted && searchResults.length === 0 ? (
                  <p className="text-xs text-muted p-3">
                    No matching users available to add.
                  </p>
                ) : searchResults.length > 0 ? (
                  searchResults.map((u) => (
                    <button
                      type="button"
                      key={u._id}
                      onClick={() => handleSelectUser(u)}
                      disabled={busy}
                      className="w-full flex items-center gap-3 p-3
                                 text-left hover:bg-surface-hover
                                 border-b border-border last:border-0"
                    >
                      <Avatar name={u.name} />

                      <div className="min-w-0">
                        <p className="text-sm text-foreground truncate">
                          {u.name}
                        </p>

                        <p className="text-xs text-muted truncate">
                          {u.email}
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="text-xs text-muted p-3">
                    Waiting to search...
                  </p>
                )}
              </div>
            )}

            {/* Selected user */}
            {selectedUser && (
              <div className="bg-primary/5 border border-primary/20
                              rounded-xl p-3 space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar name={selectedUser.name} />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {selectedUser.name}
                    </p>

                    <p className="text-xs text-muted truncate">
                      {selectedUser.email}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Clear selected user"
                    disabled={busy}
                    onClick={() => {
                      setSelectedUser(null);
                      setSearchEmail("");
                    }}
                    className="p-1 text-muted hover:text-foreground"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-secondary">
                    Role: Member
                  </span>

                  <button
                    type="button"
                    onClick={handleAdd}
                    disabled={busy}
                    className={primaryButton}
                  >
                    {adding ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <UserPlus size={16} />
                    )}

                    {adding ? "Adding..." : "Add member"}
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Current members */}
        <section>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            Current members
          </h3>

          <div className="bg-background border border-border
                          rounded-xl px-4">
            {loadingMembers ? (
              <div className="flex items-center gap-2 py-5
                              text-sm text-muted">
                <Loader2 size={16} className="animate-spin" />
                Loading members...
              </div>
            ) : membersError ? (
              <div className="flex items-center gap-2 py-4
                              text-sm text-danger">
                <AlertCircle size={16} />
                {membersError}
              </div>
            ) : members.length === 0 ? (
              <p className="text-sm text-muted py-5">
                No members found.
              </p>
            ) : (
              members.map((member) => (
                <MemberRow
                  key={member.id}
                  member={member}
                  isOwner={isOwner}
                  currentUserId={user?.id}
                  onRemove={setConfirmRemove}
                  removing={removing}
                  busy={busy}
                />
              ))
            )}
          </div>
        </section>

        {/* Remove confirmation */}
        {confirmRemove && (
          <section className="bg-danger/5 border border-danger/20
                              rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-medium text-danger">
              Remove team member?
            </h3>

            <p className="text-xs text-secondary">
              {members.find((m) => m.id === confirmRemove)?.name ||
                "This user"}{" "}
              will lose access to this project.
            </p>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmRemove(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => handleRemove(confirmRemove)}
                className="flex items-center gap-2 px-4 py-2
                           rounded-lg bg-red-600 hover:bg-red-700
                           text-sm text-white disabled:opacity-50"
              >
                {removing && (
                  <Loader2 size={15} className="animate-spin" />
                )}

                {removing ? "Removing..." : "Remove member"}
              </button>
            </div>
          </section>
        )}
      </div>
    </ModalShell>
  );
};

export default MembersModal;
