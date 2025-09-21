import ListUser from "./view/ListUser";
import Profile from "./view/Profile";
import Counter from "./view/Counter";
import RandomNumber from "./view/RandomNumber";
import ToggleTheme from "./view/ToggleTheme";
import ChangeState from "./view/ChangeState";
function App() {
  return (
    <div>
      <ListUser />
      <Profile />
      <Counter />
      <RandomNumber />
      <ToggleTheme />
      <ChangeState />
    </div>
  );
}

export default App;