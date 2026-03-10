# AGENTS.md - Development Guidelines for Club App

This document provides comprehensive guidelines for development in the Club App codebase. Follow these conventions to maintain code quality and consistency.

## Project Overview

- **Framework**: Expo React Native with Expo Router
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **UI Components**: UI Kitten with Eva Design System
- **Authentication**: Firebase Auth with custom backend integration
- **State Management**: React Context API
- **Forms**: Formik

## Build, Lint, and Test Commands

### Development

```bash
# Start development server
npm start
# or
expo start

# Run on Android
npm run android
# or
expo run:android

# Run on iOS
npm run ios
# or
expo run:ios

# Run on web
npm run web
# or
expo start --web
```

### Code Quality

```bash
# Run ESLint (includes Prettier checks)
npm run lint
# or
expo lint
```

### Testing

**Note**: No testing framework is currently configured. To add testing:

1. Install Jest and React Native Testing Library:

```bash
npm install --save-dev jest @testing-library/react-native @testing-library/jest-native
```

2. Add test scripts to package.json:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

3. Run tests:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run a specific test file
npm test -- path/to/test/file.test.js

# Run tests matching a pattern
npm test -- --testNamePattern="should handle login"
```

## Code Style Guidelines

### File Structure and Naming

- Use **PascalCase** for component files: `UserProfile.jsx`, `LoginScreen.js`
- Use **camelCase** for utility files: `authHelpers.js`, `apiClient.js`
- Use **kebab-case** for directories: `user-profile/`, `auth-context/`
- Group related files in directories:
  ```
  components/     # Reusable UI components
  screens/        # Screen components
  context/        # React contexts
  hooks/          # Custom hooks
  utils/          # Utility functions
  services/       # API services
  ```

### Imports and Exports

- Use **named exports** for components and utilities
- Group imports by type, separated by blank lines:

  ```javascript
  // React imports
  import { useState, useEffect } from "react";

  // Third-party imports
  import { styled } from "nativewind";
  import { Button } from "@ui-kitten/components";

  // Local imports
  import { useAuth } from "../hooks/useAuth";
  import { apiClient } from "../utils/apiClient";
  ```

- Use relative imports for local files: `../components/Button`
- Avoid default exports except for page components in Expo Router

### Component Patterns

- Use **functional components** with hooks
- Destructure props at function signature:
  ```javascript
  export function UserCard({ name, email, avatar, onPress }) {
    // component logic
  }
  ```
- Use **early returns** for conditional rendering:
  ```javascript
  if (!user) return <LoadingSpinner />;
  return <UserProfile user={user} />;
  ```

### State Management

- Use **React Context** for global state (auth, theme, etc.)
- Use **local state** (`useState`) for component-specific state
- Avoid prop drilling; use context when state needs to be shared
- Use **reducer pattern** for complex state logic

### Styling with NativeWind

- Use **className** prop for styling (NativeWind)
- Use **template literals** for conditional classes:
  ```javascript
  className={`p-4 rounded-lg ${isActive ? 'bg-blue-500' : 'bg-gray-500'}`}
  ```
- Create **reusable style objects** for complex styling:
  ```javascript
  const styles = {
    container: "flex-1 p-4 bg-white",
    button: "px-6 py-3 rounded-lg bg-blue-500",
  };
  ```
- Use **UI Kitten** components with Eva themes for consistent design

### Error Handling

- Use **try/catch** blocks for async operations:
  ```javascript
  try {
    const result = await apiCall();
    setData(result);
  } catch (error) {
    console.error("API call failed:", error);
    setError("Something went wrong");
  }
  ```
- Provide **meaningful error messages** to users
- Use **error boundaries** for React components
- Log errors appropriately (avoid exposing sensitive information)

### Async Operations

- Use **async/await** syntax over Promise chains
- Handle loading states properly:

  ```javascript
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await submitForm(data);
      navigation.navigate("Success");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  ```

### Firebase Integration

- Use Firebase Auth methods through the AuthContext
- Always get fresh ID tokens: `await user.getIdToken()`
- Notify backend on auth state changes
- Handle auth errors gracefully

### API Integration

- Use **fetch API** for HTTP requests (built into React Native)
- Include proper headers:
  ```javascript
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  }
  ```
- Handle different response types (JSON, text, etc.)
- Implement proper error handling for network failures

### Navigation (Expo Router)

- Use **file-based routing** with `app/` directory
- Use **dynamic routes** with `[param].js` files
- Use **layout files** (`_layout.js`) for shared UI
- Navigate programmatically:

  ```javascript
  import { useRouter } from "expo-router";

  const router = useRouter();
  router.push("/profile");
  router.back();
  ```

### TypeScript (Future Migration)

When migrating to TypeScript:

- Use **interface** for props and complex objects
- Use **type** for unions and primitives
- Enable strict type checking
- Use **generic types** for reusable components

### Performance Best Practices

- Use **React.memo** for expensive components
- Use **useCallback** and **useMemo** for expensive operations
- Optimize images and assets
- Implement proper **key props** in lists
- Use **FlatList** instead of ScrollView for large lists
- Lazy load screens and components

### Accessibility

- Use **accessible** prop on interactive elements
- Provide **accessibilityLabel** for screen readers
- Ensure sufficient color contrast
- Support keyboard navigation where applicable

### Security

- Never log sensitive information (passwords, tokens)
- Validate user input on both client and server
- Use HTTPS for all API calls
- Store sensitive data securely (Keychain/Keystore)
- Implement proper logout functionality

### Git Workflow

- Use **descriptive commit messages**
- Create **feature branches** for new work
- Use **pull requests** for code review
- Keep commits **atomic** and focused
- Follow conventional commit format:
  ```
  feat: add user authentication
  fix: resolve login button styling
  refactor: simplify auth context logic
  ```

### Environment Variables

- Use **expo-constants** for environment-specific values
- Store API keys securely
- Use different configs for development/production

### Testing Guidelines (When Implemented)

- Write **unit tests** for utilities and hooks
- Write **integration tests** for components
- Use **mocking** for external dependencies (Firebase, APIs)
- Test **error states** and **edge cases**
- Maintain **high test coverage** (>80%)

### Code Review Checklist

- [ ] Code follows established patterns and conventions
- [ ] Proper error handling implemented
- [ ] No console.log statements in production code
- [ ] Components are properly typed (future TS migration)
- [ ] Tests pass and coverage maintained
- [ ] Accessibility considerations addressed
- [ ] Security best practices followed
- [ ] Performance optimizations considered

Remember to run `npm run lint` before committing to ensure code quality standards are met.</content>
<parameter name="filePath">C:\Dev\app-club-futuros-millonarios\club-app\AGENTS.md
