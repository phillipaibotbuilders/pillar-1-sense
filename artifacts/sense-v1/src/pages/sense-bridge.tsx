import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import ConnectionFooter from "@/components/ConnectionFooter";

export default function SenseBridge() {
  const [, setLocation] = useLocation();

  const handleReturn = () => {
    setLocation("/sense-main");
  };

  const handleControl = () => {
    alert("CONTROL is where you manage your work");
  };

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-[420px] flex flex-col gap-16 animate-in fade-in duration-1000">
        
        <header className="flex flex-col gap-2 opacity-60">
          <p className="text-sm tracking-[0.2em] uppercase">Work Clarity — Completion Bridge</p>
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="text-4xl font-light tracking-tight text-foreground/90">
            Now you can see it
          </h2>
          <p className="text-xl text-muted-foreground font-light">
            What was unclear is now visible.
          </p>
        </section>

        <section className="flex flex-col gap-2 text-lg text-foreground/80 font-light leading-relaxed">
          <p>You've seen how work is actually flowing.</p>
          <p>Not assumed. Not remembered. Visible.</p>
        </section>

        <section className="p-8 rounded-2xl border border-primary/10 bg-primary/5 shadow-[inset_0_0_20px_rgba(var(--primary),0.02)] flex flex-col gap-6">
          <p className="text-xs tracking-widest uppercase text-primary/60">
            A pattern, now clear
          </p>
          <div className="flex flex-col gap-4 text-lg font-light text-foreground/90 leading-relaxed">
            <p>Work is entering faster than it is moving forward.</p>
            <p>Some jobs are not progressing beyond their current stage.</p>
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-lg font-light text-foreground/70">
            <p>What happens next is not a system decision.</p>
            <p className="text-foreground text-xl">It's yours.</p>
          </div>

          <div className="flex flex-col gap-2 text-lg font-light text-muted-foreground">
            <p>You can leave things as they are.</p>
            <p>Or change how work moves.</p>
            <p className="pt-4 text-foreground/60">Nothing here decides that for you.</p>
          </div>
        </section>

        <div className="flex flex-col gap-4 pt-8 border-t border-border/30">
          <Button 
            onClick={handleReturn}
            className="w-full h-14 text-lg font-normal rounded-xl bg-transparent text-foreground border border-border hover:bg-white/5 transition-all duration-300"
          >
            Back to your work
          </Button>
          <Button 
            onClick={handleControl}
            variant="ghost"
            className="w-full h-14 text-lg font-normal rounded-xl text-muted-foreground hover:text-foreground transition-all duration-300"
          >
            Open CONTROL
          </Button>
        </div>

        <ConnectionFooter />

      </div>
    </div>
  );
}