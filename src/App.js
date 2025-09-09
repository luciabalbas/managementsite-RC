import { Route, Switch, BrowserRouter } from 'react-router-dom'

// styles
import './App.css'

// pages & components
import Dashboard from './pages/dashboard/Dashboard'
import Create from './pages/create/Create'
import Login from './pages/login/Login'
import Project from './pages/project/Project'
import Signup from './pages/signup/Signup'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Sidebar />
        <div className='container'>
          <Navbar />
          <Switch>
            <Route exact path='/' component={Dashboard} />
            <Route exact path='/create' component={Create} />
            <Route exact path='/login' component={Login} />
            <Route exact path='/project/:id' component={Project} />
            <Route exact path='/signup' component={Signup} />
          </Switch>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App