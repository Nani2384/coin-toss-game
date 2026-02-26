import {useState} from 'react'
import './index.css'

const CoinToss = () => {
  const [total, setTotal] = useState(0)
  const [heads, setHeads] = useState(0)
  const [tails, setTails] = useState(0)
  const [imageUrl, setImageUrl] = useState(
    'https://assets.ccbp.in/frontend/react-js/heads-img.png',
  )

  const onTossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2)

    if (tossResult === 0) {
      setImageUrl('https://assets.ccbp.in/frontend/react-js/heads-img.png')
      setHeads(prev => prev + 1)
    } else {
      setImageUrl('https://assets.ccbp.in/frontend/react-js/tails-img.png')
      setTails(prev => prev + 1)
    }

    setTotal(prev => prev + 1)
  }

  return (
    <div className="bg-container">
      <div className="card">
        <h1 className="title">Coin Toss Game</h1>
        <p className="subtitle">Heads (or) Tails</p>
        <img src={imageUrl} alt="toss result" className="coin-img" />

        <div className="button-container">
          <button type="button" className="toss-btn" onClick={onTossCoin}>
            Toss Coin
          </button>
        </div>

        <div className="count-container">
          <p>Total: {total}</p>
          <p>Heads: {heads}</p>
          <p>Tails: {tails}</p>
        </div>
      </div>
    </div>
  )
}

export default CoinToss
