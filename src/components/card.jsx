
import { CalendarClock, Star } from 'lucide-react';




const card = ({id,place}) => {
    
    return (

    
       <div className="card">
        
            <img src={place.image} alt="image" />
            <div className='headings'>
                <h4>{place.placeName}</h4>
                <h5>${place.pricePerNight} per night</h5>

            </div>

            <p>
               {place.shortInfo}
            </p>

            <div className='details'>
                <div>
                    <span className="inner">
                        <p>Days</p> 
                    <span><CalendarClock color="red"  style={{height:'18px'}}/> </span>
                    </span>
                    <p>{place.daysToSpend}</p>
                </div>
               
                <div>
                    <span className="inner">
                        <p>Ratings</p> 
                    <span><Star color='#054307' strole-width={45} style={{height:'18px'}}/> </span>
                    </span>
                    <p>{place.ratings}</p>
                </div>
                
            </div>

            <button>Reserve</button>

       </div>


    )
}

export default card
