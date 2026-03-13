// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import './index.css'

class TeamCard extends Component {
  state = {list: [], ischecking: true}

  componentDidMount() {
    this.getdata1()
  }

  getdata1 = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const newList = data.teams.map(each => ({
      id: each.id,
      name: each.name,
      teamImageUrl: each.team_image_url,
    }))
    this.setState({list: newList, ischecking: false})
  }

  render() {
    const {list, ischecking} = this.state
    return (
      <div className="div3">
        {ischecking ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          list.map(each => (
            <Link
              to={`/team-matches/${each.id}`}
              className="item-link"
              key={each.id}
            >
              <div key={each.id} className="div4">
                <img
                  src={each.teamImageUrl}
                  alt={each.name}
                  className="logo2"
                />
                <h1 className="h2">{each.name}</h1>
              </div>
            </Link>
          ))
        )}
      </div>
    )
  }
}
export default TeamCard
