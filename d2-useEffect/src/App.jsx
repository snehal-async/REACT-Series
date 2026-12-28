// import React, { useState } from 'react'

// const App = () => {

//   const [file, setFile] = useState();

//   // const handleFileSubmit=(e)=>{
//   //   let url = e.target.files[0];

//   //   let blob = URL.createObjectURL(url);
//   //   console.log(blob);

//   //   setFile(blob);
//   // }


//   const handleChange = (e) => {
//     let path = e.target.files[0];
//     let blob = URL.createObjectURL(path);
//     setFile(blob);
//     }

//   return (
//     <div>
//       <input className='p-4 bg-blue-500 rounded border-2xl m-4'
//       onChange={handleChange}
//        type="file" />
      
//       <img width={400} height={400} 
//       src={file} alt="" />

//     </div>
//   )
// }

// export default App

import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [cityName, setCityName] = useState("");

  const [weatherData, setWeatherData] = useState(null)

  const [coordinates, setCoordinates] = useState(null)

  const [isLoading, setIsLoading] = useState(false)

  //This is API which provides coordinates to our city
  let getCoordinates = async (city) => {
    let res = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );

    console.log(res.data.results[0]);
     setCoordinates(res.data.results[0]);
  }

//This API is dependant on coordinates
  const fetchWeatherData = async () => {
    
  try {
      let res = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${coordinates?.latitude}&longitude=${coordinates?.longitude}&current_weather=true`
      );
      console.log("res temperature", res);
  
      setWeatherData(res.data.current_weather.temperature);
  
      setIsLoading(false);

      
  } catch (error) {
    console.log("Error while fetching temperature", error);
  }
    finally{
      setIsLoading(false);
    }
  
  }

  useEffect(() => {
    if(coordinates) {
      fetchWeatherData();
    }
   }, [coordinates]);
  

  let handleTemperature = () => {
    setWeatherData(null);
    getCoordinates(cityName);
    setIsLoading(true);
  };

  return (
    <div>
      

      <input
      onChange={(e)=>{
          setCityName(e.target.value);
      }}
      className='border-2 bg-blue-400 rounded p-2 m-4' 
      type ="text" 
      placeholder='Enter City Name' />
      
      <button
        onClick={handleTemperature}
      className='p-2 bg-red-700 m-4 rounded border-xl'>
        Temperature</button>

        {isLoading && <h1>Loading Temperature...</h1>}

      {weatherData && <h1 className='text-2xl'>
        
        Temprateture is {weatherData}</h1>}
    </div>
  )
}

export default App
