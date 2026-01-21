import { Link, useParams } from "react-router-dom";
import PropTypes from "prop-types";
import useGlobalReducer from "../hooks/useGlobalReducer";
import React from "react";
import { useState, useEffect } from "react";

export const DescripcionPlanetas = () => {
    const params = useParams();
    const fotoFija = "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2000";
    const [planeta, setPlaneta] = useState(null);

    useEffect(() => {
        callPlaneta();
    }, [params.theId]);

    const callPlaneta = () => {
        fetch(`https://www.swapi.tech/api/planets/${params.theId}`)
            .then(res => res.json())
            .then((data) => {
                setPlaneta(data.result.properties);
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
                    <h2 className="text-start text-white pt-3">{planeta?.name}</h2>
                    <p className="pt-3">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis nam ad officiis quos fugiat corrupti ipsam? Minus vitae, autem laborum officia, at voluptates, doloremque delectus accusantium quasi dolores quos ratione? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique ut iure corporis repellendus nisi ex fugiat ipsa in consectetur voluptatibus perspiciatis voluptate natus. <br></br> odit tempora illum. Quis at sequi non! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corrupti doloribus pariatur suscipit quibusdam ullam praesentium quidem aliquam beatae dolor fuga debitis, repellat sed explicabo voluptatum adipisci laborum quasi ratione ipsum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aspernatur consectetur voluptas sunt vero provident similique nesciunt distinctio! Laboriosam tenetur ipsam labore voluptatem tempore quam.<br />  numquam iure commodi perferendis sapiente doloremque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi magni culpa ut officia excepturi voluptas facilis. Et accusantium ipsam praesentium nam repudiandae. Omnis doloremque assumenda facilis consectetur cumque nostrum ad.</p>
                </div>
            </div>
    <div className="detalles d-flex flex-row justify-content-between">              
          <div>
                    <h2>Climate</h2>
                    <p>{planeta?.climate}</p>
                </div>
                <div>
                    <h2>Diameter</h2>
                    <p>{planeta?.diameter} km2</p>

                </div>
                <div>
                    <h2>Gravity</h2>
                    <p>{planeta?.gravity}</p>

                </div>
                <div>
                    <h2>Orbital period</h2>
                    <p>{planeta?.orbital_period}</p>

                </div>
                <div>
                    <h2>Population</h2>
                    <p>{planeta?.population}</p>
                </div>
                <div className="surface">
                    <h2>Surface water</h2>
                    <p>{planeta?.surface_water}</p>


                </div>
                <div>
                    <h2>Terrain</h2>
                    <p>{planeta?.terrain}</p>

                </div>

            </div>
        </div>
    );
};
