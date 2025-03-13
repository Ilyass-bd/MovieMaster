using Mapster;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Movies.Contracts.Dtos;
using Movies.Contracts.Responses;
using Movies.infrastructure;


namespace Movies.Application.Queries.Movies.GetMovies;

public class GetMoviesQueryHandler : IRequestHandler<GetMoviesQuery, GetMoviesResponse>
{
    private readonly MoviesDbContext _moviesDbContext;

    public GetMoviesQueryHandler(MoviesDbContext moviesDbContext)
    {
        _moviesDbContext = moviesDbContext;
    }
    
    public async Task<GetMoviesResponse> Handle(GetMoviesQuery request, CancellationToken cancellationToken)
    {
        var movies = await _moviesDbContext.Movies.ToListAsync(cancellationToken);
        // Adapt movies to List<MovieDto>
        var movieDtos = movies.Adapt<List<MovieDto>>();

        // Return the GetMoviesResponse with the adapted MovieDtos
        return new GetMoviesResponse(movieDtos);

    }
}



