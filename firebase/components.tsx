import { type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useFirebaseAuth } from "./auth-context";

function LoadingState() {
  return (
    <div className="rounded-xl border border-border/70 bg-card/80 p-6 text-sm text-muted-foreground shadow-sm">
      Checking authentication...
    </div>
  );
}

export function SignedIn({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn } = useFirebaseAuth();

  if (!isLoaded || !isSignedIn) {
    return null;
  }

  return <>{children}</>;
}

export function SignedOut({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn } = useFirebaseAuth();

  if (!isLoaded || isSignedIn) {
    return null;
  }

  return <>{children}</>;
}

export function RequireAuth({
  children,
  redirectTo = "/",
}: {
  children: ReactNode;
  redirectTo?: string;
}) {
  const location = useLocation();
  const { isLoaded, isSignedIn } = useFirebaseAuth();

  if (!isLoaded) {
    return <LoadingState />;
  }

  if (!isSignedIn) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  return <>{children}</>;
}
