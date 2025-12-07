import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  icon: string;
  name: string;
  description: string;
  onClick?: () => void;
}

export const CategoryCard = ({ icon, name, description, onClick }: CategoryCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card 
        className="glass border-border/50 p-6 cursor-pointer hover:border-primary/50 transition-all duration-300 glow-primary"
        onClick={onClick}
      >
        <div className="text-center space-y-2">
          <div className="text-5xl mb-3">{icon}</div>
          <h3 className="text-xl font-bold text-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </Card>
    </motion.div>
  );
};
