import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";
import { useState, useEffect } from "react";

interface TradingPair {
  id: number;
  pair: string;
  price: number;
  change24h: number;
  volume: number;
  tvl: number;
}

const Dashboard = () => {
  const [tradingPairs, setTradingPairs] = useState<TradingPair[]>([]);

  useEffect(() => {
    // Mock trading pairs data with random updates
    const initialPairs = [
      { id: 1, pair: "ETH/USDT", price: 2245.67, change24h: 5.34, volume: 1250000000, tvl: 890000000 },
      { id: 2, pair: "BTC/USDT", price: 43567.89, change24h: -2.11, volume: 3450000000, tvl: 2100000000 },
      { id: 3, pair: "SOL/USDT", price: 98.45, change24h: 12.67, volume: 450000000, tvl: 320000000 },
      { id: 4, pair: "MATIC/USDT", price: 0.8934, change24h: -0.45, volume: 120000000, tvl: 89000000 },
    ];
    setTradingPairs(initialPairs);

    // Simulate price updates
    const interval = setInterval(() => {
      setTradingPairs(prev => prev.map(pair => ({
        ...pair,
        price: pair.price * (1 + (Math.random() - 0.5) * 0.002),
        change24h: pair.change24h + (Math.random() - 0.5) * 0.1,
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
      },
    },
  };

  return (
    <section id="exchange" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <motion.span 
              className="bg-gradient-primary bg-clip-text text-transparent inline-block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              Live Trading Dashboard
            </motion.span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real-time market data and advanced trading tools
          </p>
        </motion.div>

        {/* Wallet Balance Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <Card className="mb-8 p-6 bg-card/50 backdrop-blur-md border-border/50 overflow-hidden relative">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"
              animate={{
                x: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ width: "200%" }}
            />
            <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <p className="text-muted-foreground mb-2">Total Portfolio Value</p>
                <div className="flex items-baseline gap-3">
                  <motion.span 
                    className="text-4xl font-bold text-foreground"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    $125,432.67
                  </motion.span>
                  <motion.span 
                    className="text-accent flex items-center gap-1"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <TrendingUp className="w-4 h-4" />
                    +12.34%
                  </motion.span>
                </div>
              </div>
              <div className="flex gap-3">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="gradient">Deposit</Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="glass">Withdraw</Button>
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Trading Pairs Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {tradingPairs.map((pair, index) => (
            <motion.div
              key={pair.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 60px rgba(139, 92, 246, 0.3)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-md border-border/50 cursor-pointer h-full relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"
                  animate={{
                    opacity: [0, 0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
                <div className="relative">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-foreground">{pair.pair}</h3>
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                      }}
                    >
                      <Activity className="w-5 h-5 text-primary" />
                    </motion.div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <motion.p 
                        className="text-2xl font-bold text-foreground"
                        key={pair.price}
                        initial={{ scale: 1.1, color: "#8b5cf6" }}
                        animate={{ scale: 1, color: "#ffffff" }}
                        transition={{ duration: 0.3 }}
                      >
                        ${pair.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </motion.p>
                      <motion.p 
                        className={`flex items-center gap-1 text-sm ${pair.change24h > 0 ? 'text-accent' : 'text-destructive'}`}
                        animate={{ x: [0, 2, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                      >
                        {pair.change24h > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {Math.abs(pair.change24h).toFixed(2)}%
                      </motion.p>
                    </div>
                    
                    <div className="pt-3 border-t border-border/50 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Volume 24h</span>
                        <span className="text-foreground">${(pair.volume / 1000000).toFixed(1)}M</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">TVL</span>
                        <span className="text-foreground">${(pair.tvl / 1000000).toFixed(1)}M</span>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button variant="gradient" className="w-full mt-4">
                      Trade
                    </Button>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
        >
          {[
            { icon: DollarSign, value: "$2.5B", label: "Total Value Locked", gradient: "gradient-primary" },
            { icon: Activity, value: "1.2M", label: "Daily Transactions", gradient: "gradient-accent" },
            { icon: TrendingUp, value: "0.1%", label: "Trading Fees", gradient: "" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, rotate: [0, 1, -1, 0] }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className={`p-6 ${stat.gradient ? `bg-${stat.gradient}` : 'bg-card/50 backdrop-blur-md border-border/50'} ${stat.gradient ? 'text-primary-foreground' : ''} relative overflow-hidden`}>
                <motion.div
                  className="absolute inset-0 bg-white/10"
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                  style={{ width: "50%" }}
                />
                <div className="relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <stat.icon className="w-8 h-8 mb-3" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                  <p className={stat.gradient ? "opacity-90" : "text-muted-foreground"}>{stat.label}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Dashboard;