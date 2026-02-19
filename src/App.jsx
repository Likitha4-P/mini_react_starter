import Card from './components/card.jsx'

const App = () => {


  // Defining an array of objects
  const travelPlaces = [
  {
    image:"https://assets.architecturaldigest.in/photos/60082797345ead69c9c1b143/master/w_1600%2Cc_limit/panorama-glass-lodge-iceland-6.jpg",
    placeName: "Iceland Cabin",
    pricePerNight: 680,
    shortInfo: "Cozy, secluded retreats designed to blend into the dramatic natural landscape, panoramic windows for northern lights, and private geothermal hot tubs. Perfect for stargazing and unwinding in nature.",
    daysToSpend: 3,
    ratings: 4.8
  },
  {
     image:"https://images.squarespace-cdn.com/content/v1/5ff9bd78fcd25633938f5fd5/1702934026417-YHEXOPKD0BA6VI73YNL2/1-Chalet-evening-lit-up-looking-towards-Tasch-copy.jpg",
    placeName: "Swiss Alps Chalet",
    pricePerNight: 450,
    shortInfo: "Rustic wooden chalet nestled in the snowy Alps, offering ski-in/ski-out access and breathtaking mountain views. Ideal for winter sports lovers and mountain explorers.",
    daysToSpend: 4,
    ratings: 4.7
  },
  {
     image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAThCa59z4yBTK9zyj5uslo82SOGtTIjdKqw&s",
    placeName: "Maldives Water Villa",
    pricePerNight: 900,
    shortInfo: "Overwater villa with glass floors, private deck, and direct lagoon access in a tropical paradise. A dream escape for honeymooners and luxury seekers.",
    daysToSpend: 5,
    ratings: 4.9
  },
  {
    image:"https://images.unsplash.com/photo-1696519669458-1b86d559bebb?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8",
    placeName: "Santorini Cliff House",
    pricePerNight: 350,
    shortInfo: "Whitewashed cliffside home overlooking the Aegean Sea, famous for sunsets and romantic vibes. A perfect blend of culture, relaxation, and scenic beauty.",
    daysToSpend: 3,
    ratings: 4.8
  },
  {
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCfL5L7s0rJKqiENkplZpV-Nn5YVitymjSkA&s",
    placeName: "Tokyo Capsule Stay",
    pricePerNight: 80,
    shortInfo: "Compact, futuristic capsule hotel in the heart of Tokyo, perfect for budget travelers and tech enthusiasts. Great for experiencing Japan’s fast-paced city life.",
    daysToSpend: 2,
    ratings: 4.4
  },
  {
    image:"https://media-cdn.tripadvisor.com/media/photo-s/2e/db/5b/d5/luxury-suite-verandah.jpg",
    placeName: "Kenya Safari Lodge",
    pricePerNight: 300,
    shortInfo: "Luxury lodge in the savannah with guided safari tours, wildlife viewing, and cultural experiences. A thrilling adventure for nature lovers and explorers.",
    daysToSpend: 4,
    ratings: 4.6
  }
];
  return (
    <>
   
    <div className="container"> {/*container to store all cards*/}
      {/*Mapping each object in the array to show a card*/}
      {travelPlaces.map((place,idx) => (    
        
          <Card key={idx} id={idx}  place={place}/>
      ))}
     
    </div>
    </>

    
  )
}

export default App
