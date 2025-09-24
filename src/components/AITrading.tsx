import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Sparkles, Send } from "lucide-react";
import { useState } from "react";
import aiAssistant from "@/assets/ai-assistant.jpg";

const AITrading = () => {
  const [userQuery, setUserQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAIQuery = async () => {
    if (!userQuery.trim()) return;
    
    setIsLoading(true);
    // Mock AI response
    setTimeout(() => {
      setAiResponse(`Based on current market analysis:
      
📈 **Recommendation**: BUY ETH/USDT
      
• Entry Price: $2,245.67
• Target: $2,450 (+9.1%)
• Stop Loss: $2,180 (-2.9%)
• Risk/Reward: 1:3.1
      
**Reasoning**: Strong bullish momentum with increasing volume. RSI at 58 indicates room for growth. Support level holding at $2,200.`);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <section id="ai-trading" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: AI Interface */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="text-4xl font-bold">
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  AI Trading Assistant
                </span>
              </h2>
            </div>

            <p className="text-muted-foreground text-lg mb-8">
              Get personalized trading recommendations powered by advanced AI algorithms 
              analyzing real-time market data, trends, and patterns.
            </p>

            <Card className="p-6 bg-card/50 backdrop-blur-md border-border/50">
              <div className="space-y-4">
                <div className="relative">
                  <Textarea
                    placeholder="Ask me anything about trading... e.g., 'What's the best crypto to buy today?' or 'Analyze BTC trend'"
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    className="min-h-[100px] bg-background/50 border-border/50 pr-12"
                  />
                  <Button
                    variant="gradient"
                    size="icon"
                    className="absolute bottom-2 right-2"
                    onClick={handleAIQuery}
                    disabled={isLoading || !userQuery.trim()}
                  >
                    {isLoading ? (
                      <div className="animate-spin w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                {(aiResponse || isLoading) && (
                  <Card className="p-4 bg-primary/5 border-primary/20">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-primary mt-1" />
                      <div className="flex-1">
                        {isLoading ? (
                          <div className="space-y-2">
                            <div className="h-3 bg-primary/20 rounded animate-pulse" />
                            <div className="h-3 bg-primary/20 rounded animate-pulse w-4/5" />
                            <div className="h-3 bg-primary/20 rounded animate-pulse w-3/5" />
                          </div>
                        ) : (
                          <div className="text-sm text-foreground/90 whitespace-pre-line">
                            {aiResponse}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                )}
              </div>
            </Card>

            <div className="flex items-center gap-4 mt-6">
              <Button variant="glass" size="sm">
                View AI Models
              </Button>
              <Button variant="glass" size="sm">
                Trading History
              </Button>
            </div>
          </div>

          {/* Right: AI Visualization */}
          <div className="relative animate-slide-up">
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={aiAssistant} 
                alt="AI Trading Assistant" 
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-glow mix-blend-overlay" />
            </div>
            
            {/* Floating stats */}
            <Card className="absolute top-4 right-4 p-4 bg-card/90 backdrop-blur-md border-border/50 animate-float">
              <div className="text-sm text-muted-foreground mb-1">AI Accuracy</div>
              <div className="text-2xl font-bold text-accent">94.3%</div>
            </Card>
            
            <Card className="absolute bottom-4 left-4 p-4 bg-card/90 backdrop-blur-md border-border/50 animate-float animation-delay-1000">
              <div className="text-sm text-muted-foreground mb-1">Predictions Today</div>
              <div className="text-2xl font-bold text-primary">1,247</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AITrading;