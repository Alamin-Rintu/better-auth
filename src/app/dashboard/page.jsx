import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  console.log(session);
  const user = session?.user;
  if (!user) {
    redirect("/auth/signIn");
    return <p>Please sign in to access the dashboard</p>;
  }
  return (
    <div>
      <h3>This is our dashboard</h3>
    </div>
  );
};

export default DashboardPage;
