function Magazine({ magazine, onDelete, onUpdate }) {
    return (
        <div className="item-card">
            <h3>{magazine.title}</h3>
            <p>Price: ${magazine.price}</p>
            <p>Current Issue: {magazine.currentIssue}</p>

            <button onClick={() => onUpdate(magazine)}>Update</button>
            <button onClick={() => onDelete(magazine.id)}>Delete</button>
        </div>
    );
}

export default Magazine;