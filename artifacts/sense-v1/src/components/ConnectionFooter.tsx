export default function ConnectionFooter() {
  return (
    <footer className="flex flex-col gap-6 pt-8 border-t border-border/20">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-light text-muted-foreground/70">
          This shows patterns in work.
        </p>
        <p className="text-sm font-light text-muted-foreground/70">
          It does not change work or trigger actions.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xs tracking-widest uppercase text-muted-foreground/40">
          From here
        </p>
        <ul className="flex flex-col gap-2">
          <li className="text-sm font-light text-muted-foreground/60">
            If work needs adjusting → <span className="text-foreground/70">Work Control</span>
          </li>
          <li className="text-sm font-light text-muted-foreground/60">
            If responsibility needs changing → <span className="text-foreground/70">Work Allocation</span>
          </li>
          <li className="text-sm font-light text-muted-foreground/60">
            If time needs adjusting → <span className="text-foreground/70">Time Control</span>
          </li>
          <li className="text-sm font-light text-muted-foreground/60">
            If internal admin is required → <span className="text-foreground/70">Business Admin</span>
          </li>
        </ul>
      </div>
    </footer>
  );
}
