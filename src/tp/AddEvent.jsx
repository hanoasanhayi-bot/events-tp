export default function AddEvent(props){

    return(
        <>
        <form className="form">
           <div className="form-box">
            <input className="input" type="text" value={props.titre} onChange={(e) => props.setTitre(e.target.value)} placeholder="Titre"/>
            <input className="input" type="date" value={props.date} onChange={(e) => props.setDate(e.target.value)}/>
            <input className="input" type="text" value={props.lieu} onChange={(e) => props.setLieu(e.target.value)} placeholder="Lieu"/>
            <select className="input" value={props.type} onChange={(e) => props.setType(e.target.value)}>
                {props.evenements.map((item,idx) => (
                    <option key={idx} value={item.type}>{item.type}</option>
                ))}
            </select>
            <textarea className="input" value={props.description} onChange={(e) => props.setDescription(e.target.value)} placeholder="Description"></textarea>
            <button className="btn" type="button" onClick={props.enregistrer}>Enregistrer</button>
           </div>
        </form>
        </>
    )
}
