import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Shield, Zap, Brain, Coins, Lock, Globe } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Trading",
    description: "Advanced algorithms analyze market trends and provide personalized trading recommendations",
    gradient: "from-purple-500 to-pink-500",
    delay: 0,
  },
  {
    icon: Shield,
    title: "Military-Grade Security",
    description: "Multi-signature wallets and advanced encryption protect your assets 24/7",
    gradient: "from-blue-500 to-cyan-500",
    delay: 0.1,
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Execute trades in milliseconds with our optimized blockchain infrastructure",
    gradient: "from-yellow-500 to-orange-500",
    delay: 0.2,
  },
  {
    icon: Coins,
    title: "NFT Marketplace",
    description: "Trade unique digital assets and explore the world of NFT collections",
    gradient: "from-green-500 to-emerald-500",
    delay: 0.3,
  },
  {
    icon: Lock,
    title: "DeFi Staking",
    description: "Earn passive income by staking your tokens with competitive APY rates",
    gradient: "from-red-500 to-pink-500",
    delay: 0.4,
  },
  {
    icon: Globe,
    title: "Cross-Chain Support",
    description: "Trade across multiple blockchains seamlessly with our bridge technology",
    gradient: "from-indigo-500 to-purple-500",
    delay: 0.5,
  },
];

const Features = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      y: 50, 
      opacity: 0,
      rotateX: -30,
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Animated background gradients */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4"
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
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Powerful Features
            </span>
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Everything you need to succeed in decentralized finance, all in one platform
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(139, 92, 246, 0.3)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ perspective: 1000 }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-md border-border/50 cursor-pointer h-full relative overflow-hidden group">
                {/* Animated background gradient */}
                <motion.div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-br ${feature.gradient} transition-opacity duration-300`}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundSize: "200% 200%",
                  }}
                />
                
                <div className="relative">
                  <motion.div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}
                    whileHover={{ 
                      rotate: [0, -10, 10, -10, 0],
                      scale: 1.2,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <motion.div
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                        delay: feature.delay,
                      }}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </motion.div>
                  </motion.div>
                  
                  <motion.h3 
                    className="text-xl font-semibold text-foreground mb-2"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1 }}
                  >
                    {feature.title}
                  </motion.h3>
                  
                  <motion.p 
                    className="text-muted-foreground"
                    initial={{ opacity: 0.7 }}
                    whileHover={{ opacity: 0.9 }}
                  >
                    {feature.description}
                  </motion.p>

                  {/* Shimmer effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 1,
                      ease: "linear",
                    }}
                    style={{ width: "50%" }}
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;