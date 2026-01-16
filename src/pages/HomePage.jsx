import { useState } from "react";
import { Container, Card, Button, Input, Badge } from "@components";
import { Heart, Star, Zap } from "lucide-react";

const HomePage = () => {
  const [inputValue, setInputValue] = useState("");

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-primary-600" />,
      title: "Fast Performance",
      description:
        "Built with Vite for lightning-fast development and optimized builds.",
      badge: "New",
    },
    {
      icon: <Heart className="w-6 h-6 text-primary-600" />,
      title: "Reusable Components",
      description:
        "Pre-built, customizable components ready to use in your project.",
      badge: "Popular",
    },
    {
      icon: <Star className="w-6 h-6 text-primary-600" />,
      title: "Modern Stack",
      description:
        "React 18, TailwindCSS, and Lucide icons for a modern development experience.",
      badge: "Featured",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50">
      <Container maxWidth="xl" className="py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to Your React App
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A modern React scaffolding with reusable components, TailwindCSS,
            and Yarn package management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card
              key={index}
              title={
                <div className="flex items-center justify-between">
                  <span>{feature.title}</span>
                  <Badge variant="primary" size="sm">
                    {feature.badge}
                  </Badge>
                </div>
              }
              className="hover:scale-105 transition-transform duration-200"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-3 bg-primary-100 rounded-full">
                  {feature.icon}
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card
          title="Try the Components"
          subtitle="Interact with the reusable components below"
          className="max-w-2xl mx-auto"
        >
          <div className="space-y-6">
            <Input
              label="Enter your name"
              placeholder="John Doe"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="This is a reusable Input component"
            />

            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="md">
                Primary Button
              </Button>
              <Button variant="secondary" size="md">
                Secondary
              </Button>
              <Button variant="outline" size="md">
                Outline
              </Button>
              <Button variant="ghost" size="md">
                Ghost
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
            </div>

            {inputValue && (
              <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
                <p className="text-primary-900">
                  Hello, <strong>{inputValue}</strong>! 👋
                </p>
              </div>
            )}
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default HomePage;
