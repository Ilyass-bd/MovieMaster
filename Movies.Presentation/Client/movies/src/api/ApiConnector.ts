import { MovieDto } from "../models/MovieDto.ts";
import axios, { AxiosResponse } from "axios";
import { GetMovieByIdResponse } from "../models/GetMovieByIdResponse.ts";
import { API_BASE_URL } from "../../config.ts";

const apiConnector = {
    getMovies: async (): Promise<MovieDto[]> => {
        const response: AxiosResponse<GetMovieByIdResponse> = await axios.get(`${API_BASE_URL}/movies`);
        console.log("respone ",response.data.movieDtos)
        // Ensure the response is properly handled
        const movies = response.data.movieDtos.map(movie => ({
            ...movie,
            createDate: movie.createDate?.slice(0, 10) ?? "" 
        }));
        return movies;
    },
    
    createMovie: async (movie: MovieDto): Promise<void> => {
        await axios.post(`${API_BASE_URL}/movies`, movie);
    },

    editMovie: async (movie: MovieDto): Promise<void> => {
        if (!movie.id) {
            throw new Error("Movie ID is required for updating!");
        }
        await axios.put(`${API_BASE_URL}/movies/${movie.id}`, movie);  // PUT with movie.id in the URL
    },

    deleteMovie: async (movieId: number): Promise<void> => {
        await axios.delete(`${API_BASE_URL}/movies/${movieId}`);
    },

    getMovieById: async (movieId: string): Promise<MovieDto | null> => {
        try {
            const response: AxiosResponse<{ movieDto: MovieDto }> = await axios.get(`${API_BASE_URL}/movies/${movieId}`);

            // Check if the movieDto is available
            if (response.data.movieDto) {
                return response.data.movieDto; // Return the single movie object
            } else {
                console.error('No movie found with the provided ID.');
                return null; // Return null if no movie found
            }
        } catch (err) {
            console.error('Error fetching movie:', err);
            return null; // Return null in case of error
        }
    }

};

export default apiConnector;
