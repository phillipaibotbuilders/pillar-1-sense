import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import ConnectionFooter from "@/components/ConnectionFooter";
import { 
  useListEnquirySignals, 
  getListEnquirySignalsQueryKey,
  useListJobFlowSignals,
  getListJobFlowSignalsQueryKey,
  useGetSenseSummary,
  getGetSenseSummaryQueryKey
} from "@workspace/api-client-react";

export default function SenseMain() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: enquiries, isLoading: loadingEnquiries } = useListEnquirySignals({ 
    query: { queryKey: getListEnquirySignalsQueryKey() } 
  });
  
  const { data: jobFlows, isLoading: loadingJobs } = useListJobFlowSignals({ 
    query: { queryKey: getListJobFlowSignalsQueryKey() } 
  });

  const { data: summary, isLoading: loadingSummary } = useGetSenseSummary({ 
    query: { queryKey: getGetSenseSummaryQueryKey() } 
  });

  const handleBack = () => {
    toast({
      description: "Returning to your work...",
      duration: 3000,
    });
    setTimeout(() => {
      setLocation("/");
    }, 1000);
  };

  const isLoading = loadingEnquiries || loadingJobs || loadingSummary;

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-[420px] flex flex-col gap-16 animate-in fade-in duration-1000">
        
        <header className="flex flex-col gap-4">
          <h1 className="text-4xl font-light tracking-tight text-foreground/90">
            What's actually happening
          </h1>
          <p className="text-xl text-muted-foreground font-light">
            A clear view of your current activity.
          </p>
        </header>

        <div className="flex flex-col gap-6">
          {/* Card 1 */}
          <div className="p-8 rounded-2xl border border-primary/5 bg-card shadow-[0_0_15px_rgba(var(--primary),0.02)] flex flex-col gap-3">
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground">
              Most enquiries are for <span className="text-foreground font-medium">{summary?.top_enquiry_category || '...'}</span>
            </h3>
            <p className="text-2xl font-light text-foreground/90">
              {isLoading ? (
                <span className="animate-pulse">...</span>
              ) : (
                <>{summary?.top_enquiry_count} out of {summary?.top_enquiry_total} enquiries</>
              )}
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-2xl border border-primary/5 bg-card shadow-[0_0_15px_rgba(var(--primary),0.02)] flex flex-col gap-3">
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground">
              Jobs remain in "{summary?.stalled_stage || '...'}"
            </h3>
            <p className="text-2xl font-light text-foreground/90">
              {isLoading ? (
                <span className="animate-pulse">...</span>
              ) : (
                <>{summary?.stalled_count} jobs currently in this stage</>
              )}
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl border border-primary/5 bg-card shadow-[0_0_15px_rgba(var(--primary),0.02)] flex flex-col gap-3">
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground">
              More work is coming in than being completed
            </h3>
            <p className="text-2xl font-light text-foreground/90">
              {isLoading ? (
                <span className="animate-pulse">...</span>
              ) : (
                <>{summary?.incoming_count} new enquiries vs {summary?.completed_count} completed jobs</>
              )}
            </p>
          </div>
        </div>

        <section className="flex flex-col gap-8 text-center pt-8">
          <p className="text-xl text-foreground/80 font-light italic">
            What does this tell you?
          </p>
          
          <Button 
            onClick={handleBack}
            className="w-full h-14 text-lg font-normal rounded-xl bg-transparent text-foreground border border-border hover:bg-white/5 transition-all duration-300"
          >
            Back to your work
          </Button>
        </section>

        <ConnectionFooter />

      </div>
    </div>
  );
}