import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import AppNavbar from "./components/navbar.component";
import PostList from "./components/post-list.component";
import Http404 from "./components/http404.component";

function App() {
  return (
    <Router>
      <AppNavbar />
      <br/>
      <Switch>
        <Route path="/" exact component={PostList}/>
        <Route component={Http404}/>
      </Switch>
    </Router>
  );
}
 
export default App;
