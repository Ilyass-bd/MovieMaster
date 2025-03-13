using Mapster;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Movies.Contracts.Exceptions;
using Movies.Contracts.Responses;
using Movies.Domain.Entities;
using Movies.infrastructure;

namespace Movies.Application.Queries.Movies.GetMovieById;

public class GetMovieByIdQueryHandler : IRequestHandler<GetMovieByIdQuery , GetMovieByIdResponse>
{
    
    private readonly MoviesDbContext _moviesDbContext;

    public GetMovieByIdQueryHandler(MoviesDbContext moviesDbContext)
    {
        _moviesDbContext = moviesDbContext;
    }
    public async Task<GetMovieByIdResponse> Handle(GetMovieByIdQuery request, CancellationToken cancellationToken)
    {
        var movie = await _moviesDbContext.Movies
            .FirstOrDefaultAsync(x => x.Id == request.id, cancellationToken);

        if (movie is null)
        {
            throw new NotFoundException($"{nameof(movie)} with {nameof(Movie.Id)} : {request.id}" + $"was not found in database");
        }

        return movie.Adapt<GetMovieByIdResponse>();
    }
    
}