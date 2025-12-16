export default function EventItems(props){
    const favoriss= props.evenements.includes(props.item.title);
    const b = {
        background : "#111",
        color : "#fff"
    }
    return(
        <>
            <div className="event">
                <div className="event-card" style={new Date(props.item.date) > new Date() ? b : {}}>
                  <div>
                    <h3 className="event-title">{props.item.title}</h3>
                    <p className="info">
                      {props.item.date} - {props.item.location}
                    </p>
                    <p className="desc">{props.item.description}</p>
                  </div>

                  <div className="h"><button className="btn" onClick={() => props.Favoris(props.index)}>
                      {favoriss ? "❤️" : "🤍"}
                    </button>
                    <button className="btn" onClick={() => props.modifier(props.index)}>✍🏻</button>
                    <button className="btn" onClick={() => props.supprimer(props.index)}> ❌</button>
                  </div>
                </div>
            </div>
        </>
    )
}
