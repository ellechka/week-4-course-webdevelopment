import useForm from "../hooks/formHooks.js";
import {useUser} from "../hooks/apiHooks.js";

const RegisterForm = () => {
  const {postUser} = useUser();

  const initValues = {
    username: "",
    email: "",
    password: "",
  };

  const doRegister = async (formInputs) => {
    try {
      const result = await postUser(formInputs);
      console.log(result);
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doRegister, initValues);

  return (
    <section className="rounded-2xl border border-[#d7d4e8] bg-white p-[clamp(1.5rem,5vw,2.25rem)] shadow-[0_12px_32px_rgb(69_79_115_/_12%)]" aria-labelledby="register-title">
      <h1 className="mb-6 mt-0 text-center text-[1.75rem] text-[#5b1c37]" id="register-title">Register</h1>
      <form className="grid gap-[1.1rem] [&>div]:grid [&>div]:gap-[0.45rem] [&_label]:text-[0.95rem] [&_label]:font-bold [&_label]:text-[#474977]" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="register-username">Username</label>
          <input
            className="min-h-11 w-full rounded-lg border border-[#bbb8cf] bg-white px-[0.8rem] py-[0.65rem] text-[#292a40] focus-visible:border-[#576490] focus-visible:outline-3 focus-visible:outline-[rgb(87_100_144_/_20%)]"
            id="register-username"
            name="username"
            type="text"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>

        <div>
          <label htmlFor="register-email">Email</label>
          <input
            className="min-h-11 w-full rounded-lg border border-[#bbb8cf] bg-white px-[0.8rem] py-[0.65rem] text-[#292a40] focus-visible:border-[#576490] focus-visible:outline-3 focus-visible:outline-[rgb(87_100_144_/_20%)]"
            id="register-email"
            name="email"
            type="email"
            onChange={handleInputChange}
            autoComplete="email"
          />
        </div>

        <div>
          <label htmlFor="register-password">Password</label>
          <input
            className="min-h-11 w-full rounded-lg border border-[#bbb8cf] bg-white px-[0.8rem] py-[0.65rem] text-[#292a40] focus-visible:border-[#576490] focus-visible:outline-3 focus-visible:outline-[rgb(87_100_144_/_20%)]"
            id="register-password"
            name="password"
            type="password"
            onChange={handleInputChange}
            autoComplete="new-password"
          />
        </div>

        <button className="mt-1 min-h-11 cursor-pointer rounded-lg border-0 bg-[#576490] font-[inherit] font-bold text-white transition-colors duration-200 hover:bg-[#454f73] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[rgb(87_100_144_/_35%)]" type="submit">Register</button>
      </form>
    </section>
  );
};

export default RegisterForm;
