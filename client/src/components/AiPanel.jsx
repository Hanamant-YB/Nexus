import { useState } from "react";
import toast from "react-hot-toast";

const AiPanel = ({ projectId, onTaskCreated, createAiTask }) => {
  const [title, setTitle]           = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");
  const [created, setCreated]       = useState(null);

  const handleGenerate = async () => {  
    if (!title.trim()) return;
    setLoading(true);
    setError("");
    setCreated(null);

    try {
      const task = await createAiTask(title, description, projectId);
      setCreated(task);
      toast.success("AI task created!");
      setTitle("");
      setDescription("");
      if (onTaskCreated) onTaskCreated(task);
    } catch (err) {
      setError(err.response?.data?.message || "AI generation failed");
      toast.error("AI generation failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-indigo-900 rounded-2xl p-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-5 h-5 bg-indigo-600 rounded-full" />
        <h3 className="text-white text-sm font-semibold">AI task decomposer</h3>
      </div>

      {/* Input */}
      <div className="flex flex-col gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder='Task title e.g. "Build login page"'
          className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description..."
          rows={2}
          className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 resize-none"
        />
        <button
          onClick={handleGenerate}
          disabled={loading || !title.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg py-3 text-sm font-medium transition"
        >
          {loading ? "AI is thinking..." : "Generate with AI"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-400 text-xs mt-3">{error}</p>
      )}

      {/* Success — show what AI created */}
      {created && (
        <div className="mt-4 bg-gray-800 rounded-xl p-4">
          <p className="text-green-400 text-xs font-medium mb-2">
            Task created
          </p>
          <p className="text-white text-sm font-medium mb-2">
            {created.title}
          </p>
          <div className="flex flex-wrap gap-1 mb-2">
            {created.aiTags?.map((tag) => (
              <span key={tag} className="text-xs bg-indigo-950 text-indigo-400 px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500">
            Difficulty {created.difficultyRating}/5 ·{" "}
            {created.subTasks?.length} sub-tasks generated
          </p>
        </div>
      )}
    </div>
  );
};

export default AiPanel;