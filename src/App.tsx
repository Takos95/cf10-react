import ClassComponent from "./components/ClassComponent.tsx";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";
import ArrowFunctionalComponentWithPropsType from "./components/ArrowFunctionalComponentWithPropsType.tsx";
import Card from "./components/Card.tsx";
import LayoutWithTitle from "@/components/LayoutWithTitle.tsx";
import UserList from "@/components/UserList.tsx";
import CounterWithoutState from "@/components/CounterWithoutState.tsx";
import FunctionalComponentWithState from "@/components/FunctionalComponentWithState.tsx";
import ClassComponentWithState from "@/components/ClassComponentWithState.tsx";
import Counter from "@/components/Counter.tsx";
import CounterWithMoreStates from "@/components/CounterWithMoreStates.tsx";
import CounterAdvanced from "@/components/CounterAdvanced.tsx";
import NameChanger from "@/components/NameChanger.tsx";
import StateWithArray from "@/components/StateWithArray.tsx";
import CounterAdvancedWithCustomHook from "@/components/CounterAdvancedWithCustomHook.tsx";
import NameChangerWithEffect from "@/components/NameChangerWithEffect.tsx";
import Timer from "@/components/Timer.tsx";
import CountDown from "@/components/CountDown.tsx";
import OnlineStatus from "@/components/OnlineStatus.tsx";
import AutoRedirect from "@/components/AutoRedirect.tsx";
import WindowSize from "@/components/WindowSize.tsx";
import FocusInput from "@/components/FocusInput.tsx";
import CounterWithRef from "@/components/CounterWithRef.tsx";
import StopWatch from "@/components/StopWatch.tsx";
import ChatBot from "@/components/ChatBot.tsx";
import LoginForm from "@/components/LoginForm.tsx";
import PreviousValue from "@/components/PreviousValue.tsx";
import {Route, Routes} from "react-router";
import HomePage from "@/pages/HomePage.tsx";
import UserPage from "@/pages/UserPage.tsx";
//import Layout from "@/components/Layout.tsx";

function App() {
    return (
    <>
        {/*<LayoutWithTitle pageTitle={"Home Page"}>*/}
        {/*    /!*<Layout>*!/*/}
        {/*    <ClassComponent/>*/}
        {/*    <FunctionalComponent/>*/}
        {/*    <ArrowFunctionalComponent/>*/}
        {/*    <ArrowFunctionalComponentWithProps title="I'm an arrow Functional Component with props"/>*/}
        {/*    <ArrowFunctionalComponentWithProps title="I'm an arrow Functional Component with props 1"/>*/}
        {/*    <ArrowFunctionalComponentWithProps title="I'm an arrow Functional Component with props 2"/>*/}
        {/*    <ArrowFunctionalComponentWithProps/>*/}

        {/*    <ArrowFunctionalComponentWithPropsType*/}
        {/*        title="I'm an arrow Functional Component with props 4"*/}
        {/*        description="Lorem ipsum dolor sit amet, consectetur adipisicing elit.*/}
        {/*        Cupiditate dolor ducimus est eum, fugit magnam nam non quasi quod. Blanditiis,*/}
        {/*        distinctio neque obcaecati omnis quisquam quo ullam unde.*/}
        {/*        Ad assumenda consequatur cumque esse facilis ipsa necessitatibus officiis quos tempora veniam?*/}
        {/*        A aliquam amet aperiam deserunt dolorem earum eveniet excepturi id incidunt necessitatibus*/}
        {/*        nesciunt nostrum pariatur quam quasi quibusdam, quidem quod rem repellat reprehenderit*/}
        {/*        saepe similique tempore voluptatibus. A, aliquam animi assumenda autem cupiditate earum esse explicabo,*/}
        {/*        illum ipsam ipsum laboriosam molestias nesciunt nobis nostrum numquam porro possimus quaerat quia*/}
        {/*        quidem quis sequi soluta tenetur totam, unde vel velit vero. Distinctio."*/}
        {/*    />*/}

        {/*    <Card*/}
        {/*        title="I'm an arrow Functional Component with props 4"*/}
        {/*        description="ilis ipsa necessitatibus officiis quos tempora veniam?*/}
        {/*        A aliquam amet aperiam deserunt dolorem earum eveniet excepturi id incidunt necessitatibus*/}
        {/*        nesciunt nostrum pariatur quam quasi quibusdam, quidem quod rem repellat reprehenderit*/}
        {/*        saepe similique tempore voluptatibus. A, aliquam animi assumenda autem cupiditate earum esse explicabo,*/}
        {/*        illum ipsam ipsum laboriosam molestias nesciunt no"*/}
        {/*    >*/}
        {/*        <p>This is a component composition</p>*/}
        {/*    </Card>*/}
        {/*    <UserList/>*/}
        {/*    <Card title="Counter Without State">*/}
        {/*        <CounterWithoutState/>*/}
        {/*    </Card>*/}

        {/*    <Card title="Counter With State">*/}
        {/*        <FunctionalComponentWithState/>*/}
        {/*    </Card>*/}

        {/*    <Card title="Counter With State With Class">*/}
        {/*        <ClassComponentWithState/>*/}
        {/*    </Card>*/}

        {/*    <Card title="Counter">*/}
        {/*        <Counter/>*/}
        {/*    </Card>*/}

        {/*    <Card title="Counter with more states">*/}
        {/*        <CounterWithMoreStates/>*/}
        {/*    </Card>*/}

        {/*    <Card title="Counter Advanced">*/}
        {/*        <CounterAdvanced/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <NameChanger/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <StateWithArray/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <CounterAdvancedWithCustomHook/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <NameChangerWithEffect/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <Timer/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <CountDown/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <OnlineStatus/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <AutoRedirect/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <WindowSize/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <FocusInput/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <CounterWithRef/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <StopWatch/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <ChatBot/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <LoginForm/>*/}
        {/*    </Card>*/}

        {/*    <Card title="">*/}
        {/*        <PreviousValue/>*/}
        {/*    </Card>*/}

        {/*    /!*</Layout>*!/*/}
        {/*</LayoutWithTitle>*/}



        <Routes>
            <Route path="/" element={<HomePage/>} />
            <Route path="timer?" element={<Timer/>} />
            <Route path="name-changer" element={<NameChanger/>} />

            <Route path="users">
                <Route path=":userId" element={<UserPage/>} />
            </Route>

            {/*<Route path="files/*" element={<File/>} />    κανει catch all απο τον φακελο files*/}
            {/*const params = useParams()*/}
            {/*const filePath = params["*"]*/}
        </Routes>

    </>
  )
}

export default App
