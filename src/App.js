import {Component} from 'react'
import Events from './components/Events'
import ActiveEventRegistrationDetails from './components/ActiveEventRegistrationDetails'
import './App.css'

class App extends Component {
  state = {activeEventStatus: ''}

  onClickEvent = status => {
    this.setState({activeEventStatus: status})
  }

  render() {
    const {activeEventStatus} = this.state

    return (
      <div className="app-container">
        <Events onClickEvent={this.onClickEvent} />

        <ActiveEventRegistrationDetails status={activeEventStatus} />
      </div>
    )
  }
}

export default App
