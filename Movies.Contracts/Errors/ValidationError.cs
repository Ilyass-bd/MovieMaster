namespace Movies.Contracts.Errors;

public class ValidationError
{
    public string property { get; set; }
    public string ErrorMessage { get; set; }
}