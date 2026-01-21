import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const Vehicles = () => {
    const { store, dispatch } = useGlobalReducer();
    const [vehiculos, setVehiculos] = useState([]);
    const fotoFija = "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2000";

    useEffect(() => {
        callVehiculos();
    }, []);

    const callVehiculos = () => {
        fetch("https://www.swapi.tech/api/vehicles?page=1&limit=21")
            .then(res => res.json())
            .then((data) => {
                setVehiculos(data.results);
            })
            .catch(err => console.error(err));
    };

    return (
        <div className="text-center contenedor p-5">
            <div className="d-flex flex-wrap justify-content-center">
                {vehiculos.map((vehiculo) => {
                    return (
                        <div key={vehiculo.uid} className="card bg-transparent border-0 m-3">
                            <Link to={"/DescripcionVehiculos/" + vehiculo.uid} className="">
                                <img
                                    src={fotoFija}
                                    className="cardimg rounded-4"
                                    alt="Star Wars Background"
                                />
                            </Link>
                            <div className="card-body">
                                <Link to={"/DescripcionVehiculos/" + vehiculo.uid} className="btn">
                                    <p className="card-text text-white fs-5 text-center">{vehiculo.name}</p>
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

