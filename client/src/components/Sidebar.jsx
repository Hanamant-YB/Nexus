
import { useNavigate, useLocation } from "react-router-dom";
import {
    Layers,
    LayoutDashboard,
    ListTodo,
    Folder,
    LogOut
} from "lucide-react";
import useAuthStore from "../store/authStore";

const projectColors = [
    "text-violet-400",
    "text-blue-400",
    "text-emerald-400",
    "text-amber-400",
    "text-pink-400"
];

const Sidebar = ({ projects = [] }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const navItems = [
        {
            label: "Overview",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            label: "My Tasks",
            path: "/my-tasks",
            icon: ListTodo
        }
    ];

    return (
        <aside className="w-60 shrink-0 min-h-screen bg-sidebar border-r border-border flex flex-col">

            {/* Brand */}
            <div className="flex items-center gap-3 px-5 py-6">
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                    <Layers size={21} className="text-white" />
                </div>

                <div>
                    <h1 className="text-foreground text-sm font-semibold">
                        Nexus AI
                    </h1>
                    <p className="text-muted text-xs mt-0.5">
                        Workspace
                    </p>
                </div>
            </div>

            <div className="mx-4 border-b border-border" />

            {/* Navigation */}
            <nav className="flex-1 px-3 py-5">

                <p className="px-3 mb-3 text-[10px] font-semibold tracking-widest text-muted uppercase">
                    Workspace
                </p>

                <div className="flex flex-col gap-1">
                    {navItems.map(({ label, path, icon: Icon }) => {
                        const isActive = location.pathname === path;

                        return (
                            <button
                                key={path}
                                onClick={() => navigate(path)}
                                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-primary/10 text-violet-300"
                                        : "text-secondary hover:bg-surface-hover hover:text-foreground"
                                }`}
                            >
                                <Icon size={17} strokeWidth={1.8} />
                                <span>{label}</span>

                                {isActive && (
                                    <span className="ml-auto w-0.5 h-4 bg-primary rounded-full" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Projects */}
                <div className="mt-8">
                    <div className="flex items-center justify-between px-3 mb-3">
                        <p className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                            Your projects
                        </p>

                        <span className="text-xs text-muted">
                            {projects.length}
                        </span>
                    </div>

                    <div className="flex flex-col gap-1">
                        {projects.map((project, index) => {
                            const path = `/board/${project._id}`;
                            const isActive = location.pathname === path;

                            return (
                                <button
                                    key={project._id}
                                    onClick={() => navigate(path)}
                                    className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm transition-colors ${
                                        isActive
                                            ? "bg-surface-hover text-foreground"
                                            : "text-secondary hover:bg-surface-hover hover:text-foreground"
                                    }`}
                                >
                                    <Folder
                                        size={16}
                                        strokeWidth={1.8}
                                        className={`shrink-0 ${
                                            projectColors[index % projectColors.length]
                                        }`}
                                    />

                                    <span className="truncate">
                                        {project.name}
                                    </span>
                                </button>
                            );
                        })}

                        {projects.length === 0 && (
                            <p className="px-3 py-2 text-xs text-muted">
                                No projects yet
                            </p>
                        )}
                    </div>
                </div>
            </nav>

            {/* User profile */}
            <div className="p-4 border-t border-border">
                <div className="flex items-center gap-3">

                    <div className="w-9 h-9 shrink-0 rounded-full bg-primary/15 text-violet-300 flex items-center justify-center text-sm font-semibold">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                            {user?.name || "User"}
                        </p>
                        <p className="text-xs text-muted mt-0.5">
                            My workspace
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        title="Log out"
                        aria-label="Log out"
                        className="p-2 rounded-lg text-muted hover:text-danger hover:bg-danger/10 transition-colors"
                    >
                        <LogOut size={17} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
