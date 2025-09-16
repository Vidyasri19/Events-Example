// Write your code here
import './index.css'

const EventItem = props => {
  const {eventDetails, onClickEvent} = props
  const {imageUrl, name, location, registrationStatus} = eventDetails

  const onClickCard = () => {
    onClickEvent(registrationStatus)
  }

  return (
    <li className="event-item">
      <button type="button" className="event-button" onClick={onClickCard}>
        <img src={imageUrl} alt="event" className="event-image" />
      </button>
      <p className="event-name">{name}</p>
      <p className="event-location">{location}</p>
    </li>
  )
}

export default EventItem
