import {useUserContext} from "../hooks/contextHooks.js";

const Profile = () => {
  const {user, isLoading} = useUserContext();

  if (isLoading || !user) {
    return (
      <section className="my-[clamp(2rem,8vh,5rem)] mx-auto w-[min(100%-2rem,40rem)] rounded-2xl border border-[#d7d4e8] bg-white p-[clamp(1.5rem,5vw,2.5rem)] text-center text-[#474977] shadow-[0_12px_32px_rgb(69_79_115_/12%)]">
        <p>Loading profile...</p>
      </section>
    );
  }

  const profile = user.user ?? user.data ?? user;
  const username = profile.username || profile.name || "Username unavailable";

  return (
    <section className="my-[clamp(2rem,8vh,5rem)] mx-auto w-[min(100%-2rem,40rem)] rounded-2xl border border-[#d7d4e8] bg-white p-[clamp(1.5rem,5vw,2.5rem)] shadow-[0_12px_32px_rgb(69_79_115_/12%)]">
      <p className="mt-0 mb-2 text-center text-[0.9rem] font-bold tracking-[0.08em] text-[#576490] uppercase">Your account</p>
      <h1 className="mt-0 mb-7 text-center text-[clamp(1.75rem,6vw,2.5rem)] text-[#5b1c37] [wrap-anywhere]">{username}</h1>
      <dl className="m-0 grid gap-3">
        <div className="grid grid-cols-[minmax(7rem,1fr)_2fr] gap-4 rounded-lg bg-[#f5f4fa] p-[0.9rem_1rem] max-[480px]:grid-cols-1 max-[480px]:gap-[0.35rem]">
          <dt className="font-bold text-[#576490]">Username</dt>
          <dd className="m-0 text-[#292a40] [wrap-anywhere]">{username}</dd>
        </div>
        {profile.email && (
          <div className="grid grid-cols-[minmax(7rem,1fr)_2fr] gap-4 rounded-lg bg-[#f5f4fa] p-[0.9rem_1rem] max-[480px]:grid-cols-1 max-[480px]:gap-[0.35rem]">
            <dt className="font-bold text-[#576490]">Email</dt>
            <dd className="m-0 text-[#292a40] [wrap-anywhere]">{profile.email}</dd>
          </div>
        )}
      </dl>
    </section>
  );
};

export default Profile;
