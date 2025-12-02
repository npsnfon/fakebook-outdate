import React, { Component } from 'react'
import * as allRoutes from './index'
import rolesConfig from '../../config/roles'
import { Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom'
import withRouter from './withRouter';

class PrivateRoute extends Component {
  constructor(props) {
    super(props)
    this.state = {
      allowedRoutes: []
    }
  }

  componentDidMount() {
    let role = this.props.role
    if (role) {
      this.setState({
        allowedRoutes: rolesConfig[role].routes
      })
    } else {
      this.props.router.navigate('/login');
    }
  }

  render() {
    return (
      <>
        {this.state.allowedRoutes.map(route => {
          const Component = allRoutes[route.component];
          return (
            <Route
              exact
              path={route.url}
              element={<Component />}
              key={route.url}
            />
          );
        })}
        {this.props.role === "guest" ? <Navigate to='/login' /> : null}
      </>
    )
  }
}

export default withRouter(PrivateRoute);
