import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-black px-5 py-4 d-flex justify-content-between">
			<Link to="/"><img src="https://lumiere-a.akamaihd.net/v1/images/sw_logo_stacked_2x-52b4f6d33087_7ef430af.png?region=0,0,586,254" alt="logo starwars" className="logo ms-3" /></Link>
			<div className="d-flex align-items-center opciones mt-4">
				<Link to="/" className="text-decoration-none text-white"><h3>Characters</h3></Link>

				<div className="vr mx-4" style={{ height: "30px", backgroundColor: "rgb(223, 223, 223)" }}></div>

				<Link to="/vehicles" className="text-decoration-none text-white"><h3>Vehicles</h3></Link>

				<div className="vr mx-4" style={{ height: "30px", backgroundColor: "rgb(223, 223, 223)" }}></div>

				<Link to="/planetas" className="text-decoration-none text-white"><h3>Planets</h3></Link>
			</div>
			<div className="dropdown">
				<button className="btn dropdown-toggle me-3" type="button" data-bs-toggle="dropdown" aria-expanded="false">
					Favorites
				</button>
				<ul className="dropdown-menu">
					<li><a className="dropdown-item" href="#">Action</a></li>
					<li><a className="dropdown-item" href="#">Another action</a></li>
					<li><a className="dropdown-item" href="#">Something else here</a></li>
				</ul>
			</div>
		</nav>
	);
};