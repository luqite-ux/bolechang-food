export function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        {children && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{children}</p>}
      </div>
    </section>
  )
}
