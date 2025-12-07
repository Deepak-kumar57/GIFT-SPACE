import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { CategoryCard } from "@/components/CategoryCard";
import { RequestCard } from "@/components/RequestCard";
import { ArrowRight, Heart, Shield, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const categories = [
  { icon: "📚", name: "Books", slug: "books", description: "Educational materials & reading" },
  { icon: "🎨", name: "Hobbies", slug: "hobbies", description: "Hobby supplies & crafts" },
  { icon: "🖼️", name: "Art", slug: "art", description: "Art tools & creative supplies" },
  { icon: "💻", name: "Tech", slug: "tech", description: "Technology & gadgets" },
  { icon: "⚽", name: "Sports", slug: "sports", description: "Sports gear & equipment" },
];

const Index = () => {
  const navigate = useNavigate();
  const [featuredRequests, setFeaturedRequests] = useState<any[]>([]);

  useEffect(() => {
    fetchFeaturedRequests();
  }, []);

  const fetchFeaturedRequests = async () => {
    try {
      const { data, error } = await supabase
        .from("requests")
        .select(`
          *,
          categories (name, slug, icon),
          profiles (username)
        `)
        .eq("status", "pending")
        .order("created_at", { ascending: false })
        .limit(6);

      if (error) throw error;
      setFeaturedRequests(data || []);
    } catch (error) {
      console.error("Error fetching featured requests:", error);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center max-w-4xl mx-auto space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold">
              <span className="gradient-text">Transform Wishes</span>
              <br />
              <span className="text-foreground">Into Reality</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect donors with people in need through transparent, blockchain-verified donations. 
              Every gift is recorded on Base chain and rewarded with a soulbound NFT.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary-glow text-primary-foreground glow-primary text-lg px-8 py-6"
                onClick={() => navigate("/requests")}
              >
                Browse Requests
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 text-lg px-8 py-6"
                onClick={() => navigate("/submit")}
              >
                Submit Request
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass p-8 rounded-2xl text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center glow-primary">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Transparent</h3>
              <p className="text-muted-foreground">
                Every donation is tracked on Base blockchain for complete transparency
              </p>
            </div>

            <div className="glass p-8 rounded-2xl text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center glow-accent">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold">Direct Impact</h3>
              <p className="text-muted-foreground">
                Buy exactly what someone needs, delivered straight to them
              </p>
            </div>

            <div className="glass p-8 rounded-2xl text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary-glow/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary-glow" />
              </div>
              <h3 className="text-xl font-bold">NFT Rewards</h3>
              <p className="text-muted-foreground">
                Receive a soulbound NFT collectible for every donation made
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">Explore Categories</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Find requests in your area of interest
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {categories.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              >
                <CategoryCard
                  icon={category.icon}
                  name={category.name}
                  description={category.description}
                  onClick={() => navigate(`/requests?category=${category.slug}`)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Requests Section */}
      {featuredRequests.length > 0 && (
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-4">
                <span className="gradient-text">Featured Requests</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Help make these wishes come true
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {featuredRequests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <RequestCard request={request} />
                </motion.div>
              ))}
            </div>

            <motion.div
              className="text-center mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10"
                onClick={() => navigate("/requests")}
              >
                View All Requests
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            className="glass p-12 rounded-3xl text-center max-w-3xl mx-auto space-y-6 glow-primary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Make a Difference?
            </h2>
            <p className="text-muted-foreground text-lg">
              Join our community of donors and requesters making real impact through transparent giving.
            </p>
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground glow-accent text-lg px-8 py-6"
              onClick={() => navigate("/requests")}
            >
              Start Giving Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
