import {Component} from "react"

import "./index.css"

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

class Capitals extends Component{
    state={activeId:countryAndCapitalsList[0].id}

    onSelect = (event) => {
        this.setState({activeId:event.target.value})
    }

    getCountry = () => {
        const {activeId} = this.state
        const gettingCountry = countryAndCapitalsList.find(each => each.id === activeId)

        return gettingCountry.country
    }

    render(){
        const {activeId} = this.state
        const country = this.getCountry(activeId)
        return(
            <div className="country-capital-container">
                <div className="display-container">
                    <h1 className="app-heading">Countries and Capitals</h1>
                    <div className="select-container">
                        <select value={activeId} onChange={this.onSelect} className="select-element">
                            {countryAndCapitalsList.map(each => (
                                <option key={each.id} value={each.id} className="option-element">
                                    {each.capitalDisplayText}
                                </option>
                            ))}
                        </select>
                        <p className="app-paragraph">is capital of which country?</p>
                    </div>
                    <p>{country}</p>
                </div>
            </div>
        )
    }
}

export default Capitals