import { redirect } from "next/navigation";
import { currentUser } from "../../lib/auth";
import AuthForm from "../components/AuthForm";
export const metadata = { title: "Röyxatdan ötiş — Regulus", description: "Regulusda bepul ro'yxatdan o'ting va ingliz tilini o'zbek tilida o'rganishni boshlang.", alternates: { canonical: "/register" } };
export default async function P() {
  if (await currentUser().catch(() => null)) redirect("/learn");
  return <AuthForm mode="register" />;
}
