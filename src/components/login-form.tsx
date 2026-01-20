import { cn } from "@/src/lib/utils";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Label } from "@radix-ui/react-label";
import { Input } from "./ui/input";

type LoginFormProps = {
  username: string;
  password: string;
  onUsernameChange: (v: string) => void;
  onPasswordChange: (v: string) => void;
  onSubmit: () => void;
  loading?: boolean;
  error?: string | null;
};

export function LoginForm({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
  loading = false,
  error,
  className,
  ...props
}: LoginFormProps & React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="bg-white border-zinc-200">
        <CardHeader>
          <CardTitle className="text-2xl font-medium tracking-tight">
            Login to your account
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Enter credentials below to login to your account
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!loading) onSubmit();
            }}
          >
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => onUsernameChange(e.target.value)}
                  placeholder="m@example.com"
                  required
                  disabled={loading}
                  className="rounded-[0.75rem] border-zinc-200 transition
                             focus-visible:ring-2 focus-visible:ring-zinc-900
                             focus-visible:ring-offset-2 hover:border-zinc-400"
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder="123"
                  required
                  disabled={loading}
                  className="rounded-[0.75rem] border-zinc-200 transition
                             focus-visible:ring-2 focus-visible:ring-zinc-900
                             focus-visible:ring-offset-2 hover:border-zinc-200"
                />
              </div>

              {error && (
                <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-zinc-900 text-white hover:bg-zinc-800 rounded-[0.75rem]"
              >
                {loading ? "Logging in…" : "Login"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
