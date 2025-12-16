export default function Header(props){
    return(
        <div className="header">
            <h1 className="t">Event planner</h1>
            <p className="ev">{props.evenements.length } evenements | {props.favoris.length} favoris</p>
        </div>
    )
}