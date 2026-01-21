import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const Planetas = () => {
    const { store, dispatch } = useGlobalReducer();
    const [planets, setPlanets] = useState([]);
    const fotoFija = "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2000";

    useEffect(() => {
        callplanets();
    }, []);

    const callplanets = () => {
        fetch("https://www.swapi.tech/api/planets?page=1&limit=21")
            .then(res => res.json())
            .then((data) => {
                setPlanets(data.results);
            })
            .catch(err => console.error(err));
    };

    return (
        <div className="text-center contenedor p-5">
            <div className="d-flex flex-wrap justify-content-center">
                {planets.map((planeta) => {
                    return (
                        <div key={planeta.uid} className="card bg-transparent border-0 m-3">
                            <Link to={"/DescripcionPlanetas/" + planeta.uid} className="">
                                <img
                                    src={fotoFija}
                                    className="cardimg rounded-4"
                                    alt="Star Wars Background"
                                />
                            </Link>
                            <div className="card-body">
                                <Link to={"/DescripcionPlanetas/" + planeta.uid} className="btn">
                                    <p className="card-text text-white fs-5 text-center">{planeta.name}</p>
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

