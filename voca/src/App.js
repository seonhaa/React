import Header from "./component/Header";
import DayList from "./component/DayList";
import Day from "./component/Day";
import CreateWord from "./component/CreateWord";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import EmptyPage from "./component/EmptyPage";
import CreateDay from "./component/CreateDay";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Switch>
          <Route exact path="/">
            <DayList />
          </Route>

          <Route path="/day/:day">
            <Day />
          </Route>

          <Route path="/create_word">
            <CreateWord />
          </Route>

          <Route path="/create_day">
            <CreateDay />
          </Route>

          {/* 다른 주소일 경우 처음으로 돌아가기 (가장 밑에 적혀있어야 함) */}
          <Route>
            <EmptyPage />
          </Route>
        </Switch>
      </div>
    </BrowserRouter>
  );
}

export default App;
