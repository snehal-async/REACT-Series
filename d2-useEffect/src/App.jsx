// import React, { useState } from 'react'

// const App = () => {

//   const [file, setFile] = useState();

  // const handleFileSubmit=(e)=>{
  //   let url = e.target.files[0];

  //   let blob = URL.createObjectURL(url);
  //   console.log(blob);

  //   setFile(blob);
  // }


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

// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// const App = () => {

//   const [cityName, setCityName] = useState("");

//   const [weatherData, setWeatherData] = useState(null)

//   const [coordinates, setCoordinates] = useState(null)

//   const [isLoading, setIsLoading] = useState(false)

//   //This is API which provides coordinates to our city
//   let getCoordinates = async (city) => {
//     let res = await axios.get(
//       `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
//     );

//     console.log(res.data.results[0]);
//      setCoordinates(res.data.results[0]);
//   }

// //This API is dependant on coordinates
//   const fetchWeatherData = async () => {
    
//   try {
//       let res = await axios.get(
//         `https://api.open-meteo.com/v1/forecast?latitude=${coordinates?.latitude}&longitude=${coordinates?.longitude}&current_weather=true`
//       );
//       console.log("res temperature", res);
  
//       setWeatherData(res.data.current_weather.temperature);
  
//       setIsLoading(false);

      
//   } catch (error) {
//     console.log("Error while fetching temperature", error);
//   }
//     finally{
//       setIsLoading(false);
//     }
  
//   }

//   useEffect(() => {
//     if(coordinates) {
//       fetchWeatherData();
//     }
//    }, [coordinates]);
  

//   let handleTemperature = () => {
//     setWeatherData(null);
//     getCoordinates(cityName);
//     setIsLoading(true);
//   };

//   return (
//     <div>
      

//       <input
//       onChange={(e)=>{
//           setCityName(e.target.value);
//       }}
//       className='border-2 bg-blue-400 rounded p-2 m-4' 
//       type ="text" 
//       placeholder='Enter City Name' />
      
//       <button
//         onClick={handleTemperature}
//       className='p-2 bg-red-700 m-4 rounded border-xl'>
//         Temperature</button>

//         {isLoading && <h1>Loading Temperature...</h1>}

//       {weatherData && <h1 className='text-2xl'>
        
//         Temprateture is {weatherData}</h1>}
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
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#060a12] text-white selection:bg-sky-400/30 selection:text-white">
      {/* Subtle Pure CSS Entrance & Ambient Animations */}
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-7px);
          }
        }
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-fade-up {
          animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-fade-up-delay {
          animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spinSlow 28s linear infinite;
        }
      `}</style>

      {/* Dark Atmospheric Stormy Clouds Background */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Atmospheric Gradient & Readability Overlays */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-[#040812]/90 via-[#0a1220]/75 to-[#05080f]/92" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(125,170,220,0.2),transparent_48%),radial-gradient(ellipse_at_bottom_right,rgba(56,110,175,0.16),transparent_52%)]" />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-t from-[#03050a]/85 via-transparent to-[#03050a]/45" />

      {/* Main Full-Screen Responsive Shell */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col gap-6 px-4 py-5 sm:px-6 sm:py-7 lg:flex-row lg:items-stretch lg:gap-7 lg:px-10 lg:py-9">
        {/* LEFT GLASS SIDEBAR (Stacks below main dashboard on mobile for optimal UX) */}
        <aside className="order-2 flex w-full shrink-0 flex-col justify-between gap-5 rounded-[28px] border border-white/[0.12] bg-white/[0.045] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl animate-fade-up lg:order-1 lg:w-[310px] xl:w-[345px]">
          {/* Sidebar Top: Branding */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-sky-300/25 to-slate-500/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]">
                  <svg
                    className="h-6 w-6 text-sky-100"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                  </svg>
                </div>
                <div>
                  <h2 className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-lg font-semibold tracking-tight text-transparent">
                    WeatherApp
                  </h2>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                    Atmospheric UI
                  </p>
                </div>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-sky-300/80 shadow-[0_0_14px_rgba(125,211,252,0.85)]" />
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            {/* Decorative Weather Visualization Glass Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-sky-400/20 blur-2xl" />
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300/90">
                  Cloud Deck
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] tracking-wider text-slate-300">
                  Visual
                </span>
              </div>

              {/* Stylized Decorative Cloud & Halo SVG */}
              <div className="flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 220 120"
                  className="h-28 w-full max-w-[210px] animate-float-slow"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="cloudGradMain" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#64748b" stopOpacity="0.45" />
                    </linearGradient>
                    <linearGradient id="cloudGradBack" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#334155" stopOpacity="0.2" />
                    </linearGradient>
                    <radialGradient id="haloGlow" cx="50%" cy="45%" r="50%">
                      <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="122" cy="48" r="46" fill="url(#haloGlow)" />
                  <circle
                    cx="122"
                    cy="48"
                    r="23"
                    stroke="rgba(226,232,240,0.4)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle cx="122" cy="48" r="15" fill="rgba(224,242,254,0.22)" />
                  <path
                    d="M58 92h104c15 0 26-10 26-23 0-12-9-22-21-23-3-16-17-28-34-28-14 0-26 8-32 20-3-1-6-2-9-2-14 0-25 11-25 25 0 1 0 3 .2 4-11 2-19 10-19 20 0 11 10 7 9.8 7Z"
                    fill="url(#cloudGradBack)"
                  />
                  <path
                    d="M46 95h98c16.5 0 29-11 29-25.5 0-13.2-10-24.2-23-25.3-3.5-17.2-18.8-30.2-37.3-30.2-15.4 0-28.7 8.8-35 21.8-3.1-1.3-6.6-2-10.2-2-14.9 0-27 11.9-27 26.6 0 1.3.1 2.7.3 4-11.2 1.8-19.8 10.6-19.8 21.1C21 88.2 31.8 95 46 95Z"
                    fill="url(#cloudGradMain)"
                  />
                  <line
                    x1="34"
                    y1="106"
                    x2="186"
                    y2="106"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Decorative Globe / Location Illustration Glass Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-white/[0.055] to-white/[0.015] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300/90">
                  Global View
                </span>
                <svg
                  className="h-4 w-4 text-sky-200/80"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-20 w-20 animate-spin-slow text-slate-300/70"
                    fill="none"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      stroke="currentColor"
                      strokeWidth="1.1"
                      strokeOpacity="0.55"
                    />
                    <ellipse
                      cx="50"
                      cy="50"
                      rx="18"
                      ry="38"
                      stroke="currentColor"
                      strokeWidth="0.95"
                      strokeOpacity="0.45"
                    />
                    <ellipse
                      cx="50"
                      cy="50"
                      rx="38"
                      ry="14"
                      stroke="currentColor"
                      strokeWidth="0.95"
                      strokeOpacity="0.4"
                    />
                    <line
                      x1="12"
                      y1="50"
                      x2="88"
                      y2="50"
                      stroke="currentColor"
                      strokeWidth="0.9"
                      strokeOpacity="0.35"
                    />
                    <line
                      x1="50"
                      y1="12"
                      x2="50"
                      y2="88"
                      stroke="currentColor"
                      strokeWidth="0.9"
                      strokeOpacity="0.35"
                    />
                  </svg>
                  <span className="absolute h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_16px_rgba(125,211,252,0.95)]" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-100">
                    City Lookup
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Search any city worldwide to retrieve its current temperature readout.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Bottom: Decorative Minimal Glass Cards */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-2xl border border-white/[0.1] bg-white/[0.04] p-3.5 transition-colors duration-300 hover:bg-white/[0.07]">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
                Engine
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-100">
                Open-Meteo
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.1] bg-white/[0.04] p-3.5 transition-colors duration-300 hover:bg-white/[0.07]">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
                Display
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-100">
                Temp (°C)
              </p>
            </div>
          </div>
        </aside>

        {/* MAIN WEATHER DASHBOARD */}
        <main className="order-1 flex min-w-0 flex-1 flex-col gap-6 animate-fade-up-delay lg:order-2">
          {/* Top Glass Header Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/[0.11] bg-white/[0.045] px-5 py-4 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:px-7">
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-sky-200">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="truncate text-base font-semibold tracking-tight text-white sm:text-lg">
                    {coordinates?.name || cityName || "WeatherApp"}
                  </h1>
                  {coordinates?.country && (
                    <span className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                      {coordinates.country}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  {coordinates
                    ? "Selected city temperature overview"
                    : "Enter a city name below to get started"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <span
                className={`h-2 w-2 rounded-full ${
                  isLoading
                    ? "animate-pulse bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.9)]"
                    : "bg-slate-300/80"
                }`}
              />
              <span>{isLoading ? "Fetching..." : "WeatherApp"}</span>
            </div>
          </header>

          {/* Premium Glass Search Bar */}
          <section className="rounded-[24px] border border-white/[0.13] bg-white/[0.055] p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-300 focus-within:border-sky-300/40 focus-within:bg-white/[0.075]">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex flex-1 items-center">
                <svg
                  className="pointer-events-none absolute left-4 h-5 w-5 text-slate-300/75"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  onChange={(e) => {
                    setCityName(e.target.value);
                  }}
                  className="w-full rounded-2xl border border-transparent bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white placeholder-slate-400 outline-none transition-all duration-300 focus:border-white/15 focus:bg-white/[0.07] sm:text-base"
                  type="text"
                  placeholder="Enter City Name"
                />
              </div>

              <button
                onClick={handleTemperature}
                className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-sky-200/30 bg-gradient-to-r from-sky-400/25 via-sky-300/20 to-slate-200/20 px-6 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_8px_28px_rgba(14,116,144,0.28),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-[1.015] hover:border-sky-200/50 hover:from-sky-400/35 hover:via-sky-300/30 hover:to-slate-200/30 hover:shadow-[0_12px_34px_rgba(56,189,248,0.35)] active:scale-[0.985] sm:text-base"
              >
                <svg
                  className="h-4.5 w-4.5 text-sky-100 transition-transform duration-300 group-hover:rotate-12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span>Temperature</span>
              </button>
            </div>
          </section>

          {/* Central Hero Weather Card */}
          <section className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[32px] border border-white/[0.13] bg-gradient-to-br from-white/[0.085] via-white/[0.04] to-white/[0.015] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl sm:p-9 lg:p-11">
            {/* Ambient Internal Glow Effects */}
            <div className="pointer-events-none absolute -top-24 right-8 h-64 w-64 rounded-full bg-sky-300/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-slate-400/15 blur-3xl" />

            {/* Hero Card Header */}
            <div className="relative z-10 flex items-start justify-between gap-6">
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sky-200/80">
                  WeatherApp • Current Reading
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5 text-slate-200">
                  <svg
                    className="h-5 w-5 shrink-0 text-sky-200/90"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="break-words text-xl font-medium tracking-tight text-white sm:text-2xl">
                    {coordinates?.name || "Awaiting City"}
                  </span>
                </div>
              </div>

              {/* Subtle Decorative Weather Emblem */}
              <div className="hidden shrink-0 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] sm:flex">
                <svg
                  className="h-14 w-14 text-slate-200/85 animate-float-slow"
                  viewBox="0 0 64 64"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="heroCloud" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.45" />
                    </linearGradient>
                  </defs>
                  <circle cx="42" cy="22" r="10" fill="rgba(186,230,253,0.28)" />
                  <circle
                    cx="42"
                    cy="22"
                    r="14"
                    stroke="rgba(224,242,254,0.25)"
                    strokeWidth="1"
                  />
                  <path
                    d="M18 46h28c6 0 10-4.2 10-9.5S52 27 46 27c-1.3-6.5-7-11-13.8-11-5.8 0-10.7 3.3-13 8.1-1-.3-2.1-.5-3.2-.5-5.5 0-10 4.4-10 9.9 0 .5 0 1 .1 1.5C2.5 36.2 0 39.2 0 42.5 0 44.5 8 46 18 46Z"
                    fill="url(#heroCloud)"
                  />
                </svg>
              </div>
            </div>

            {/* Hero Center Dynamic Display */}
            <div className="relative z-10 my-10 flex min-h-[170px] flex-col items-start justify-center sm:my-12">
              {isLoading && (
                <div className="flex flex-col items-start gap-4 animate-fade-up">
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-14 w-14 items-center justify-center">
                      <span className="absolute inset-0 rounded-full border-2 border-white/10" />
                      <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-sky-300 border-r-slate-200/70" />
                      <span className="h-3 w-3 animate-pulse rounded-full bg-sky-200/90" />
                    </div>
                    <div>
                      <h1 className="bg-gradient-to-r from-white via-sky-100 to-slate-300 bg-clip-text text-2xl font-light tracking-tight text-transparent sm:text-3xl">
                        Loading Temperature...
                      </h1>
                      <p className="mt-1 text-sm text-slate-400">
                        Connecting to Open-Meteo service
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {weatherData && (
                <div className="w-full animate-fade-up">
                  <div className="flex flex-wrap items-start gap-2 sm:gap-3">
                    <h1 className="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-7xl font-extralight leading-none tracking-[-0.04em] text-transparent sm:text-8xl xl:text-[118px]">
                      {weatherData}
                    </h1>
                    <span className="mt-2 bg-gradient-to-b from-sky-200 to-slate-400 bg-clip-text text-3xl font-light text-transparent sm:mt-4 sm:text-4xl">
                      °C
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-slate-300/90 sm:text-base">
                    Temperature is {weatherData}°C
                  </p>
                </div>
              )}

              {!isLoading && !weatherData && (
                <div className="flex flex-col items-start gap-3">
                  <div className="flex items-start gap-2">
                    <span className="bg-gradient-to-b from-white/75 via-slate-200/45 to-slate-500/25 bg-clip-text text-7xl font-extralight leading-none tracking-[-0.04em] text-transparent sm:text-8xl xl:text-[112px]">
                      --
                    </span>
                    <span className="mt-2 text-3xl font-light text-slate-400/70 sm:mt-3 sm:text-4xl">
                      °C
                    </span>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-slate-300/80 sm:text-base">
                    Search any city using the bar above and click{" "}
                    <span className="font-medium text-sky-200">Temperature</span>{" "}
                    to view its current temperature reading.
                  </p>
                </div>
              )}
            </div>

            {/* Hero Bottom Glass Details Row (Genuine Existing State & Metadata Only) */}
            <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.1] bg-white/[0.04] p-4 backdrop-blur-md transition-colors duration-300 hover:border-white/[0.18] hover:bg-white/[0.065]">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                  Latitude
                </p>
                <p className="mt-1.5 text-lg font-light tracking-tight text-white">
                  {coordinates?.latitude !== undefined
                    ? coordinates.latitude
                    : "—"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.1] bg-white/[0.04] p-4 backdrop-blur-md transition-colors duration-300 hover:border-white/[0.18] hover:bg-white/[0.065]">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                  Longitude
                </p>
                <p className="mt-1.5 text-lg font-light tracking-tight text-white">
                  {coordinates?.longitude !== undefined
                    ? coordinates.longitude
                    : "—"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.1] bg-white/[0.04] p-4 backdrop-blur-md transition-colors duration-300 hover:border-white/[0.18] hover:bg-white/[0.065]">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                  Source
                </p>
                <p className="mt-1.5 text-lg font-light tracking-tight text-white">
                  Open-Meteo
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App