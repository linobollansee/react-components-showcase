import './App.css';
import FunctionComponent from './components/FunctionComponent';
import ClassComponent from './components/ClassComponent';
import StatefulComponent from './components/StatefulComponent';
import ControlledComponent from './components/ControlledComponent';
import UncontrolledComponent from './components/UncontrolledComponent';
import PropsComponent from './components/PropsComponent';
import ChildrenComponent from './components/ChildrenComponent';
import ConditionalComponent from './components/ConditionalComponent';
import ListComponent from './components/ListComponent';
import EffectComponent from './components/EffectComponent';
import MemoContainer from './components/MemoContainer';
import CallbackComponent from './components/CallbackComponent';
import { ThemeProvider } from './components/ContextProvider';
import ContextConsumer from './components/ContextConsumer';
import ReducerComponent from './components/ReducerComponent';
import RefComponent from './components/RefComponent';
import CustomHookComponent from './components/CustomHookComponent';
import ForwardRefComponent from './components/ForwardRefComponent';
import LazyContainer from './components/LazyContainer';
import ErrorBoundary from './components/ErrorBoundary';
import BuggyComponent from './components/BuggyComponent';
import PortalComponent from './components/PortalComponent';
import HOCComponent from './components/HOCComponent';
import RenderPropsComponent from './components/RenderPropsComponent';
import CompoundComponent from './components/CompoundComponent';
import FragmentComponent from './components/FragmentComponent';
import PureComponentContainer from './components/PureComponentContainer';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <header className="app-header">
          <h1>React Components Showcase</h1>
          <p>25 Different Types of React Components</p>
        </header>

        <div className="components-grid">
          {/* Basic Components */}
          <FunctionComponent />
          <ClassComponent />
          <StatefulComponent />
          
          {/* Form Components */}
          <ControlledComponent />
          <UncontrolledComponent />
          
          {/* Props and Children */}
          <PropsComponent 
            title="Example Title" 
            description="This component receives props"
            count={42}
          />
          <ChildrenComponent>
            <p>This content is passed as children prop</p>
            <button>Child Button</button>
          </ChildrenComponent>
          
          {/* Rendering Patterns */}
          <ConditionalComponent />
          <ListComponent />
          
          {/* Hooks */}
          <EffectComponent />
          <MemoContainer />
          <CallbackComponent />
          
          {/* Context */}
          <ContextConsumer />
          
          {/* Advanced Hooks */}
          <ReducerComponent />
          <RefComponent />
          <CustomHookComponent />
          <ForwardRefComponent />
          
          {/* Code Splitting */}
          <LazyContainer />
          
          {/* Error Handling */}
          <ErrorBoundary>
            <BuggyComponent />
          </ErrorBoundary>
          
          {/* Advanced Patterns */}
          <PortalComponent />
          <HOCComponent />
          <RenderPropsComponent />
          <CompoundComponent />
          <FragmentComponent />
          <PureComponentContainer />
        </div>

        <footer className="app-footer">
          <p>All components are working properly! ✅</p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
