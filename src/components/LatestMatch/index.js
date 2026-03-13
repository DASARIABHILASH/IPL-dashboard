import './index.css'

const LatestMatch = props => {
  const {details} = props

  return (
    <div className="latest-match-container">
      <h1 className="latest-heading">Latest Match</h1>

      <div className="latest-match-card">
        <div>
          <p className="team">{details.competing_team}</p>
          <p className="date">{details.date}</p>
          <p className="venue">{details.venue}</p>
          <p className="result">{details.result}</p>
        </div>

        <img
          src={details.competing_team_logo}
          alt={`latest match ${details.competing_team}`}
          className="latest-logo"
        />

        <div>
          <p>First Innings: {details.first_innings}</p>
          <p>Second Innings: {details.second_innings}</p>
          <p>Man Of The Match: {details.man_of_the_match}</p>
          <p>Umpires: {details.umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
