import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-primary">404</p>
      <h1 className="display mt-4 text-5xl">This page never made it to production.</h1>
      <p className="mt-4 max-w-md text-muted">
        The URL may be old, or someone guessed. The rest of the site still converts.
      </p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Get help
        </ButtonLink>
      </div>
    </div>
  );
}
