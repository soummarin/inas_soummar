import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { Toaster } from "sonner";
import { useEffect } from "react";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { ThemeProvider, useTheme } from "@/components/portfolio/ThemeProvider";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md">
        {/* 404 in serif — lab notebook style */}
        <p className="label-mono text-primary mb-4">error · page not found</p>
        <h1
          className="text-[8rem] leading-none font-display text-foreground/10 select-none"
          aria-hidden="true"
        >
          404
        </h1>
        <h2 className="mt-4 font-display text-3xl text-foreground">Page not found.</h2>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition focus-ring"
          >
            ← Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    // Error logged to console
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md">
        <p className="label-mono text-primary mb-4">error · something went wrong</p>
        <h1 className="font-display text-3xl text-foreground">This page didn&apos;t load.</h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          Something went wrong. Try refreshing or head back home.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition focus-ring"
          >
            Try again →
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition focus-ring"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootInner() {
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased">
      <Toaster theme={theme} position="bottom-right" />
      <Nav />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RootInner />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
