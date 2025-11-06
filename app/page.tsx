import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import LandingPage from "@/components/landing/landing-page";

export default async function Home() {
  const user = await currentUser();
  
  if (user) {
    redirect("/dashboard");
  }
  
  return <LandingPage />;
}
