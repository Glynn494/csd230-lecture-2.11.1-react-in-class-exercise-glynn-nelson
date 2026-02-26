import { useState } from "react";
import { useNavigate } from "react-router";

function MagazineForm({ addMagazine }) {
    const navigate = useNavigate();

    const [magazine, setMagazine] = useState({
        title: "",
        price: "",
        orderQty: "",
        currentIssue: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setMagazine({ ...magazine, [name]: value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        addMagazine(magazine);
        navigate("/magazines");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="title"
                placeholder="Title"
                value={magazine.title}
                onChange={handleChange}
            />

            <input
                name="price"
                type="number"
                placeholder="Price"
                value={magazine.price}
                onChange={handleChange}
            />

            <input
                name="orderQty"
                type="number"
                placeholder="Order Quantity"
                value={magazine.orderQty}
                onChange={handleChange}
            />

            <input
                name="currentIssue"
                type="date"
                value={magazine.currentIssue}
                onChange={handleChange}
            />

            <button type="submit">Save Magazine</button>
        </form>
    );
}

export default MagazineForm;