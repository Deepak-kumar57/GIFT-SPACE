import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExternalLink } from "lucide-react";

interface RequestCardProps {
  request: {
    id: string;
    title: string;
    description: string;
    price: number;
    image_url?: string;
    item_url: string;
    profiles: { username: string; avatar_url?: string };
    categories: { name: string; icon: string };
  };
}

export const RequestCard = ({ request }: RequestCardProps) => {
  return (
    <Card className="glass border-border/50 overflow-hidden hover:border-primary/50 transition-all duration-300">
      {request.image_url && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={request.image_url}
            alt={request.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3">
            <Badge className="bg-primary/90 text-primary-foreground">
              ${request.price}
            </Badge>
          </div>
        </div>
      )}
      
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{request.categories.icon}</span>
          <Badge variant="outline" className="border-border/50">
            {request.categories.name}
          </Badge>
        </div>

        <div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            {request.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {request.description}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-border/30">
          <Avatar className="w-8 h-8">
            <AvatarImage src={request.profiles.avatar_url} />
            <AvatarFallback>
              {request.profiles.username?.[0]?.toUpperCase() || "?"}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">
            {request.profiles.username || "Anonymous"}
          </span>
        </div>

        <div className="flex gap-2 pt-2">
          <Button 
            className="flex-1 bg-primary hover:bg-primary-glow glow-primary"
            onClick={() => {
              // TODO: Open donation modal
              console.log("Donate to:", request.id);
            }}
          >
            Donate Now
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="border-border/50"
            onClick={() => window.open(request.item_url, "_blank")}
          >
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
