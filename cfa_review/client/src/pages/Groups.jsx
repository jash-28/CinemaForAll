
import { useEffect, useState } from "react";
import {
  createGroup,
  joinGroup,
  getMyGroups,
} from "../services/groupService";

function Groups() {
  const [groups, setGroups] = useState([]);
  const [groupName, setGroupName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [movieDate, setMovieDate] = useState("");
  const [budget, setBudget] = useState("");
  const [inviteCode, setInviteCode] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [loading, setLoading] = useState(false);
  const [groupsLoading, setGroupsLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState("");

  const showMessage = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
  };

  const loadGroups = async () => {
    setGroupsLoading(true);

    try {
      const data = await getMyGroups();

      const userGroups = Array.isArray(data)
        ? data
        : Array.isArray(data?.groups)
          ? data.groups
          : [];

      setGroups(userGroups);
    } catch (error) {
      setGroups([]);

      showMessage(
        error.response?.data?.message ||
          "Unable to load groups. Please log in and try again.",
        "error"
      );
    } finally {
      setGroupsLoading(false);
    }
  };

  useEffect(() => {
    loadGroups();
  }, []);

  const handleCreateGroup = async (event) => {
    event.preventDefault();

    if (
      !groupName.trim() ||
      !location.trim() ||
      !movieDate ||
      budget === ""
    ) {
      showMessage("Please fill in all required fields.", "error");
      return;
    }

    if (!Number.isFinite(Number(budget)) || Number(budget) < 0) {
      showMessage("Please enter a valid budget.", "error");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await createGroup({
        name: groupName.trim(),
        description: description.trim(),
        location: location.trim(),
        movieDate,
        budget: Number(budget),
      });

      showMessage(
        "Your movie group was created successfully!",
        "success"
      );

      setGroupName("");
      setDescription("");
      setLocation("");
      setMovieDate("");
      setBudget("");

      await loadGroups();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Failed to create your group. Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleJoinGroup = async (event) => {
    event.preventDefault();

    if (!inviteCode.trim()) {
      showMessage("Please enter an invitation code.", "error");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await joinGroup(inviteCode.trim());

      showMessage(
        "You joined the movie group successfully!",
        "success"
      );

      setInviteCode("");
      await loadGroups();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Unable to join this group. Check the invitation code.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      showMessage("Invitation code copied!", "success");

      setTimeout(() => setCopiedCode(""), 2000);
    } catch {
      showMessage(
        `Unable to copy automatically. Invitation code: ${code}`,
        "error"
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not set";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatBudget = (amount) => {
    const value = Number(amount);

    if (!Number.isFinite(value)) return "Not specified";

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const today = new Date();

  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#1a191e] px-4 py-3.5 text-white outline-none transition-all placeholder:text-gray-600 focus:border-red-500 focus:ring-2 focus:ring-red-500/20";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-300";

  return (
    <main className="min-h-screen bg-[#08080b] px-4 py-10 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}

        <header className="mb-10">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-red-400">
            PLAN YOUR NEXT MOVIE NIGHT
          </p>

          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                My Movie Groups
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
                Bring your friends together, create movie plans,
                and decide what everyone wants to watch.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              <span>🎬</span>
              Movie nights are better together
            </div>
          </div>
        </header>

        {/* Feedback Message */}

        {message && (
          <div
            role="status"
            className={`mb-7 flex items-center gap-3 rounded-xl border p-4 ${
              messageType === "success"
                ? "border-green-500/30 bg-green-500/10 text-green-300"
                : messageType === "error"
                  ? "border-red-500/30 bg-red-500/10 text-red-300"
                  : "border-white/10 bg-[#17161b] text-gray-300"
            }`}
          >
            <span className="font-bold">
              {messageType === "success"
                ? "✓"
                : messageType === "error"
                  ? "!"
                  : "ℹ"}
            </span>

            <p className="flex-1 text-sm">{message}</p>

            <button
              type="button"
              onClick={() => setMessage("")}
              className="text-xl opacity-70 hover:opacity-100"
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        {/* Main Layout */}

        <div className="grid items-start gap-7 lg:grid-cols-[1.05fr_0.95fr]">

          {/* CREATE GROUP */}

          <section className="rounded-2xl border border-white/10 bg-[#141317] p-5 shadow-xl sm:p-7">

            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-2xl">
                🎥
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Create a Group
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Organize your next movie outing.
                </p>
              </div>
            </div>

            <form onSubmit={handleCreateGroup} className="space-y-5">

              <div>
                <label htmlFor="groupName" className={labelClass}>
                  Group name *
                </label>

                <input
                  id="groupName"
                  type="text"
                  placeholder="e.g. Friday Movie Night"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  maxLength={80}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="description" className={labelClass}>
                  Description
                </label>

                <textarea
                  id="description"
                  placeholder="Tell your friends about your movie plan..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  maxLength={500}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label htmlFor="location" className={labelClass}>
                  Cinema or location *
                </label>

                <input
                  id="location"
                  type="text"
                  placeholder="e.g. PVR Cinema, Ludhiana"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  maxLength={150}
                  required
                  className={inputClass}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label htmlFor="movieDate" className={labelClass}>
                    Movie date *
                  </label>

                  <input
                    id="movieDate"
                    type="date"
                    min={minimumDate}
                    value={movieDate}
                    onChange={(e) => setMovieDate(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="budget" className={labelClass}>
                    Budget per person (₹) *
                  </label>

                  <input
                    id="budget"
                    type="number"
                    min="0"
                    step="1"
                    placeholder="e.g. 500"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#ef4050] px-5 py-4 font-semibold text-white shadow-lg shadow-red-900/20 transition-all hover:-translate-y-0.5 hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Please wait..." : "+ Create Movie Group"}
              </button>

            </form>
          </section>

          {/* RIGHT COLUMN */}

          <div className="space-y-7">

            {/* JOIN GROUP */}

            <section className="rounded-2xl border border-white/10 bg-[#141317] p-5 shadow-xl sm:p-7">

              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-2xl">
                  🔑
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    Join a Group
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    Have an invitation code?
                  </p>
                </div>
              </div>

              <form onSubmit={handleJoinGroup} className="space-y-4">

                <label htmlFor="inviteCode" className={labelClass}>
                  Invitation code
                </label>

                <input
                  id="inviteCode"
                  type="text"
                  placeholder="Enter your invitation code"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  required
                  className={`${inputClass} font-mono uppercase tracking-widest`}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-[#ef4050] px-5 py-3.5 font-semibold text-white transition-all hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Please wait..." : "Join Movie Group →"}
                </button>

              </form>
            </section>

            {/* MY GROUPS */}

            <section className="rounded-2xl border border-white/10 bg-[#141317] p-5 shadow-xl sm:p-7">

              <div className="mb-6 flex items-center justify-between gap-3">

                <div>
                  <h2 className="text-xl font-semibold">
                    My Groups
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    {groups.length}{" "}
                    {groups.length === 1 ? "group" : "groups"} created or joined
                  </p>
                </div>

                <button
                  type="button"
                  onClick={loadGroups}
                  disabled={groupsLoading}
                  className="rounded-lg border border-white/10 bg-[#202027] px-4 py-2.5 text-sm transition hover:border-red-500/40 hover:bg-[#29252b] disabled:opacity-50"
                >
                  {groupsLoading ? "Loading..." : "↻ Refresh"}
                </button>

              </div>

              {groupsLoading && groups.length === 0 ? (

                <div className="py-12 text-center text-gray-400">
                  <div className="mb-3 animate-pulse text-4xl">🎬</div>
                  Loading your groups...
                </div>

              ) : groups.length === 0 ? (

                <div className="rounded-xl border border-dashed border-white/10 px-5 py-12 text-center">

                  <div className="mb-4 text-5xl">🍿</div>

                  <h3 className="text-lg font-semibold">
                    No groups yet
                  </h3>

                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-400">
                    Create your first movie group or join your friends
                    using their invitation code.
                  </p>

                </div>

              ) : (

                <div className="space-y-4">

                  {groups.map((group) => {
                    const groupId = group.id ?? group._id;
                    const members = Array.isArray(group.members)
                      ? group.members
                      : [];

                    return (
                      <article
                        key={groupId}
                        className="rounded-xl border border-white/10 bg-[#1b191e] p-5 transition-all hover:border-red-500/40"
                      >

                        <div className="flex items-start gap-3">

                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-2xl">
                            🎞️
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="break-words text-lg font-semibold">
                              {group.name}
                            </h3>

                            <p className="mt-1 break-words text-sm text-gray-400">
                              {group.description ||
                                "No description provided."}
                            </p>
                          </div>

                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2">

                          <div className="rounded-lg bg-[#25232a] p-3">
                            <p className="mb-2 text-xs font-semibold tracking-wider text-gray-500">
                              LOCATION
                            </p>

                            <p className="break-words text-sm text-gray-200">
                              📍 {group.location || "Not specified"}
                            </p>
                          </div>

                          <div className="rounded-lg bg-[#25232a] p-3">
                            <p className="mb-2 text-xs font-semibold tracking-wider text-gray-500">
                              MOVIE DATE
                            </p>

                            <p className="text-sm text-gray-200">
                              📅 {formatDate(group.movieDate)}
                            </p>
                          </div>

                          <div className="rounded-lg bg-[#25232a] p-3">
                            <p className="mb-2 text-xs font-semibold tracking-wider text-gray-500">
                              BUDGET PER PERSON
                            </p>

                            <p className="text-sm text-gray-200">
                              {formatBudget(group.budget)}
                            </p>
                          </div>

                          <div className="rounded-lg bg-[#25232a] p-3">
                            <p className="mb-2 text-xs font-semibold tracking-wider text-gray-500">
                              MEMBERS
                            </p>

                            <p className="text-sm text-gray-200">
                              👥 {members.length || 1}
                            </p>
                          </div>

                        </div>

                        {group.inviteCode && (
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/5 p-4">

                            <div className="min-w-0">
                              <p className="text-xs font-semibold tracking-wider text-gray-400">
                                INVITATION CODE
                              </p>

                              <p className="mt-2 break-all font-mono font-bold tracking-widest text-red-400">
                                {group.inviteCode}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCopyCode(group.inviteCode)}
                              className="shrink-0 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
                            >
                              {copiedCode === group.inviteCode
                                ? "✓ Copied"
                                : "Copy code"}
                            </button>

                          </div>
                        )}

                      </article>
                    );
                  })}

                </div>
              )}

            </section>

          </div>

        </div>

        {/* Footer */}

        <footer className="mt-12 border-t border-white/10 py-7 text-center">
          <p className="text-sm text-gray-500">
            Made for movie lovers. 🎬 Plan together, watch together.
          </p>
        </footer>

      </div>
    </main>
  );
}

export default Groups;
