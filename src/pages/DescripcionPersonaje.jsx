import { Link, useParams } from "react-router-dom";
import PropTypes from "prop-types";
import useGlobalReducer from "../hooks/useGlobalReducer";
import React from "react";
import { useState, useEffect } from "react";

export const DescripcionPersonaje = () => {
    const params = useParams();
    const fotoFija = "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2000";
    const [personaje, setPersonaje] = useState(null);

    useEffect(() => {
        callPersonaje();
    }, [params.theId]);

    const callPersonaje = () => {
        fetch(`https://www.swapi.tech/api/people/${params.theId}`)
            .then(res => res.json())
            .then((data) => {
                setPersonaje(data.result.properties);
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
                    <h2 className="text-start text-white pt-3">{personaje?.name}</h2>
                    <p className="pt-3">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis nam ad officiis quos fugiat corrupti ipsam? Minus vitae, autem laborum officia, at voluptates, doloremque delectus accusantium quasi dolores quos ratione? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique ut iure corporis repellendus nisi ex fugiat ipsa in consectetur voluptatibus perspiciatis voluptate natus. <br></br> odit tempora illum. Quis at sequi non! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corrupti doloribus pariatur suscipit quibusdam ullam praesentium quidem aliquam beatae dolor fuga debitis, repellat sed explicabo voluptatum adipisci laborum quasi ratione ipsum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aspernatur consectetur voluptas sunt vero provident similique nesciunt distinctio! Laboriosam tenetur ipsam labore voluptatem tempore quam.<br />  numquam iure commodi perferendis sapiente doloremque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi magni culpa ut officia excepturi voluptas facilis. Et accusantium ipsam praesentium nam repudiandae. Omnis doloremque assumenda facilis consectetur cumque nostrum ad.</p>
                </div>
            </div>
    <div className="detalles d-flex flex-row justify-content-between">
      
            <div className="">
                    <h2>Birth Year</h2>
                    <p>{personaje?.birth_year}</p>
                </div>
                <div className="">
                    <h2>Eye Color</h2>
                    <p>{personaje?.eye_color}</p>
                </div>
                <div className="">
                    <h2>Gender</h2>
                    <p>{personaje?.gender}</p>
                </div>
                <div className="">
                    <h2>Height</h2>
                    <p>{personaje?.height}cm</p>
                </div>
                <div className="">
                    <h2>Mass</h2>
                    <p>{personaje?.mass}kg</p>


                </div>
                <div className="">
                    <h2>Skin color</h2>
                    <p>{personaje?.skin_color}</p>

                </div>
            </div>
        </div>
    );
};
