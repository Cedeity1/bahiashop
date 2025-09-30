interface DeveloperCardProps {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
}

export default function DeveloperCard({ id, name, role, description, image }: DeveloperCardProps) {
  return (
    <div className="text-center product-card rounded-lg p-8" data-testid={`card-developer-${id}`}>
      <img 
        src={image} 
        alt={name} 
        className="w-32 h-32 rounded-full mx-auto mb-6 border-4 neon-border"
        data-testid={`img-developer-${id}`}
      />
      <h3 className="text-2xl font-orbitron font-bold mb-2 neon-text" data-testid={`text-name-${id}`}>
        {name}
      </h3>
      <p className="text-accent font-semibold mb-4" data-testid={`text-role-${id}`}>
        {role}
      </p>
      <p className="text-muted-foreground" data-testid={`text-description-${id}`}>
        {description}
      </p>
    </div>
  );
}
