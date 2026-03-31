function PageLoader(): JSX.Element {
  return (
    <div className="content-shell">
      <div className="glass-panel flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-4">
          <div className="h-3 w-3 animate-bounce rounded-full bg-accent" />
          <div className="h-3 w-3 animate-bounce rounded-full bg-accent [animation-delay:160ms]" />
          <div className="h-3 w-3 animate-bounce rounded-full bg-accent [animation-delay:320ms]" />
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
