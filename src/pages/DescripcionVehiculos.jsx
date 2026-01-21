import { Link, useParams } from "react-router-dom";
import PropTypes from "prop-types";
import useGlobalReducer from "../hooks/useGlobalReducer";
import React from "react";
import { useState, useEffect } from "react";

export const DescripcionVehiculos = () => {
    const params = useParams();
    const fotoFija = "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2000";
    const [vehiculo, setVehiculo] = useState(null);

    useEffect(() => {
        callVehiculo();
    }, [params.theId]);

    const callVehiculo = () => {
        fetch(`https://www.swapi.tech/api/vehicles/${params.theId}`)
            .then(res => res.json())
            .then((data) => {
                setVehiculo(data.result.properties);
                console.log(data);
            })
            .catch(err => console.error(err));
    };

    return (
        <div className="text-center px-5 pb-2 pt-4 contenedor">
            <div className="seccion-principal d-flex mb-4">
                <img src={fotoFija} alt="" className="rounded-start-4 characterimg d-flex justify-content-start" />
                <div className="linea-vertical"></div>
                <div className="descripcion text-start p-4 rounded-end-4">
                    <h2 className="text-start text-white pt-3">{vehiculo?.name}</h2>
                    <p className="pt-3">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis nam ad officiis quos fugiat corrupti ipsam? Minus vitae, autem laborum officia, at voluptates, doloremque delectus accusantium quasi dolores quos ratione? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique ut iure corporis repellendus nisi ex fugiat ipsa in consectetur voluptatibus perspiciatis voluptate natus. <br></br> odit tempora illum. Quis at sequi non! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corrupti doloribus pariatur suscipit quibusdam ullam praesentium quidem aliquam beatae dolor fuga debitis, repellat sed explicabo voluptatum adipisci laborum quasi ratione ipsum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aspernatur consectetur voluptas sunt vero provident similique nesciunt distinctio! Laboriosam tenetur ipsam labore voluptatem tempore quam.<br />  numquam iure commodi perferendis sapiente doloremque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi magni culpa ut officia excepturi voluptas facilis. Et accusantium ipsam praesentium nam repudiandae. Omnis doloremque assumenda facilis consectetur cumque nostrum ad.</p>
                </div>
            </div>
            <div className="detalles d-flex flex-row justify-content-between">
                <div>
                    <h2>Cargo capacity</h2>
                    <p>{vehiculo?.cargo_capacity}</p>
                </div>
                <div>
                    <h2>Consumables</h2>
                    <p>{vehiculo?.consumables}</p>

                </div>
                <div>
                    <h2>Cost in credits</h2>
                    <p>{vehiculo?.cost_in_credits}</p>

                </div>
                <div>
                    <h2>Crew</h2>
                    <p>{vehiculo?.crew}</p>

                </div>
                <div>
                    <h2>Length</h2>
                    <p>{vehiculo?.length} ft</p>
                </div>
                <div>
                    <h2>Manufacturer</h2>
                    <p>{vehiculo?.manufacturer}</p>


                </div>
                <div>
                    <h2>Max speed</h2>
                    <p>{vehiculo?.
                        max_atmosphering_speed
                    }</p>

                </div>

            </div>
        </div>
    );
};
