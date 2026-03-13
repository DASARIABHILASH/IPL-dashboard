// Write your code here
import TeamCard from '../TeamCard'
import './index.css'

const Home = () => (
  <div className="div1">
    <div className="div2">
      <img
        src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
        alt="ipl logo"
        className="logo1"
      />
      <h1 className="h1">IPL Dashboard</h1>
    </div>
    <TeamCard />
  </div>
)
export default Home
