import './index.css'

const MatchCard = props => {
  const {details} = props

  return (
    <li className="match-card">
      <img
        src={details.competing_team_logo}
        alt={`competing team ${details.competing_team}`}
        className="team-logo"
      />

      <p className="team-name">{details.competing_team}</p>

      <p className="result">{details.result}</p>

      <p className="status">{details.match_status}</p>
    </li>
  )
}

export default MatchCard
