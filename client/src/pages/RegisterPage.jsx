import{useState} from 'react';
import { useNavigate,Link } from 'react-router-dom';
import api from"../api/axios";
import useAuthStore from"../store/authStore";
import toast from "react-hot-toast";
import PageWrapper from "../components/PageWrapper";

const RegisterPage =()=>{
    const navigate = useNavigate();
    const{login} = useAuthStore();

    const [form, setForm] = useState({
        name:"",
        email:"",
        password:""
    });
    const[error, setError] = useState("");
    const[loading, setLoading] = useState(false); 

    const handleChange = (e) =>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };
    const handleSubmit = async(e)=>{
        e.preventDefault();
        setError("");
        setLoading(true);

        try{
            //Register the user
            await api.post("/auth/register",form);
            //imediatly log them in 
            const loginRes = await api.post("/auth/login",{
                email:form.email,
                password:form.password
            });
            //save token+user in authStore
            const{token,user} = loginRes.data;
            login(token,user);

            //go to dashboard
            toast.success("Account created!");
            navigate("/dashboard");
        }catch(err){
            const msg = err.response?.data?.message || "Registration failed";
            setError(msg);
            toast.error(msg);
        }finally{
            setLoading(false);
        }
    };

    return(
      <PageWrapper>
        <div className="min-h-screen bg-gray-950 text-white flex flex-col">
        <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
             {/* Logo */}
                 <div className="flex items-center gap-2 justify-center mb-8">
                    <div className="w-7 h-7 bg-indigo-600 rounded-full" />
                    <span className="text-white text-lg font-semibold">Nexus AI</span>
                </div>
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <h2 className="text-white text-2xl font-semibold mb-1">
            Create your account
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Already have one?{" "}
            <Link to="/login" className="text-indigo-400 hover:underline">
              Log in
            </Link>
          </p>

          {error && (
            <div className="bg-red-950 border border-red-800 text-red-400 text-sm px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Name</label>
              <input
                name="name"
                type="text"
                placeholder="Arjun Kumar"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Email</label>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-1 block">Password</label>
              <input
                name="password"
                type="password"
                placeholder="Min 6 characters"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg py-3 text-sm font-medium transition mt-2"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
      </div>
    </div>
    </div>
    </PageWrapper>    
  );
};

export default RegisterPage;