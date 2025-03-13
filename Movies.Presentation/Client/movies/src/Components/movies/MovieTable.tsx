import { useEffect, useState } from "react";
import { MovieDto } from "../../models/MovieDto.ts";
import apiConnector from "../../api/ApiConnector.ts";
import { Button, Container, Loader } from "semantic-ui-react";
import MovieTableItem from "./MovieTableItem.tsx";
import { NavLink } from "react-router-dom";

export default function MovieTable() {
    const [movies, setMovies] = useState<MovieDto[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                const fetchedMovies = await apiConnector.getMovies();
                setMovies(fetchedMovies);
            } catch (err) {
                setError("Failed to fetch movies.");
                console.error(err);
            } finally {
                setLoading(false); 
            }
        };

        fetchData();
    }, []);

    return (
        <>
            <Container className="container-style">
                {/* Show loading spinner while data is being fetched */}
                {loading ? (
                    <Loader active inline="centered" />
                ) : error ? (
                  
                    <p>{error}</p>
                ) : (
                    <table className="ui inverted table">
                        <thead style={{ textAlign: 'center' }}>
                        <tr>
                            <th>Id</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>CreateDate</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        {movies.length !== 0 ? (
                            movies.map((movie) => (
                                <MovieTableItem key={movie.id} movie={movie} />
                            ))
                        ) : (
                           
                            <tr>
                                <td colSpan={6} style={{ textAlign: 'center' }}>
                                    No movies available.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                )}
                <Button
                    as={NavLink}
                    to="createMovie"
                    floated="right"
                    type="button"
                    content="Create Movie"
                    positive
                />
            </Container>
        </>
    );
}
