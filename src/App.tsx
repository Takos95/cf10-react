import ClassComponent from "./components/ClassComponent.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";

function App() {
  return (
    <>
      <ClassComponent/>
      <FunctionalComponent/>
      <ArrowFunctionalComponent/>
      <ArrowFunctionalComponentWithProps title="I'm an arrow Functional Component with props"/>
      <ArrowFunctionalComponentWithProps title="I'm an arrow Functional Component with props 1"/>
      <ArrowFunctionalComponentWithProps title="I'm an arrow Functional Component with props 2"/>
      <ArrowFunctionalComponentWithProps/>


    </>
  )
}

export default App
//12.48