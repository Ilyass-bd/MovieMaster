import { NavLink, useNavigate, useParams } from "react-router-dom";
import { ChangeEvent, useEffect, useState } from "react";
import apiConnector from "../../api/ApiConnector.ts";
import { Button, Form, Segment } from "semantic-ui-react";
import { MovieDto } from "../../models/MovieDto.ts";

export default function MovieForm() {
    const { id } = useParams(); 
    const navigate = useNavigate(); 
    const [error, setError] = useState<string | null>(null);

    
    const [movie, setMovie] = useState<MovieDto | null>(null);

    
    useEffect(() => {
        if (id) {
            apiConnector.getMovieById(id).then((movie) => {
                if (movie) {
                    setMovie(movie); 
                } else {
                    setError("Movie not found!");
                }
            }).catch(err => {
                setError("Error fetching movie.");
                console.error(err);
            });
        } else {
           
            setMovie({
                id: undefined, 
                title: '',
                description: '',
                createDate: undefined,
                category: ''
            });
        }
    }, [id]);

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!movie) {
            setError("Movie data is missing!");
            return;
        }

      
        if (!movie.title || !movie.category) {
            setError("Title and Category are required!");
            return;
        }

        try {
            
            if (movie.id) {
                await apiConnector.editMovie(movie); 
                setError(null); 
            } else {
               
                await apiConnector.createMovie(movie); 
                setError(null);
            }

           
            navigate("/");
        } catch (err) {
            setError("Error saving movie.");
            console.error(err);
        }
    };

    const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        if (movie) {
            setMovie({ ...movie, [name]: value });
        }
    };

    if (!movie) {
        return (
            <div>
                <p>{error || "Loading movie..."}</p>
                <Button as={NavLink} to="/">Back to Movie List</Button>
            </div>
        );
    }

    return (
        <>
            <Segment clearing inverted>
                <h1>{movie.id ? "Edit Movie" : "Create Movie"}</h1>

                {/* Display any error messages */}
                {error && <p style={{ color: "red" }}>{error}</p>}

                <Form onSubmit={handleFormSubmit} autoComplete="off" className="ui inverted form">
                    <Form.Input
                        placeholder="Title"
                        name="title"
                        value={movie.title}
                        onChange={handleInputChange}
                    />
                    <Form.TextArea
                        placeholder="Description"
                        name="description"
                        value={movie.description}
                        onChange={handleInputChange}
                    />
                    <Form.Input
                        placeholder="Category"
                        name="category"
                        value={movie.category}
                        onChange={handleInputChange}
                    />
                    <Button floated="right" positive type="submit" content="Submit" />
                    <Button as={NavLink} to="/movies" floated="right" type="button" content="Cancel" />
                </Form>
            </Segment>
        </>
    );
}
