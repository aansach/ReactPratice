import { useEffect, useState } from "react";
import axios from "axios";

export function Nasa() {

    const [marsObject, setMarsObject] = useState({ photos: [] });

    function loadData() {

        axios.get("https://api.nasa.gov/planetary/apod?api_key=Uk2i8F4GvcjoYPNcasxfxhwd7buxnRxKgnBPXUZl")
            .then(response => {
                setMarsObject(response.data)
            })
    }

    useEffect(() => {
        loadData();
    }, [])
    return (
        <div className="container-fluid">
            <h2>Mars Rover Photo Table</h2>

            <table className="table table-hover">
                <thead>
                    <tr>
                        <th>Photo id</th>
                        <th>Preview</th>
                        <th className="bi bi-camera">Camera</th>
                        <th className="bi bi-rocket">Rover</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        marsObject.photos.map(item =>
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td> <img width="100"
                                    height="100"
                                    src={item.img_src} /> </td>
                                <td> {item.camera.full_name}</td>
                                <td> {item.rover.name} </td>
                            </tr>
                        )
                    }
                </tbody>

            </table>
        </div>
    )
}