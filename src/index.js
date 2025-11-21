import React from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom'

import './style.css'
import MakeadigitalagencywebsitethatcontainskillsWebsiteD from './views/makeadigitalagencywebsitethatcontainskills-website-d'
import NotFound from './views/not-found'

const App = () => {
  return (
    <Router>
      <Switch>
        <Route
          component={MakeadigitalagencywebsitethatcontainskillsWebsiteD}
          exact
          path="/"
        />
        <Route component={NotFound} path="**" />
        <Redirect to="**" />
      </Switch>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
