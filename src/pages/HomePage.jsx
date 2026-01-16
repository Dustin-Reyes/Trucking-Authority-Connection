import { useState } from "react";
import styled from "@emotion/styled";
import { Container, Card, Button, Input, Badge } from "@components";
import { Heart, Star, Zap } from "lucide-react";

const PageWrapper = styled.div`
  min-height: 100vh;
  background: linear-gradient(to bottom right, #f0f9ff, #dbeafe);
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 48px;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 16px;
`;

const Subtitle = styled.p`
  font-size: 20px;
  color: #4b5563;
  max-width: 672px;
  margin: 0 auto;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-bottom: 48px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const FeatureContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
`;

const IconWrapper = styled.div`
  padding: 12px;
  background-color: #dbeafe;
  border-radius: 9999px;

  svg {
    width: 24px;
    height: 24px;
    color: #0284c7;
  }
`;

const FeatureDescription = styled.p`
  color: #4b5563;
  margin: 0;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const DemoCard = styled(Card)`
  max-width: 672px;
  margin: 0 auto;
`;

const ComponentsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const BadgeGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const WelcomeMessage = styled.div`
  padding: 16px;
  background-color: #f0f9ff;
  border-radius: 8px;
  border: 1px solid #bae6fd;

  p {
    color: #0c4a6e;
    margin: 0;
  }
`;

const ContainerWrapper = styled(Container)`
  padding-top: 48px;
  padding-bottom: 48px;
`;

const HomePage = () => {
  const [inputValue, setInputValue] = useState("");

  const features = [
    {
      icon: <Zap />,
      title: "Fast Performance",
      description:
        "Built with Vite for lightning-fast development and optimized builds.",
      badge: "New",
    },
    {
      icon: <Heart />,
      title: "Reusable Components",
      description:
        "Pre-built, customizable components ready to use in your project.",
      badge: "Popular",
    },
    {
      icon: <Star />,
      title: "Modern Stack",
      description:
        "React 18, Emotion CSS, and Lucide icons for a modern development experience.",
      badge: "Featured",
    },
  ];

  return (
    <PageWrapper>
      <ContainerWrapper maxWidth="xl">
        <Header>
          <Title>Welcome to Your React App</Title>
          <Subtitle>
            A modern React scaffolding with reusable components, Emotion CSS,
            and Yarn package management.
          </Subtitle>
        </Header>

        <FeaturesGrid>
          {features.map((feature, index) => (
            <Card
              key={index}
              title={
                <TitleRow>
                  <span>{feature.title}</span>
                  <Badge variant="primary" size="sm">
                    {feature.badge}
                  </Badge>
                </TitleRow>
              }
            >
              <FeatureContent>
                <IconWrapper>{feature.icon}</IconWrapper>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureContent>
            </Card>
          ))}
        </FeaturesGrid>

        <DemoCard
          title="Try the Components"
          subtitle="Interact with the reusable components below"
        >
          <ComponentsSection>
            <Input
              label="Enter your name"
              placeholder="John Doe"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="This is a reusable Input component"
            />

            <ButtonGroup>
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
            </ButtonGroup>

            <BadgeGroup>
              <Badge variant="default">Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
            </BadgeGroup>

            {inputValue && (
              <WelcomeMessage>
                <p>
                  Hello, <strong>{inputValue}</strong>! 👋
                </p>
              </WelcomeMessage>
            )}
          </ComponentsSection>
        </DemoCard>
      </ContainerWrapper>
    </PageWrapper>
  );
};

export default HomePage;
