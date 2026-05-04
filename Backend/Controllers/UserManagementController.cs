using Azure.Core;
using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserManagementController : Controller
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly ApplicationDbContext _context;

        public UserManagementController(UserManager<ApplicationUser> userManager, ApplicationDbContext context)
        {
            _userManager = userManager;
            _context = context;
        }

        [HttpGet("users/role/by-email/{email}")]
        public async Task<IActionResult> GetUserPlusRole(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
                return NotFound("User not found.");

            var roles = await _userManager.GetRolesAsync(user);
            var role = roles.FirstOrDefault() ?? "NoRole";

            // Fetch UserDetails by UserId
            var userDetails = await _context.UserDetails
                .FirstOrDefaultAsync(ud => ud.UserId == user.Id);

            var cnp = userDetails?.CNP ?? "N/A";

            return Ok(new 
            {
                Email = user.Email,
                CNP = cnp,
                Role = role,
            });
        }

        [HttpPost("users/role/by-cnp/{cnp}")]
        public async Task<IActionResult> GetUserPlusRoleByCNP([FromBody] CnpRequestDto request)
        {
            if (string.IsNullOrWhiteSpace(request.CNP))
                return BadRequest("CNP is required.");

            // Find UserDetails by CNP
            var userDetails = await _context.UserDetails
                .FirstOrDefaultAsync(ud => ud.CNP == request.CNP);

            if (userDetails == null || userDetails.UserId == null)
                return NotFound("User with specified CNP not found.");

            // Find ApplicationUser by UserId
            var user = await _userManager.FindByIdAsync(userDetails.UserId);
            if (user == null)
                return NotFound("User not found.");

            var roles = await _userManager.GetRolesAsync(user);
            var role = roles.FirstOrDefault() ?? "NoRole";

            return Ok(new
            {
                Email = user.Email,
                CNP = userDetails.CNP,
                Role = role
            });
        }

        [HttpGet("users/all-with-roles")]
        public async Task<IActionResult> GetAllUsersWithRolesAndVerification()
        {
            var users = _userManager.Users.ToList();
            var result = new List<object>();

            foreach (var user in users)
            {
                var roles = await _userManager.GetRolesAsync(user);
                var role = roles.FirstOrDefault() ?? "NoRole";
                result.Add(new
                {
                    Email = user.Email,
                    Role = role,
                    IsVerified = user.EmailConfirmed
                });
            }

            return Ok(result);
        }
    }
}
