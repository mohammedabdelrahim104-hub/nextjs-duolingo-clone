import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin";
import { AppWrapper } from "./app-wrapper";

const AdminPage = async () => {
  const admin = await isAdmin();

  if (!admin) {
    redirect("/");
  }

  return <AppWrapper />;
};

export default AdminPage;
