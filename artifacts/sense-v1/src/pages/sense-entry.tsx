import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function SenseEntry() {
  const [, setLocation] = useLocation();
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(false);
  const [checked3, setChecked3] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("sense_entry_done")) {
      setLocation("/sense-main");
    }
  }, [setLocation]);

  const allChecked = checked1 && checked2 && checked3;

  const handleEnter = () => {
    localStorage.setItem("sense_entry_done", "true");
    setLocation("/sense-bridge");
  };

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-[420px] flex flex-col gap-12 animate-in fade-in duration-1000">
        
        <header className="flex flex-col gap-8">
          <h1 className="text-4xl font-light text-foreground/90 tracking-tighter">
            Work Clarity
          </h1>
          
          <div className="flex flex-col gap-2">
            <p className="text-xl text-foreground/80 font-light leading-relaxed">
              This is where patterns in work become visible.
            </p>
            <p className="text-xl text-foreground/80 font-light leading-relaxed">
              It does not change work or trigger actions.
            </p>
            <p className="text-xl text-foreground/80 font-light leading-relaxed">
              It makes patterns and issues visible.
            </p>
          </div>
        </header>

        <section className="flex flex-col gap-6">
          <p className="text-sm text-muted-foreground uppercase tracking-widest">
            Before anything else:
          </p>

          <div className="flex flex-col gap-4">
            <label className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card/30 hover:bg-card/80 transition-colors cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded border-border/50 bg-background/50 text-primary accent-primary checked:border-primary focus:ring-primary/20 transition-all"
                checked={checked1}
                onChange={(e) => setChecked1(e.target.checked)}
              />
              <span className="text-lg font-light text-foreground/90 group-hover:text-foreground transition-colors">Looked at repetition</span>
            </label>

            <label className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card/30 hover:bg-card/80 transition-colors cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded border-border/50 bg-background/50 text-primary accent-primary checked:border-primary focus:ring-primary/20 transition-all"
                checked={checked2}
                onChange={(e) => setChecked2(e.target.checked)}
              />
              <span className="text-lg font-light text-foreground/90 group-hover:text-foreground transition-colors">Noticed where work remains</span>
            </label>

            <label className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card/30 hover:bg-card/80 transition-colors cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded border-border/50 bg-background/50 text-primary accent-primary checked:border-primary focus:ring-primary/20 transition-all"
                checked={checked3}
                onChange={(e) => setChecked3(e.target.checked)}
              />
              <span className="text-lg font-light text-foreground/90 group-hover:text-foreground transition-colors">Saw the imbalance</span>
            </label>
          </div>
        </section>

        <div className="flex flex-col gap-8 pt-4">
          <div className="flex flex-col gap-1 text-muted-foreground font-light text-base">
            <p>This is not analysis.</p>
            <p>This is clarity.</p>
          </div>

          <Button 
            onClick={handleEnter}
            disabled={!allChecked}
            className="w-full h-14 text-lg font-normal rounded-xl bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary-foreground border border-primary/20 hover:border-primary/50 shadow-[0_0_15px_rgba(var(--primary),0.1)] hover:shadow-[0_0_25px_rgba(var(--primary),0.25)] transition-all duration-500 disabled:opacity-30 disabled:hover:bg-primary/10 disabled:hover:text-primary disabled:shadow-none disabled:border-primary/10 disabled:cursor-not-allowed"
          >
            Enter Work Clarity
          </Button>
        </div>

      </div>
    </div>
  );
}