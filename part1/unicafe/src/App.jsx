import { useState } from 'react'

const StatisticLine = (props) => {
  return(
    <tr>
      <td>{props.text}</td>
      <td>{props.value}{props.add}</td>
    </tr>
  )
}
const Button = (props) => {
  return(
      <button onClick={props.onClick}>{props.text}</button>
  )
}
const Statistics = (props) => {

  if (props.all === 0) {
    return <div>No feedback given</div>
  }

  return (
    <table>
      <StatisticLine text = "good" value = {props.good} />
      <StatisticLine text = "neutral" value = {props.neutral} />
      <StatisticLine text = "bad" value = {props.bad} />
      <StatisticLine text = "all" value = {props.all} />
      <StatisticLine text = "average" value = {props.average} />
      <StatisticLine text = "positive" value = {props.positive} add ="%" />
    </table>
  )
}
const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const all = good + neutral + bad
  const average = (good - bad) / all
  const positive = (good / all) * 100

  const handleGoodClick = () => {
    setGood(good + 1)
  }
  const handleNeutralClick = () => {
    setNeutral(neutral + 1)
  }
  const handleBadClick = () => {
    setBad(bad + 1)
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleGoodClick} text="good" />
      <Button onClick={handleNeutralClick} text="neutral" />
      <Button onClick={handleBadClick} text="bad" />

      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} all={all} average={average} positive={positive} />
    </div>
  )
}

export default App