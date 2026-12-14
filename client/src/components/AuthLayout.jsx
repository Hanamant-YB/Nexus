
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Layers3,
  Sparkles,
  ArrowLeft,
  ArrowUpRight,
  CircleCheck,
  Circle,
  Users,
  LayoutDashboard,
  ListTodo,
} from "lucide-react";
import PageWrapper from "./PageWrapper";

const previewTasks = [
  { title: "Design system", done: true },
  { title: "Backend integration", done: true },
  { title: "Dashboard development", done: true },
  { title: "Launch preparation", done: false },
];

const ProductPreview = () => (
  <div className="relative w-full max-w-sm mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{ y: -3 }}
      className="bg-surface/90 backdrop-blur-xl
        border border-white/10 rounded-2xl
        p-4 shadow-2xl"
    >
      {/* Project header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/15
            flex items-center justify-center">
            <LayoutDashboard
              size={18}
              className="text-primary"
            />
          </div>

          <div>
            <p className="text-sm font-semibold">
              Product launch
            </p>

            <p className="text-xs text-muted mt-0.5">
              Project overview
            </p>
          </div>
        </div>

        <ArrowUpRight size={16} className="text-muted" />
      </div>

      {/* Progress */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <p className="text-xs text-muted mb-1">
            Project progress
          </p>

          <p className="text-2xl font-semibold">
            75%
          </p>
        </div>

        <span className="text-xs text-success
          bg-success/10 rounded-md px-2 py-1">
          On track
        </span>
      </div>

      <div className="h-1.5 rounded-full bg-surface-hover
        overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "75%" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-full rounded-full bg-primary"
        />
      </div>

      {/* Task preview */}
      <div className="space-y-1.5">
        {previewTasks.map((task, index) => (
          <motion.div
            key={task.title}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.4 + index * 0.1,
            }}
            className="flex items-center gap-2.5
              border border-border rounded-lg
              px-3 py-2"
          >
            {task.done ? (
              <CircleCheck
                size={15}
                className="text-success shrink-0"
              />
            ) : (
              <Circle
                size={15}
                className="text-muted shrink-0"
              />
            )}

            <span className="text-xs text-secondary">
              {task.title}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Collaborators */}
      <div className="flex items-center justify-between
        mt-3 pt-3 border-t border-border">

        <div className="flex -space-x-2">
          {["A", "S", "R"].map((initial, index) => (
            <div
              key={initial}
              className={`w-6 h-6 rounded-full
                border-2 border-surface flex
                items-center justify-center
                text-[10px] font-medium
                ${
                  [
                    "bg-violet-600",
                    "bg-blue-600",
                    "bg-emerald-600",
                  ][index]
                }`}
            >
              {initial}
            </div>
          ))}
        </div>

        <span className="flex items-center gap-1.5
          text-xs text-muted">
          <Users size={13} />
          3 collaborators
        </span>
      </div>
    </motion.div>

    {/* Compact AI feature card */}
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.4 }}
      whileHover={{ y: -2 }}
      className="mt-3 bg-[#211832]
        border border-primary/30 rounded-xl
        p-3 shadow-xl"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg
          bg-primary/20 flex items-center
          justify-center shrink-0">
          <Sparkles
            size={16}
            className="text-primary"
          />
        </div>

        <div>
          <p className="text-xs font-medium text-foreground">
            AI task planning
          </p>

          <p className="text-[11px] text-muted mt-0.5">
            Turn ideas into actionable steps
          </p>
        </div>
      </div>
    </motion.div>
  </div>
);

const AuthLayout = ({
  title,
  subtitle,
  children,
  footer,
}) => {
  return (
    <PageWrapper>
      <div className="min-h-dvh bg-background
        text-foreground grid lg:grid-cols-2">

        {/* Left: Product showcase */}
        <aside className="hidden lg:flex relative
          overflow-hidden border-r border-border
          flex-col p-6 xl:px-10 xl:py-6
          bg-[#100d17]">

          {/* Gradient background */}
          <div className="absolute inset-0 pointer-events-none
            bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.16),transparent_65%)]"
          />

          {/* Grid background */}
          <div className="absolute inset-0 pointer-events-none
            opacity-[0.04]
            bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
            bg-[size:40px_40px]"
          />

          {/* Brand */}
          <Link
            to="/"
            className="relative flex items-center
              gap-2.5 w-fit shrink-0"
          >
            <div className="w-9 h-9 bg-primary
              rounded-xl flex items-center
              justify-center">
              <Layers3
                size={21}
                className="text-white"
              />
            </div>

            <span className="text-lg font-semibold
              tracking-tight">
              Nexus AI
            </span>
          </Link>

          {/* Centered showcase content */}
          <div className="relative flex-1 flex flex-col
            justify-center py-4">

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-sm mx-auto mb-5"
            >
              <div className="inline-flex items-center gap-2
                text-[11px] text-primary bg-primary/10
                border border-primary/20 rounded-full
                px-3 py-1 mb-3">
                <Sparkles size={12} />
                Your intelligent workspace
              </div>

              <h1 className="text-3xl xl:text-4xl
                font-semibold tracking-tight leading-tight">
                Great work starts with{" "}
                <span className="text-primary">
                  clarity.
                </span>
              </h1>

              <p className="text-sm text-secondary
                leading-relaxed mt-3">
                Plan smarter, collaborate better, and turn
                complex ideas into meaningful progress.
              </p>
            </motion.div>

            <ProductPreview />
          </div>

          {/* Left footer */}
          <div className="relative flex items-center
            gap-2 text-xs text-muted shrink-0">
            <ListTodo size={14} />
            One workspace. Better teamwork.
          </div>
        </aside>

        {/* Right: Authentication section */}
        <main className="relative flex flex-col
          min-h-dvh px-6 sm:px-12 py-5 min-w-0">

          {/* Navigation */}
          <div className="flex items-center
            justify-between shrink-0">

            <Link
              to="/"
              className="flex items-center gap-2 lg:hidden"
            >
              <div className="w-9 h-9 rounded-lg
                bg-primary flex items-center
                justify-center">
                <Layers3 size={20} />
              </div>

              <span className="font-semibold">
                Nexus AI
              </span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-2
                text-xs text-muted hover:text-foreground
                transition ml-auto"
            >
              <ArrowLeft size={15} />
              Back to home
            </Link>
          </div>

          {/* Centered authentication form */}
          <div className="flex-1 flex items-center
            justify-center py-5">

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-sm"
            >
              <div className="mb-5">
                <h2 className="text-3xl font-semibold
                  tracking-tight">
                  {title}
                </h2>

                <p className="text-sm text-muted
                  leading-relaxed mt-2">
                  {subtitle}
                </p>
              </div>

              {children}

              <div className="mt-5 text-center
                text-sm text-muted">
                {footer}
              </div>
            </motion.div>
          </div>

          {/* Right footer */}
          <footer className="text-center text-xs
            text-muted shrink-0">
            © {new Date().getFullYear()} Nexus AI
          </footer>
        </main>
      </div>
    </PageWrapper>
  );
};

export default AuthLayout;
