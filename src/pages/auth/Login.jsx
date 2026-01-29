import { useState } from "react";
import { loginUser } from "../../services/auth.service";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser({ email, password });
    login(res.data);

    navigate(`/${res.data.user.role}`);
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <form className="w-96 space-y-4" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold">Login</h1>
        <input className="input" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button className="btn w-full">Login</button>
      </form>
    </div>
  );
};

export default Login;
