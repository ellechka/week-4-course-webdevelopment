import LoginForm from "../components/LoginForm.jsx";
import RegisterForm from "../components/RegisterForm.jsx";
import {useState} from "react";


const Login = () => {
  const [showLogin, setShowLogin] = useState(true);
  return (
    <div className="mx-auto my-[clamp(2rem,8vh,5rem)] grid w-[min(100%_-_2rem,_28rem)] gap-4">
      {showLogin ? <LoginForm /> : <RegisterForm />}

      <button
        className="min-h-11 cursor-pointer rounded-lg border-0 bg-transparent font-[inherit] font-bold text-[#576490] underline decoration-1 underline-offset-[0.2em] hover:text-[#454F73] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[rgb(87_100_144_/_35%)]"
        type="button"
        onClick={() => setShowLogin(!showLogin)}
      >
        {showLogin ? "Create an account" : "Back to login"}
      </button>
    </div>
  );
};

export default Login;
