import ButtonLink from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-28">
      <div className="container-x">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="display text-[clamp(3rem,12vw,12rem)]">
          Lost in
          <br />
          <span className="text-outline">the edit.</span>
        </h1>
        <p className="mt-8 max-w-md text-mist">The page you are looking for does not exist or has moved.</p>
        <div className="mt-10 flex gap-3">
          <ButtonLink href="/">Back Home</ButtonLink>
          <ButtonLink href="/contact" variant="ghost">Let&apos;s Connect</ButtonLink>
        </div>
      </div>
    </section>
  );
}
