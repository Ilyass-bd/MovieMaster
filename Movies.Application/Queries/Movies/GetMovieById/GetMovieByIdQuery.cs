using MediatR;
using Movies.Contracts.Responses;

namespace Movies.Application.Queries.Movies.GetMovieById;

public record GetMovieByIdQuery(int id ): IRequest<GetMovieByIdResponse>;