export default function Card({flag,name,population,region,capital,handleInformation,handleInformationCountry}) {
  return (
    <div className="w-full md:max-w-[265px] h-auto  rounded-[5px] shadow-lg select-none relative cursor-pointer group min-h-[335px] mx-auto bg-base-300 border-1 border-base-200" onClick={()=>{
        handleInformation(true);
        handleInformationCountry(name);
    }}>
        <div className="absolute inset-0 bg-[#0002] backdrop-blur-sm flex justify-center items-center h-full w-full pointer-events-none opacity-[0] transition-opacity duration-300 group-hover:opacity-[1] rounded-[10px]">
            <div className="bg-fuchsia-600 text-white p-3 rounded-full animate-bounce">
                <svg width="22" height="22" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
            </div>
        </div>
        <img src={flag} alt={name} className="w-full max-h-[160px] h-full object-cover pointer-events-none rounded-[5px_5px_0px_0px]" />
        <div className="px-4 py-5 flex flex-col gap-1 pointer-events-none">
            <h3 className="font-bold text-[18px] mb-2">{name??"Germany"}</h3>
            <p><b className="font-[550]">Population: </b>{population.toLocaleString()??"81,770,900"}</p>
            <p><b className="font-[550]">Region: </b>{region??"Europe"}</p>
            <p><b className="font-[550]">Capital: </b>{capital??"Berlin"}</p>
        </div>
    </div>
  )
}
