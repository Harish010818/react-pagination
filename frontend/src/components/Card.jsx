const Card = ({id, title, completed}) => {
    return (
        <div key={id} className='card'>
            <h2>Todo : {id}</h2> 
            <h3>{title}</h3>
            <p>{completed ? "Completed" : "Not Completed"}</p>
        </div>     
    )
};

export default Card;