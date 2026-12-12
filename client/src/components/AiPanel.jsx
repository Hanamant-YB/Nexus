
import { useState } from "react";
import {
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ListChecks,
  Gauge,
} from "lucide-react";
import toast from "react-hot-toast";

const AiPanel = ({ projectId, onTaskCreated, createAiTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!title.trim() || loading) return;

    setLoading(true);
    setError("");
    setCreated(null);

    try {
      const task = await createAiTask(
        title.trim(),
        description.trim(),
        projectId
      );

      setCreated(task);
      toast.success("AI task created successfully");

      setTitle("");
      setDescription("");

      if (onTaskCreated) onTaskCreated(task);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "AI generation failed"
      );

      toast.error("AI generation failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 shrink-0 rounded-xl
                        bg-primary/10 flex items-center justify-center">
          <Sparkles size={21} className="text-primary" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">
            AI task decomposer
          </h3>

          <p className="text-xs text-muted mt-1 leading-relaxed">
            Turn an idea into a structured, actionable task.
          </p>
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-primary/5 border border-primary/15
                      rounded-lg p-3">
        <p className="text-xs text-secondary leading-relaxed">
          AI creates a new task with suggested subtasks,
          relevant tags and a difficulty rating.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleGenerate} className="space-y-4">
        <div>
          <label
            htmlFor="ai-task-title"
            className="block text-xs font-medium text-secondary mb-2"
          >
            Task title
            <span className="text-danger ml-1">*</span>
          </label>

          <input
            id="ai-task-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Build authentication"
            required
            disabled={loading}
            className="w-full bg-background border border-border
                       rounded-lg px-3 py-3 text-sm text-foreground
                       placeholder:text-muted outline-none
                       focus:border-primary focus:ring-2
                       focus:ring-primary/10 transition"
          />
        </div>

        <div>
          <label
            htmlFor="ai-task-description"
            className="block text-xs font-medium text-secondary mb-2"
          >
            Description
            <span className="text-muted font-normal ml-2">
              Optional
            </span>
          </label>

          <textarea
            id="ai-task-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide context for better AI results..."
            rows={4}
            disabled={loading}
            className="w-full bg-background border border-border
                       rounded-lg px-3 py-3 text-sm text-foreground
                       placeholder:text-muted outline-none resize-none
                       focus:border-primary focus:ring-2
                       focus:ring-primary/10 transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="w-full flex items-center justify-center gap-2
                     bg-primary hover:bg-primary-hover text-white
                     rounded-lg py-3 text-sm font-medium transition
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating task...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Generate with AI
            </>
          )}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 bg-danger/5
                     border border-danger/20 rounded-lg p-3"
        >
          <AlertCircle size={16} className="text-danger shrink-0" />

          <p className="text-xs text-danger leading-relaxed">
            {error}
          </p>
        </div>
      )}

      {/* Generated task */}
      {created && (
        <div className="bg-surface border border-border rounded-xl p-4">
          <div className="flex items-center gap-2 text-success mb-3">
            <CheckCircle2 size={16} />

            <span className="text-xs font-medium">
              Task created successfully
            </span>
          </div>

          <h4 className="text-sm font-medium text-foreground mb-3">
            {created.title}
          </h4>

          {created.aiTags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {created.aiTags.map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className="text-xs bg-primary/10 text-primary
                             px-2 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-3 border-t border-border pt-3">
            <div className="flex items-center gap-2 text-xs text-secondary">
              <Gauge size={15} className="text-muted" />
              Difficulty

              <span className="ml-auto font-medium text-foreground">
                {created.difficultyRating != null
                  ? `${created.difficultyRating}/5`
                  : "Unavailable"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-secondary">
              <ListChecks size={15} className="text-muted" />
              Generated subtasks

              <span className="ml-auto font-medium text-foreground">
                {created.subTasks?.length ?? 0}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AiPanel;
