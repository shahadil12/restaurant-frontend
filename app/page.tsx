"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LoginForm } from "@/src/components/login-form";
import { ShaderRipple } from "@/src/components/shader-ripple";
import { useLoginMutation } from "@/src/api/authApi";

export default function LoginPage() {
  const router = useRouter();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const [login, { isLoading }] = useLoginMutation();

  const handleLogin = async () => {
    setFormError(null);

    try {
      const response = await login({ userName, password }).unwrap();

      localStorage.setItem("access_token", response.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: response.user.id,
          userName: response.user.userName,
          roleName: response.user.roleName,
          regionName: response.user.regionName,
          allowedFeatures: response.user.allowedFeatures,
        })
      );

      router.push("/restaurants");
    } catch (err: any) {
      const message =
        err?.data?.message ??
        err?.error ??
        "Invalid username or password";

      setFormError(message);
    }
  };

  return (
    <div className="min-h-dvh flex items-center justify-center relative px-4">
      <div className="w-full z-10 relative max-w-sm">
        <LoginForm
          username={userName}
          password={password}
          onUsernameChange={setUserName}
          onPasswordChange={setPassword}
          onSubmit={handleLogin}
          loading={isLoading}
          error={formError}
        />
      </div>

      <ShaderRipple className="absolute inset-0 -z-0 pointer-events-none" />
    </div>
  );
}
