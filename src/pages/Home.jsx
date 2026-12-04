import {useEffect, useState} from "react";
import Header from "../components/Header";
import HeroBanner from "../components/HeroBanner";
import Categories from "../components/Categories";
import ProductSection from "../components/ProductSection";
import Pagination from "react-bootstrap/Pagination";
import {perfumes} from "../data/perfumes";
import {db} from "../firebase";
import {
    collection,
    getDocs
} from "firebase/firestore";

function Home() {
    const [productos, setProductos] =
        useState([]);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
    const [paginaActual, setPaginaActual] = useState(1);

    const productosPorPagina = 10;
    useEffect(() => {

        cargarProductos();

    }, []);
    useEffect(() => {
        setPaginaActual(1);
    }, [categoriaSeleccionada]);

    const cargarProductos = async () => {

        const snapshot = await getDocs(
            collection(db, "perfumes")
        );

        const lista = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        setProductos(lista);
    };

    const productosFiltrados = categoriaSeleccionada
        ? productos.filter(
            p => p.categoria === categoriaSeleccionada
        )
        : productos;

    const tituloSeccion =
        categoriaSeleccionada === ""
            ? "Todos los Productos"
            : categoriaSeleccionada;

    const indiceUltimoProducto =
        paginaActual * productosPorPagina;

    const indicePrimerProducto =
        indiceUltimoProducto - productosPorPagina;

    const productosPaginados =
        productosFiltrados.slice(
            indicePrimerProducto,
            indiceUltimoProducto
        );
    const totalPaginas = Math.ceil(
        productosFiltrados.length /
        productosPorPagina
    );
    return (
        <>
            <Header/>

            <HeroBanner/>

            <Categories
                categoriaSeleccionada={categoriaSeleccionada}
                setCategoriaSeleccionada={setCategoriaSeleccionada}
            />

            <ProductSection
                titulo={tituloSeccion}
                productos={productosPaginados}
            />
            <div className="container mt-4">
                <div className="d-flex justify-content-center align-items-center gap-3">

                    <button
                        className="btn btn-outline-dark"
                        disabled={paginaActual === 1}
                        onClick={() => setPaginaActual(paginaActual - 1)}
                    >
                        Anterior
                    </button>

                    <span className="fw-bold">
            Página {paginaActual} de {totalPaginas}
        </span>

                    <button
                        className="btn btn-outline-dark"
                        disabled={paginaActual === totalPaginas}
                        onClick={() => setPaginaActual(paginaActual + 1)}
                    >
                        Siguiente
                    </button>

                </div>
            </div>
        </>
    );
}

export default Home;
