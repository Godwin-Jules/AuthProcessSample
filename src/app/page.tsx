"use client";

import { useActionState } from "react";
import { login } from "../lib/action";

export default function Home() {
  const [state, loginAction] = useActionState(login, undefined);

  return <div>
    <h1>Login Form</h1>
    <div>
      <form action={loginAction}>
        <div>
          <input type="email" placeholder="Email" name="email" id="email" />
        </div>
        {state?.errors?.email && (<p>{state.errors.email}</p>)}
        <div>
          <input type="password" placeholder="Password" name="password" id="password" />
        </div>
        {state?.errors?.password && (<p>{state.errors.password}</p>)}
        <button type="submit" >Login</button>
      </form>
    </div>
  </div>
}
