"use client";
import { signOut, useSession } from "@/lib/auth-client";
import { Link, Button } from "@heroui/react";

const Navbar = () => {
  const { data, isPending } = useSession();
  if (isPending) {
    return <div>Loading....</div>;
  }
  console.log("data form navbar", data);
  const user = data?.user;
  return (
    <div>
      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
        <header className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Link href="/">
              <p className="font-bold">ACME</p>
            </Link>
          </div>
          <ul className="flex items-center gap-4">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/dashboard">DashBoard</Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
          </ul>
          <div>
            {user ? (
              <>
                <p>Welcome! {user.name} </p>
                <Button onClick={() => signOut()} variant="secondary">
                  Sign Out
                </Button>
              </>
            ) : (
              <Link href="/auth/signIn">Sign In</Link>
            )}
          </div>
        </header>
      </nav>
    </div>
  );
};

export default Navbar;
