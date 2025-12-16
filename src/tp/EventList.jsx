import { useEffect, useState } from "react"
import Header from "./Header"
import EventItems from "./EventItem"
import AddEvent from "./AddEvent"
import SearchEvent from "./SearchEvent"

export default function EventList(){
    const [evenements,setEvenements] = useState([
        {id: 1, title: "Photographie", description:"", date: "2825/12/19", location:"Tanger", type: "Atelier"},
        {id: 2, title : "Machine Learning", description: " Learning machine",date: "2025/12/19", location: "à distance", type: "Conférence"} 
    ])
    const [showForm,setShowForm] = useState(false);
    const [favoris,setFavoris] = useState([])
    const [titre,setTitre] = useState("");
    const [date,setDate] = useState("");
    const [lieu,setLieu] = useState("");
    const [type,setType] = useState("");
    const [description,setDescription] = useState("");

    const supprimer = (index) => {
        setEvenements(e => e.filter((_,i) => i !== index))
    }
    const Favoris = (index) => {
        const item = evenements[index];
        const exists = favoris.includes(item.title);
        if(exists){
            setFavoris(e => e.filter(title => title !== item.title));
        } else {
            setFavoris(e => [...e,item.title])
        }
    }
    const openForm = () => {
        setTitre("");
        setDate("");
        setType("");
        setDescription("");
        setShowForm(true);
    }
    const AddNewEvent = () => {
        const newItem = {
            id:3,
            title:titre,
            description:description,
            date:date,
            location:lieu,
            type:type
        }
        setEvenements(prev => [...prev,newItem]);
        setShowForm(false);
    }

    const [filterMap,setFilterMap] = useState([]);
    const [filterType,setFilterType] = useState("");

    useEffect(() => {
        if(filterType === ""){
            setFilterMap(evenements)
        } else {
            const filtrage = evenements.filter(prev => prev.type.toLowerCase() === filterType.toLowerCase())
            setFilterMap(filtrage);
        }
    },[evenements,filterType])

    const [sortDate,setSortDate] = useState(true);

    const trier = () => {
        const sortItem = [...filterMap].sort((a,b) =>
            sortDate
              ? new Date(a.date) - new Date(b.date)
              : new Date(b.date) - new Date(a.date)
        );
        setFilterMap(sortItem);
        setSortDate(!sortDate)
    }

    const modifier = (index) => {}

    return(
        <>
        <div className="container">
            <Header
              evenements={evenements}
              favoris={favoris}
            />

            <SearchEvent 
              filterType={filterType}
              setFilterType={setFilterType}
              evenements={evenements}
              trier={trier}
            />

            <button className="btn add-btn" onClick={openForm}>
              ajouter un evenement
            </button>

            <div className="event-list">
              {filterMap.map((item,index) => (
                <EventItems
                  evenements={filterMap}
                  item={item}
                  index={index}
                  Favoris={Favoris}
                  supprimer={supprimer}
                  modifier={modifier}
                />
              ))}
            </div>

            {showForm && (
                <AddEvent
                  titre={titre}
                  setTitre={setTitre}
                  date={date}
                  setDate={setDate}
                  lieu={lieu}
                  setLieu={setLieu}
                  type={type}
                  setType={setType}
                  description={description}
                  setDescription={setDescription}
                  evenements={evenements}
                  enregistrer={AddNewEvent}
                />
            )}
        </div>
        </>
    )
}
