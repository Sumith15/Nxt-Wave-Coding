// Write your code here
import './index.css'
import {Component} from 'react'

class CoinToss extends Component {
  state = {TossVal: 0, headTotal: 0, TailTotal: 0}

  onToss = () => {
    const tossResult = Math.floor(Math.random() * 2)
    if (tossResult === 0) {
      this.setState(prevState => ({headTotal: prevState.headTotal + 1}))
    } else {
      this.setState(prevState => ({
        TossVal: 1,
        TailTotal: prevState.TailTotal + 1,
      }))
    }
  }

  render() {
    const {TossVal, TailTotal, headTotal} = this.state

    return (
      <div className="back">
        <div className="main">
          <h1>Coin Toss Game</h1>
          <p>Heads (or) Tails</p>
          <img
            src={
              TossVal === 0
                ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
            }
            alt="toss result"
            className="img11"
          />
          <button className="but" onClick={this.onToss}>
            Toss Coin
          </button>

          <div className="para">
            <p>Total: {TailTotal + headTotal}</p>
            <p>Heads: {headTotal}</p>
            <p>Tails: {TailTotal}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
