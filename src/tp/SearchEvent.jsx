export default function SearchEvent(props){
    return(
        <>
        <div className="search">
            <select className="input" value={props.filterType} onChange={(e) => props.setFilterType(e.target.value)}>
                <option value="">All</option>
                {props.evenements.map((item,index) => (
                     <option key={index} value={item.type}>{item.type}</option>
                ))}
            </select>
            <button className="btn" onClick={props.trier}>Rier par date</button>
        </div>
        </>
    )
}
