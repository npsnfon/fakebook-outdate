import React, { Component } from 'react'
import { Row, Col, Button, Avatar, Dropdown, Menu } from 'antd'
import { Link } from 'react-router-dom';
import withRouter from '../routes/withRouter';
import { connect } from 'react-redux'
import { logout } from '../../redux/actions/actions'
import logo from '../../images/logo.png'

class NavBar extends Component {
  handleLogout = () => {
    this.props.logout()
    this.props.router.navigate('/')
    window.location.reload(true);
  }

  render() {
    const menu = {
      items: [
        {
          key: '1',
          label: <Link to="/friends">ดูรายชื่อเพื่อน</Link>,
        },
        {
          key: '2',
          label: <Link to="/changepassword">เปลี่ยนรหัสผ่าน</Link>,
        },
        {
          key: '3',
          label: <Link onClick={() => this.handleLogout()} to='#'>ออกจากระบบ</Link>,
        },
      ]
    };

    return (
      <Row style={{ height: '100%' }} type="flex" align="middle">
        <Col span={4} style={{ height: '100%' }} type="flex" align="end">
          <Link to="/">
            <img src={logo} alt="Logo Fakebook" style={{ height: '5vh' }} />
          </Link>
        </Col>
        <Col span={20}>
          <Row type="flex" justify="end">
            <Col span={4} type="flex" align="end">
              <Avatar
                src={this.props.user.profilePic}
              />
            </Col>
            <Dropdown menu={menu}>
              <Col span={6} type="flex" align="start">
                <Link to="/my-profile">
                  <Button type="link">{this.props.user.name}</Button>
                </Link>
              </Col>
            </Dropdown>
          </Row>
        </Col>
      </Row>
    )
  }
}

const mapStateToProps = (state) => {
  return {
    user: state.user
  }
}

const mapDispatchToProps = {
  logout: logout
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(NavBar))