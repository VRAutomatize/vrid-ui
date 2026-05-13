import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Início",
  description: "Redirecionamento para entrar na VR Cloud.",
};

export default function Home() {
  redirect("/login");
}
