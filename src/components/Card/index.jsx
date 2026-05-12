import './style.css'
import alienLogo from '../../assets/images/mdi_alien-outline.svg'
import heartLogo from '../../assets/images/mingcute_heartbeat-line.svg'
import planetLogo from '../../assets/images/ri_planet-line.svg'

export const Card = ({image, name, specie, status, location}) => {

    return (
        <div className="card-characters">
            <img src={image} alt={name} />
            <h3>{name}</h3>

            <div className="description-characters">
                <ul>
                    <li>
                        <img src={alienLogo} alt="" />
                        {specie}
                    </li>
                    <li>
                        <img src={heartLogo} alt="" />
                        {status}
                    </li>
                    <li>
                        <img src={planetLogo} alt="" />
                        {location}
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Card;