import { useState } from 'react'

const Header = () => <div><h1>give feedback</h1></div>

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const StatisticLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td> <td>{value}</td>
    </tr>
  )
}

const Statistics = (props) => {
  function average(arr) {
    return arr.reduce((sum, n) => sum + n, 0) / arr.length || 0
  }

  function positive(arr) {
    return arr.length ? (arr.filter(x => x === 1).length / arr.length) * 100 : 0
  }
  
  if (props.all.length === 0) {
    return (
      <div>
        <p>No feedback given</p>
      </div>
    )
  } 

  return (
    <div>
      <table>
        <StatisticLine text='good' value={props.good} />
        <StatisticLine text='neutral' value={props.neutral} />
        <StatisticLine text='bad' value={props.bad} />
        <StatisticLine text='all' value={props.all.length} />
        <StatisticLine text='average' value={average(props.all)} />
        <StatisticLine text='positive' value={`${positive(props.all)} %`} />
      </table>      
    </div>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [all, setAll] = useState([])

  const handleGoodClick = () => {
    const newGood = good + 1
    setAll(all.concat(1))
    setGood(newGood)
  }

  const handleNeutralClick = () => {
    const newNeutral = neutral + 1
    setAll(all.concat(0))
    setNeutral(newNeutral)
  }
  
  const handleBadClick = () => {
    const newBad = bad + 1
    setAll(all.concat(-1))
    setBad(newBad)
  }

  return (
    <div>
      <Header />
      <Button onClick = {handleGoodClick} text='good' />
      <Button onClick = {handleNeutralClick} text='neutral' />
      <Button onClick = {handleBadClick} text='bad' />
      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} all={all} />
    </div>
  )
}

export default App