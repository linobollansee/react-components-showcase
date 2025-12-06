# React Components Showcase

A comprehensive React project demonstrating **25 different types of React components** with working examples of modern React patterns, hooks, and advanced techniques.

## 🚀 Features

This project includes examples of:

### Basic Components
- **Function Component** - Basic functional component syntax
- **Class Component** - Traditional class-based component
- **Stateful Component** - State management with `useState`

### Form Components
- **Controlled Component** - Form inputs controlled by React state
- **Uncontrolled Component** - Form inputs using refs

### Props & Composition
- **Props Component** - Passing and using props
- **Children Component** - Using the `children` prop

### Rendering Patterns
- **Conditional Component** - Conditional rendering techniques
- **List Component** - Dynamic list rendering with proper keys
- **Fragment Component** - Using `React.Fragment` and short syntax

### Hooks
- **Effect Component** - Side effects with `useEffect`
- **Memo Component** - Performance optimization with `React.memo`
- **Callback Component** - Memoized callbacks with `useCallback`
- **Reducer Component** - Complex state logic with `useReducer`
- **Ref Component** - DOM access and persistent values with `useRef`
- **Custom Hook Component** - Custom hook implementation (`useWindowSize`)

### Context API
- **Context Provider** - Creating and providing context
- **Context Consumer** - Consuming context with `useContext`

### Advanced Patterns
- **Forward Ref Component** - Forwarding refs to child components
- **Lazy Container** - Code splitting with `React.lazy` and `Suspense`
- **Error Boundary** - Error handling with error boundaries
- **Portal Component** - Rendering outside the component tree with `createPortal`
- **HOC Component** - Higher Order Component pattern
- **Render Props Component** - Render props pattern
- **Compound Component** - Compound component pattern (Tab system)
- **Pure Component** - Performance optimization with `PureComponent`

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **React 18** - Latest React features
- **Vite** - Fast build tool and dev server
- **JavaScript (JSX)** - Component syntax

## 📂 Project Structure

```
react-components/
├── src/
│   ├── components/
│   │   ├── FunctionComponent.jsx
│   │   ├── ClassComponent.jsx
│   │   ├── StatefulComponent.jsx
│   │   ├── ControlledComponent.jsx
│   │   ├── UncontrolledComponent.jsx
│   │   ├── PropsComponent.jsx
│   │   ├── ChildrenComponent.jsx
│   │   ├── ConditionalComponent.jsx
│   │   ├── ListComponent.jsx
│   │   ├── EffectComponent.jsx
│   │   ├── MemoComponent.jsx
│   │   ├── MemoContainer.jsx
│   │   ├── CallbackComponent.jsx
│   │   ├── ContextProvider.jsx
│   │   ├── ContextConsumer.jsx
│   │   ├── ReducerComponent.jsx
│   │   ├── RefComponent.jsx
│   │   ├── CustomHookComponent.jsx
│   │   ├── ForwardRefComponent.jsx
│   │   ├── LazyComponent.jsx
│   │   ├── LazyContainer.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── BuggyComponent.jsx
│   │   ├── PortalComponent.jsx
│   │   ├── HOCComponent.jsx
│   │   ├── RenderPropsComponent.jsx
│   │   ├── CompoundComponent.jsx
│   │   ├── FragmentComponent.jsx
│   │   ├── PureComponent.jsx
│   │   └── PureComponentContainer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Component Descriptions

### Function Component
The most basic React component using function syntax. Simple and clean.

### Class Component
Traditional class-based component extending `React.Component`. Still valid but less common in modern React.

### Stateful Component
Demonstrates state management using the `useState` hook with increment/decrement functionality.

### Controlled Component
Form component where React state controls the input values, following the controlled component pattern.

### Uncontrolled Component
Form component using refs to access DOM values directly without React state control.

### Props Component
Shows how to pass data from parent to child components using props.

### Children Component
Demonstrates the special `children` prop for composition patterns.

### Conditional Component
Examples of conditional rendering using logical operators and ternary expressions.

### List Component
Dynamic list rendering with proper key management and add/remove functionality.

### Effect Component
Side effects with `useEffect` - demonstrates a timer with cleanup.

### Memo Component
Performance optimization using `React.memo` to prevent unnecessary re-renders.

### Callback Component
Uses `useCallback` to memoize callback functions and prevent child re-renders.

### Context Provider & Consumer
State sharing across components without prop drilling using Context API.

### Reducer Component
Complex state logic management using `useReducer` hook.

### Ref Component
Direct DOM access and tracking render counts without causing re-renders.

### Custom Hook Component
Custom hook implementation that tracks window size changes.

### Forward Ref Component
Forwarding refs through component layers using `forwardRef`.

### Lazy Container
Code splitting and lazy loading components with `React.lazy` and `Suspense`.

### Error Boundary
Catching and handling errors in component tree using error boundaries.

### Portal Component
Rendering modals outside the normal DOM hierarchy using `createPortal`.

### HOC Component
Higher Order Component pattern for adding functionality to components.

### Render Props Component
Render props pattern for code sharing between components.

### Compound Component
Advanced pattern for related components working together (Tab system).

### Fragment Component
Using fragments to avoid unnecessary DOM nodes.

### Pure Component
Class component with shallow prop comparison for performance optimization.

## 🎨 Styling

The project uses custom CSS with:
- Responsive grid layout
- Modern gradients and shadows
- Smooth transitions and animations
- Mobile-friendly responsive design

## 💡 Learning Outcomes

By exploring this project, you'll learn:
- Different ways to create React components
- State management patterns
- Performance optimization techniques
- Advanced React patterns
- Modern hooks usage
- Error handling strategies
- Code organization best practices

## 🔍 Key Concepts Demonstrated

- **Component Types**: Function, Class, Pure
- **State Management**: useState, useReducer, Context
- **Side Effects**: useEffect, cleanup functions
- **Performance**: memo, useCallback, useMemo patterns
- **Refs**: useRef, forwardRef
- **Composition**: children, render props, HOC, compound components
- **Code Splitting**: React.lazy, Suspense
- **Error Handling**: Error boundaries
- **Portals**: Rendering outside hierarchy

## 🌐 Browser Support

Works in all modern browsers supporting ES6+ and React 18.

## 📝 License

MIT

## 🤝 Contributing

Feel free to explore, learn, and experiment with these components!

---

**Built with ❤️ using React and Vite**
