using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SendGrid.Helpers.Mail;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    public class UserDetailsController : Controller
    {
        private readonly ApplicationDbContext _context;

        public UserDetailsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> PostUserDetails([FromBody] UserDetailsDto dto)
        {
            // Validate the incoming model
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Check if the user exists in the Users table
            var user = await _context.Users.FindAsync(dto.UserId);
            if (user == null)
                return NotFound("User not found.");

            // Check if user details already exist for this user
            var exists = await _context.UserDetails.AnyAsync(u => u.UserId == dto.UserId);
            if (exists)
                return BadRequest("User details already exist.");

            // Check for duplicate CNP
            var cnpExists = await _context.UserDetails.AnyAsync(u => u.CNP == dto.CNP);
            if (cnpExists)
                return BadRequest("CNP already exists.");

            // Create a new UserDetails entity from the DTO
            var details = new UserDetails
            {
                UserId = dto.UserId,
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                CNP = dto.CNP,
                DateOfBirth = dto.DateOfBirth
            };

            // Add the new user details to the database
            _context.UserDetails.Add(details);
            await _context.SaveChangesAsync();

            return Ok();
        }

        [HttpPut]
        public async Task<IActionResult> PutUserDetails([FromBody] UserDetailsDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _context.Users.FindAsync(dto.UserId);
            if (user == null)
                return NotFound("User not found.");

            var details = await _context.UserDetails.FirstOrDefaultAsync(u => u.UserId == dto.UserId);
            if (details == null)
                return NotFound("User details not found.");

            details.FirstName = dto.FirstName;
            details.LastName = dto.LastName;
            details.CNP = dto.CNP;
            details.DateOfBirth = dto.DateOfBirth;

            _context.UserDetails.Update(details);
            await _context.SaveChangesAsync();

            return Ok();
        }

        [HttpGet("/api/users/by-email/{email}")]
        public async Task<IActionResult> GetUserByEmail(string email)
        {
            // Query the Users table for a user with the specified email,
            // and project the result to include user details as a nested object.
            var user = await _context.Users
                .Where(u => u.Email == email)
                .Select(u => new
                {
                    u.Id,
                    u.Email,
                    // Flatten UserDetails fields directly into the result
                    UserDetails = _context.UserDetails
                        .Where(ud => ud.UserId == u.Id)
                        .Select(ud => new
                        {
                            ud.Id,
                            ud.UserId,
                            ud.FirstName,
                            ud.LastName,
                            ud.CNP,
                            DateOfBirth = ud.DateOfBirth.ToString("dd/MM/yyyy")
                        })
                        .FirstOrDefault()
                })
                .FirstOrDefaultAsync();

            // If the user or their details are not found, return 404 Not Found
            if (user == null || user.UserDetails == null)
                return NotFound();

            // Flatten the result: bring UserDetails properties to the top level of the response
            var result = new
            {
                user.Id,
                user.Email,
                UserDetailsId = user.UserDetails.Id,
                user.UserDetails.UserId,
                user.UserDetails.FirstName,
                user.UserDetails.LastName,
                user.UserDetails.CNP,
                user.UserDetails.DateOfBirth
            };

            // Return the flattened user and user details as a JSON response
            return Ok(result);
        }

        [HttpGet("/api/users/by-cnp/{cnp}")]
        public async Task<IActionResult> GetUserByCnp(string cnp)
        {
            var userDetails = await _context.UserDetails
                .Where(u => u.CNP == cnp)
                .Select(u => new
                {
                    u.Id,
                    u.UserId,
                    u.FirstName,
                    u.LastName,
                    Email = u.User != null ? u.User.Email : null,
                    u.CNP,
                    DateOfBirth = u.DateOfBirth.ToString("dd/MM/yyyy")
                })
                .FirstOrDefaultAsync();

            if (userDetails == null)
                return NotFound();

            return Ok(userDetails);
        }

        [HttpGet("/api/users/by-email-only/{email}")]
        public async Task<IActionResult> GetUserByEmailOnly(string email)
        {
            var user = await _context.Users
                .Where(u => u.Email == email)
                .Select(u => new
                {
                    u.Id,
                    u.Email,
                    UserDetails = _context.UserDetails
                        .Where(ud => ud.UserId == u.Id)
                        .Select(ud => new
                        {
                            ud.FirstName,
                            ud.LastName,
                            ud.CNP,
                            DateOfBirth = ud.DateOfBirth.ToString("dd/MM/yyyy")
                        })
                        .FirstOrDefault()
                })
                .FirstOrDefaultAsync();

            if (user == null)
                return NotFound();
            else if (user.UserDetails != null)
            {
                var result = new
                {
                    user.Id,
                    user.Email,
                    user.UserDetails.FirstName,
                    user.UserDetails.LastName,
                    user.UserDetails.CNP,
                    user.UserDetails.DateOfBirth
                };

                return Ok(result);
            }
            else
            {
                return Ok(user);
            }
        }


        [HttpGet("/api/users/all")]
        [Authorize(Roles = "Admin")] // Optional: restrict to admins
        public async Task<IActionResult> GetAllUsers([FromServices] UserManager<ApplicationUser> userManager, [FromServices] RoleManager<IdentityRole> roleManager)
        {
            var users = await _context.Users.ToListAsync();
            var userList = new List<object>();

            foreach (var user in users)
            {
                var roles = await userManager.GetRolesAsync(user);
                bool isLockedOut = user.LockoutEnabled && user.LockoutEnd.HasValue && user.LockoutEnd.Value > DateTimeOffset.UtcNow;

                userList.Add(new
                {
                    Email = user.Email,
                    Role = roles.FirstOrDefault() ?? "None",
                    IsLockedOut = isLockedOut,
                    EmailConfirmed = user.EmailConfirmed
                });
            }

            return Ok(userList);
        }

    }
}
