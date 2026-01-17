import { useState } from "react";
import { Loader2, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  placeholder: string;
  buttonText: string;
  type: "caption" | "hashtag" | "trends";
}

const FeatureCard = ({ title, description, icon: Icon, placeholder, buttonText, type }: FeatureCardProps) => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!input.trim()) return;
    
    setIsLoading(true);
    setOutput("");
    
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-content`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ input: input.trim(), type }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate content");
      }

      const data = await response.json();
      setOutput(data.content);
    } catch (error) {
      console.error("Error generating content:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate content",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl p-8 hover-lift animate-slide-up">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-2xl">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-foreground">{title}</h3>
          <p className="text-sm text-foreground/60">{description}</p>
        </div>
      </div>

      <div className="space-y-4">
        <Input
          placeholder={placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="glass-input h-12 rounded-xl"
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
        />
        
        <Button
          onClick={handleGenerate}
          disabled={isLoading || !input.trim()}
          className="w-full btn-gradient rounded-xl h-12 text-base"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            buttonText
          )}
        </Button>

        {output && (
          <div className="mt-6 animate-scale-in">
            <Textarea
              value={output}
              readOnly
              className="glass-input rounded-xl min-h-[150px] resize-none"
              placeholder="Generated content will appear here..."
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FeatureCard;
