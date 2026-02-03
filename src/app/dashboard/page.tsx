"use client";

import { logout } from "@/lib/action";

export default function Dashboard() {
  return (
    <div><h1>DashboardPage</h1>
      <button onClick={() => logout()}>Se déconnecter</button></div>
  )
}
