# React JSX Application

A modern React application scaffolding with emphasis on reusable components, built with Vite, Emotion CSS, and managed with Yarn.

## 🚀 Features

- **React 18** - Latest React with modern features
- **Vite** - Lightning-fast build tool and dev server
- **Emotion CSS** - Powerful CSS-in-JS library with styled components
- **Lucide React** - Beautiful, consistent icons
- **Yarn** - Fast, reliable package manager
- **ESLint** - Code quality and consistency
- **Path Aliases** - Clean imports with `@components`, `@pages`, etc.

## 📁 Project Structure

```
tac/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Container.jsx
│   │   ├── Badge.jsx
│   │   └── index.js       # Component exports
│   ├── pages/             # Page components
│   │   └── HomePage.jsx
│   ├── hooks/             # Custom React hooks
│   │   └── useLocalStorage.js
│   ├── utils/             # Utility functions
│   │   └── cn.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Yarn (v4.0.2 or higher)

### Installation

1. Install dependencies:

```bash
yarn install
```

2. Start the development server:

```bash
yarn dev
```

3. Open your browser and navigate to `http://localhost:5173`

## 📦 Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint

## 🎨 Reusable Components

### Button

Versatile button component with multiple variants and sizes.

```jsx
import { Button } from "@components";

<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>;
```

**Props:**

- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `onClick`: function

### Card

Flexible card component with optional header and footer.

```jsx
import { Card } from "@components";

<Card title="Card Title" subtitle="Subtitle" footer={<Button>Action</Button>}>
  Card content goes here
</Card>;
```

**Props:**

- `title`: string
- `subtitle`: string
- `footer`: ReactNode
- `padding`: 'none' | 'sm' | 'default' | 'lg'

### Input

Form input with label, error, and helper text support.

```jsx
import { Input } from "@components";

<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errorMessage}
  helperText="We'll never share your email"
/>;
```

**Props:**

- `label`: string
- `type`: string
- `placeholder`: string
- `value`: string
- `onChange`: function
- `error`: string
- `helperText`: string

### Container

Responsive container with max-width control.

```jsx
import { Container } from "@components";

<Container maxWidth="lg">Your content here</Container>;
```

**Props:**

- `maxWidth`: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'

### Badge

Small status or label indicator.

```jsx
import { Badge } from "@components";

<Badge variant="success" size="md">
  Active
</Badge>;
```

**Props:**

- `variant`: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
- `size`: 'sm' | 'md' | 'lg'

## 🎯 Custom Hooks

### useLocalStorage

Persist state in localStorage with React hooks.

```jsx
import { useLocalStorage } from "@hooks/useLocalStorage";

const [name, setName] = useLocalStorage("name", "Guest");
```

## 🎨 Styling

This project uses **Emotion CSS** for styling with styled components. All components use CSS-in-JS for maximum flexibility and component encapsulation.

### Using Styled Components

Components are styled using Emotion's `styled` API:

```jsx
import styled from "@emotion/styled";

const StyledButton = styled.button`
  background-color: #0284c7;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;

  &:hover {
    background-color: #0369a1;
  }
`;
```

### Theme Customization

You can create a theme provider for consistent colors and spacing across your app. All color values are currently defined in component files and can be extracted to a theme object.

## 📝 Path Aliases

The following path aliases are configured in `vite.config.js`:

- `@` → `/src`
- `@components` → `/src/components`
- `@pages` → `/src/pages`
- `@utils` → `/src/utils`
- `@hooks` → `/src/hooks`

## 🚀 Building for Production

```bash
yarn build
```

The build output will be in the `dist/` directory, ready to be deployed to any static hosting service.

## 📄 License

MIT

## 🤝 Contributing

Feel free to customize and extend this scaffolding for your needs!
