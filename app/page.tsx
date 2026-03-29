"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    data: session,
    isPending, //loading state
    error, //error object
    refetch, //refetch the session
  } = authClient.useSession();

  const signOut = async () => {
    await authClient.signOut();
  };
  if (session) {
    return (
      <div className="flex flex-1 items-center flex-col">
        <h2>you're signed in: {session.user.name}</h2>
        <Button onClick={signOut}>Sign Out</Button>
      </div>
    );
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-slate-50 font-sans dark:bg-black">
      <h1 className="text-3xl">Welcome to OnePlace.AI</h1>
    </div>
  );
}
