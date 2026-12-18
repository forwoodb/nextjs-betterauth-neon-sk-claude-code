import { getSession } from "@/lib/session";
import Navbar from "./Navbar";

const Header = async () => {
  const session = await getSession();

  return (
    <div>
      <Navbar user={session?.user} />
      {session && <p>Hello {session.user.name}</p>}
    </div>
  );
};

export default Header;
