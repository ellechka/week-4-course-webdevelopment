import {useEffect} from "react";
import {Link, Outlet} from "react-router";
import {useUserContext} from "../hooks/contextHooks.js";

const Layout = () => {
  const {user, handleAutoLogin, isLoading} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, [handleAutoLogin]);

  return (
    <div>
      <header>
        <nav className="m-0 flex w-full flex-row content-center justify-center [&_a:hover]:bg-[#454F73 px-1.25 py-3 [&_a]:p-[10px] [&_a]:text-[20px] [&_a]:no-underline [&_a]:transition-all [&_a]:duration-250 [&_a:hover]:cursor-pointer [&_a:hover]:rounded-[10px] bg-[#576490] [&_a:hover]:text-[aliceblue]">
          <ul className="flex list-none gap-40 p-0">
            <li><Link to="/">Home</Link></li>
            {!isLoading && user && (
              <>
                <li><Link to="/profile">Profile</Link></li>
                <li><Link to="/upload">Upload</Link></li>
                <li className="nav-username">{user.username}</li>
                <li><Link to="/logout">Logout</Link></li>
              </>
            )}
            {!isLoading && !user && (
              <li><Link to="/login">Login</Link></li>
            )}
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
