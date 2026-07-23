/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'

import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojisList: [],
    score: 0,
    topScore: 0,
    isGameFinished: false,
  }

  shuffleList = list => [...list].sort(() => Math.random() - 0.5)

  clickedEmoji = id => {
    const {emojisList} = this.props
    const {clickedEmojisList, score, topScore} = this.state

    // Lose Game
    if (clickedEmojisList.includes(id)) {
      this.setState({
        isGameFinished: true,
        topScore: Math.max(score, topScore),
      })
      return
    }

    const newClickedList = [...clickedEmojisList, id]
    const newScore = score + 1

    // Win Game
    if (newScore === emojisList.length) {
      this.setState({
        clickedEmojisList: newClickedList,
        score: newScore,
        topScore: Math.max(newScore, topScore),
        isGameFinished: true,
      })
    } else {
      this.setState({
        clickedEmojisList: newClickedList,
        score: newScore,
      })
    }
  }

  playAgain = () => {
    this.setState({
      clickedEmojisList: [],
      score: 0,
      isGameFinished: false,
    })
  }

  render() {
    const {emojisList} = this.props

    const {score, topScore, isGameFinished} = this.state

    const shuffledList = this.shuffleList(emojisList)

    return (
      <div className="emoji-game-bg">
        <NavBar
          score={score}
          topScore={topScore}
          isGameFinished={isGameFinished}
        />

        <div className="game-body">
          {isGameFinished ? (
            <WinOrLoseCard
              score={score}
              isWon={score === emojisList.length}
              playAgain={this.playAgain}
            />
          ) : (
            <ul className="emoji-list">
              {shuffledList.map(eachEmoji => (
                <EmojiCard
                  key={eachEmoji.id}
                  emojiDetails={eachEmoji}
                  clickedEmoji={this.clickedEmoji}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
