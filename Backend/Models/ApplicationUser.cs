using Microsoft.AspNetCore.Identity;

namespace Backend.Models
{
    public class ApplicationUser : IdentityUser
    {
        public DateTime? LastPasswordResetRequestUtc { get; set; }
        public DateTime CreatedOn { get; set; } = DateTime.UtcNow;
    }
}
