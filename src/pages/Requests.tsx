import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { RequestCard } from "@/components/RequestCard";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Requests = () => {
  const [searchParams] = useSearchParams();
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category")
  );
  const { toast } = useToast();

  const categories = [
    { slug: null, name: "All" },
    { slug: "books", name: "Books" },
    { slug: "hobbies", name: "Hobbies" },
    { slug: "art", name: "Art" },
    { slug: "tech", name: "Tech" },
    { slug: "sports", name: "Sports" },
  ];

  useEffect(() => {
    fetchRequests();
  }, [selectedCategory]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from("requests")
        .select(`
          *,
          profiles:user_id (username, avatar_url),
          categories (name, slug, icon)
        `)
        .eq("status", "pending")
        .order("created_at", { ascending: false });

      if (selectedCategory) {
        const { data: categoryData } = await supabase
          .from("categories")
          .select("id")
          .eq("slug", selectedCategory)
          .single();
        
        if (categoryData) {
          query = query.eq("category_id", categoryData.id);
        }
      }

      const { data, error } = await query;

      if (error) throw error;
      setRequests(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-bold">
                <span className="gradient-text">Browse Requests</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Help make someone's day by fulfilling their request
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <Button
                  key={cat.slug || "all"}
                  variant={selectedCategory === cat.slug ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={
                    selectedCategory === cat.slug
                      ? "bg-primary glow-primary"
                      : "border-border/50"
                  }
                >
                  {cat.name}
                </Button>
              ))}
            </div>

            {/* Requests Grid */}
            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : requests.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  No requests found. Be the first to submit one!
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {requests.map((request, index) => (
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
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Requests;
