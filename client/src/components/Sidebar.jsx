import {useNavigate, useLocation} from "react-router-dom"
import useAuthStore from "../store/authStore"

const Sidebar =({projects = [] })=>{
    const navigate = useNavigate();
    const location = useLocation()
    const {user,logout} = useAuthStore();


    const handleLogout =()=>{
        logout();
        navigate("/login");
    };

    return(
        <aside className="w-56 min-h-screen bg-gray-900 border-r border-gray-800 flex flex-col">
            {/* Logo */}
            <div className="flex items-center gap-2 px-5 py-5 border-b border-gray-800">
                <div className="w-6 h-6 bg-indigo-600 rounded-full" />
                <span className="text-white font-semibold text-sm">Nexus AI</span>
            </div>

            {/** Nav */}

            <nav  className="flex-1 px-3 py-4 flex flex-col gap-1">
                <button
                    onClick={()=> navigate("/dashboard")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${location.pathname === "/dashboard"
                        ? "bg-indigo-600 text-white"
                        :   "text-gray-400 hover:text-white hover:bg-gray-800"
                    }`}
                >
                    Dashboard
                </button>
                <button
                        onClick={() => navigate("/my-tasks")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                            location.pathname === "/my-tasks"
                            ? "bg-indigo-600 text-white"
                            : "text-gray-400 hover:text-white hover:bg-gray-800"
                        }`}
                        >
                        My Tasks
                </button>

                {/* Project list*/}
                {projects.length > 0 && (
                    <div className="mt-4">
                        <p className="text-xs text-gray-600 px-3 mb-2 uppercase tracking-wider">
                            Projects
                        </p>
                        {projects.map((p)=>(
                            <button
                                key={p._id}
                                onClick={()=> navigate(`/board/${p._id}`)}
                                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition truncate ${
                                    location.pathname === `/board/${p._id}`
                                    ? "bg-gray-800 text-white"
                                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                                }`}
                            >
                                {p.name}
                            </button>
                        ))}
                     </div>   
                )}
            </nav>

            {/* User footer */}
            <div className="px-4 py-4 border-t border-gray-800">
                <p className="text-xs text-gray-400 mb-1 truncate">{user?.name}</p>
                <button
                    onClick={handleLogout}
                    className="text-xs text-gray-600 hover:text-gray-400 transition"
                    >
                    Log out
                </button>
            </div>
    </aside>
    );
};

export default Sidebar;
