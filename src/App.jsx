import { useEffect, useRef, useState } from 'react'
import Card from './Components/Card'
import InformationPage from './InformationPage';
import Header from './Components/Header';


function App() {

  const [countriesData,setCountiesData] = useState([]);

  const [informationMode,setInformationMode] = useState(false);

  const [informationCurrentCountry,setInformationCurrentCountry] = useState('Germany');

  const [fetchURL, setFetchURL] = useState("https://restcountries.com/v3.1/independent?fields=name,population,region,capital,flags");

  useEffect(()=>{
    fetch(fetchURL).
    then(r=>r.json()).then(r=>{
      setCountiesData(r);
    })
  },[fetchURL])

  function dataChecker() {
    if(countriesData.status!=404) {
      return countriesData.map((el,inx)=>(
          <Card key={inx}
          flag={el?.flags?.svg}
          name={el?.name?.common}
          population={el?.population}
          region={el?.region}
          capital={el?.capital}
          handleInformation={setInformationMode}
          handleInformationCountry={setInformationCurrentCountry}
          />
      )) 
    }  else {
      return (
        <div className='flex items-center justify-center w-full h-full flex-col mx-auto row-span-full col-span-full min-h-[400px]'>
          <svg width="65" height="65" className='text-red-500' viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.877075 7.49988C0.877075 3.84219 3.84222 0.877045 7.49991 0.877045C11.1576 0.877045 14.1227 3.84219 14.1227 7.49988C14.1227 11.1575 11.1576 14.1227 7.49991 14.1227C3.84222 14.1227 0.877075 11.1575 0.877075 7.49988ZM7.49991 1.82704C4.36689 1.82704 1.82708 4.36686 1.82708 7.49988C1.82708 10.6329 4.36689 13.1727 7.49991 13.1727C10.6329 13.1727 13.1727 10.6329 13.1727 7.49988C13.1727 4.36686 10.6329 1.82704 7.49991 1.82704ZM9.85358 5.14644C10.0488 5.3417 10.0488 5.65829 9.85358 5.85355L8.20713 7.49999L9.85358 9.14644C10.0488 9.3417 10.0488 9.65829 9.85358 9.85355C9.65832 10.0488 9.34173 10.0488 9.14647 9.85355L7.50002 8.2071L5.85358 9.85355C5.65832 10.0488 5.34173 10.0488 5.14647 9.85355C4.95121 9.65829 4.95121 9.3417 5.14647 9.14644L6.79292 7.49999L5.14647 5.85355C4.95121 5.65829 4.95121 5.3417 5.14647 5.14644C5.34173 4.95118 5.65832 4.95118 5.85358 5.14644L7.50002 6.79289L9.14647 5.14644C9.34173 4.95118 9.65832 4.95118 9.85358 5.14644Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
          Contry not found
        </div>
      )
      
    }
  };

  let countriesResult = dataChecker();

  function handleRegion(region) {
    console.log(region);
    
    switch(region) {
      case "all":
        setFetchURL("https://restcountries.com/v3.1/independent?fields=name,population,region,capital,flags");
        break;
      case "africa":
        setFetchURL("https://restcountries.com/v3.1/region/africa?fields=name,population,region,capital,flags");
        break
      case "asia":
        setFetchURL("https://restcountries.com/v3.1/region/asia?fields=name,population,region,capital,flags");
        break
      case "america":
        setFetchURL("https://restcountries.com/v3.1/region/america?fields=name,population,region,capital,flags");
        break
      case "europe":
        setFetchURL("https://restcountries.com/v3.1/region/europe?fields=name,population,region,capital,flags");
        break
      case "oceania":
        setFetchURL("https://restcountries.com/v3.1/region/oceania?fields=name,population,region,capital,flags");
        break
      
    }
  };

  let searchRef = useRef("");

  function searchCountry(evt) {
    evt.preventDefault();
    if(searchRef.current.value.trim()!="") {
      setFetchURL(`https://restcountries.com/v3.1/name/${searchRef.current.value}`)
    } else {
      setFetchURL("https://restcountries.com/v3.1/independent?fields=name,population,region,capital,flags")
    }
  }

  return (
    <>
    <Header/>

    {
      !informationMode && <div className='mx-auto flex justify-between items-center max-w-[1440px] mt-8 px-4 md:px-20'>
      <form onSubmit={(evt)=>searchCountry(evt)} className="input">
      <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2.5"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
        <input ref={searchRef} type="input" className="grow" placeholder="Search" />
        <kbd className="kbd kbd-sm">Enter</kbd>
      </form>
     <select className='select' onChange={(e)=>{
      handleRegion(e.target.value);
     }}>
      <option value="all">Filter by Region: None</option>
      <option value="africa">Africa</option>
      <option value="america">America</option>
      <option value="asia">Asia</option>
      <option value="europe">Asia</option>
      <option value="oceania">Oceania</option>
     </select>
    </div>
    }

    <div className='max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5 py-8 px-[20px] md:px-[80px]' style={{display:!informationMode?"grid":"none"}}>
      {
        !informationMode && countriesResult
      }
    </div>

    <div className='max-w-[1440px] w-full flex gap-5 py-8 mx-auto px-[20px] md:px-[80px]'>
      {
        informationMode && <InformationPage name={informationCurrentCountry} handleInformation={setInformationMode}handleInformationCountry={setInformationCurrentCountry}/>
      }
    </div>

    </>
  )
}

export default App
