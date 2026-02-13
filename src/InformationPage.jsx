import { useEffect, useState } from "react"

export default function InformationPage({name,handleInformation}) {
  
  const [informationData,setInformationData] = useState({});

  const [loader,setloader] = useState(true);

  const [informationCurrentCountry,setInformationCurrentCountry] = useState(name??'Germany');


  useEffect(()=>{
    fetch(`https://restcountries.com/v3.1/name/${encodeURI(informationCurrentCountry)}`)
    .then(r=>r.json()).then((r)=>{setInformationData(r[0]);setloader(false)})
    .catch(err=>
        console.log(err)
    )
  },[informationCurrentCountry]);

  if(informationData!=undefined) {
    return (
    <div className="flex flex-col w-full py-10">
    <button onClick={()=>{
            handleInformation(false)
        }}
        className="min-h-[40px] max-w-[136px] flex justify-center items-center gap-x-2 cursor-pointer bg-base-200 rounded-[5px] transition-colors duration-300 hover:bg-base-100"
        >
            <svg className="pointer-events-none" width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.85355 3.14645C7.04882 3.34171 7.04882 3.65829 6.85355 3.85355L3.70711 7H12.5C12.7761 7 13 7.22386 13 7.5C13 7.77614 12.7761 8 12.5 8H3.70711L6.85355 11.1464C7.04882 11.3417 7.04882 11.6583 6.85355 11.8536C6.65829 12.0488 6.34171 12.0488 6.14645 11.8536L2.14645 7.85355C1.95118 7.65829 1.95118 7.34171 2.14645 7.14645L6.14645 3.14645C6.34171 2.95118 6.65829 2.95118 6.85355 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
            <span className="pointer-events-none">
                Back
            </span>
    </button>
    <div className="w-full py-10">
        {
        loader?
            <div className="flex flex-col lg:flex-row gap-8 w-full">
            <div className="skeleton w-full min-w-[300px] h-[239px] lg:w-full !lg:max-w-[400px] !lg:h-full lg:h-[450px]"></div>
            <div className="flex flex-col max-w-[900px] w-full">
                <div className="w-full py-4 flex-col flex gap-2">
                <div className="skeleton  max-w-[180px] h-[30px]"></div>
                <div className="w-full flex gap-2 flex-col">
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                </div>    
            </div>
             <div className="w-full flex gap-2 flex-col">
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                </div>    
            <div className="skeleton w-full h-[30px] mt-3"></div>
             <div className="w-full flex gap-2 mt-3">
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                    <div className="skeleton w-full h-[30px]"></div>
                </div>    
           </div>
            </div>:
        <div className="flex flex-col w-full">
        <div className="py-10 flex items-center justify-around w-full flex-col lg:flex-row">
            <img src={informationData?.flags?.svg} alt={name} className="lg:w-[560px] lg:min-h-[401px] object-cover w-full mr-auto rounded-[5px]"/>
            <div className="lg:ml-auto w-full lg:max-w-[625px] flex flex-col gap-4 lg:px-3 py-10">
                <h2 className="text-[24px] lg:text-[32px] font-extrabold">
                    {informationData?.name?.common??"No data"}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-3">
                    <p className="w-full break-all">
                        <span className="font-[650]">Native name: </span>
                        {
                        informationData?.name?.nativeName[Object.keys(informationData?.name?.nativeName)[0]].official??"No data"
                        }
                    </p>
                    <p className="w-full break-all">
                        <span className="font-[650]">Top level domain: </span>
                        {
                        informationData?.tld?.join(",")??"No data"
                        }
                    </p>
                    <p className="w-full break-all">
                        <span className="font-[650]">Population: </span>
                        {
                        informationData?.population?.toLocaleString()??"No data"
                        }
                    </p>
                    <p className="w-full break-all">
                        <span className="font-[650]">Currencies: </span>
                        {
                        informationData?.currencies?.[Object.keys( informationData?.currencies)[0]].name??"No data"
                        }
                    </p>

                    <p className="w-full break-all">
                        <span className="font-[650]">Region: </span>
                        {
                        informationData?.region??"No data"
                        }
                    </p>

                    <p className="w-full break-all">
                        <span className="font-[650]">Languages: </span>
                        {
                           informationData?.languages?Object.values(informationData?.languages).join(", "):"No data"
                        }
                    </p>

                    <p className="w-full break-all">
                        <span className="font-[650]">Sub Region: </span>
                        {
                           informationData?.subregion??"No data"
                        }
                    </p>

                    <p className="w-full break-all">
                        <span className="font-[650]">Capital: </span>
                        {
                           informationData?.capital?.join(", ")??"No data"
                        }
                    </p>
                    
                </div>
                <div className="flex gap-3 mt-8 flex-col">
                    {informationData?.borders?<span className="font-bold">Border Countries: </span>:""}
                    <div className="flex gap-3 flex-wrap">
                    {informationData?.borders?
                    informationData?.borders?.map((el,inx)=>{
                    return <button key={inx} className="px-3 py-1 rounded-[5px] cursor-pointer bg-base-200 rounded-[5px] transition-colors duration-300 hover:bg-base-100]" onClick={
                        (evt)=>{
                            setInformationCurrentCountry(evt.target.textContent);
                        }
                    }>{el}</button>
                    })
                    :""
                    }
                    </div>
                </div>
            </div>
        </div>
        </div>
        }
    </div>
    </div>
  )
  } else {
    handleInformation(false)
  }
}
