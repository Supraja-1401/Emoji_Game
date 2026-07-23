// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {score, isWon, playAgain} = props

  const heading = isWon ? 'You Won' : 'You Lose'

  const scoreLabel = isWon ? 'Best Score' : 'Score'

  const scoreValue = isWon ? 12 : score

  const imageUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const onClickPlayAgain = () => {
    playAgain()
  }

  return (
    <div className="result-card">
      <div className="result-text-container">
        <h1>{heading}</h1>

        <p>{scoreLabel}</p>

        <p>{scoreValue}/12</p>

        <button
          type="button"
          className="play-again-button"
          onClick={onClickPlayAgain}
        >
          Play Again
        </button>
      </div>

      <img src={imageUrl} alt="win or lose" className="result-image" />
    </div>
  )
}

export default WinOrLoseCard
