import { NavLink } from "react-router";
import type { Route } from "../+types/root";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Estudiantes - EduTrack" },
        { name: "description", content: "Estudiantes" },
    ];
}

const students = () => {
    return (
        <>
            <h1>Estudiantes</h1>
            <NavLink to={"/"}>Inicio</NavLink>
        </>
    );
};

export default students;
