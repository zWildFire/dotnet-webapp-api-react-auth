namespace Backend.Models
{
    public class UserDetailsDto
    {
        public string? UserId { get; set; }
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? CNP { get; set; }
        public DateTime DateOfBirth { get; set; }
    }
}
