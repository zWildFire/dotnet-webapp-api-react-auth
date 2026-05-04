using Backend.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Authorization;
using Azure.Core;
using Backend.Data;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/auth")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly SignInManager<ApplicationUser> _signInManager;
        private readonly IConfiguration _config;
        private readonly EmailService? _emailService;
        private readonly ApplicationDbContext _context;

        public AuthController(UserManager<ApplicationUser> userManager, SignInManager<ApplicationUser> signInManager, IConfiguration config, EmailService emailService, ApplicationDbContext context)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _config = config;
            _emailService = emailService;
            _context = context;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterModel model)
        {
            // Check if the user already exists
            var existingUser = await _userManager.FindByEmailAsync(model.Email);
            if (existingUser != null)
            {
                return BadRequest(new { message = "A user with this email already exists." });
            }

            // Ensure the role is valid
            var roleManager = HttpContext.RequestServices.GetService<RoleManager<IdentityRole>>();
            if (roleManager == null || !await roleManager.RoleExistsAsync(model.Role))
            {
                return BadRequest(new { message = "Invalid role specified" });
            }

            // Restrict role assignment
            if (model.Role != "Patient")
            {
                // Check if the current user is an admin
                var currentUser = await _userManager.GetUserAsync(User);
                if (currentUser == null || !await _userManager.IsInRoleAsync(currentUser, "Admin"))
                {
                    return Forbid(); // Only admins can assign roles other than "Patient"
                }
            }

            // Create the user
            var user = new ApplicationUser 
            { 
                UserName = model.Email, 
                Email = model.Email,
                CreatedOn = DateTime.UtcNow,
                LockoutEnabled = true
            };
            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                await _userManager.AddToRoleAsync(user, model.Role);

                // Generate email verification token
                var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
                var confirmationLink = $"http://localhost:5173/#/EmailVerified?userId={user.Id}&token={Uri.EscapeDataString(token)}";

                // Send verification email
                var subject = "Verify your account on ForteRez Online";
                var body = $"Please verify your email by clicking <a href='{confirmationLink}'>here</a>.";

                await _emailService!.SendEmailAsync(model.Email, subject, body);

                // --- Metrics logic starts here ---
                var metrics = await _context.AppMetrics.FirstOrDefaultAsync();
                if (metrics == null)
                {
                    metrics = new AppMetrics
                    {
                        UploadCount = 0,
                        AccountCount = 1,
                        ErrorCount = 0,
                        LastUpdated = DateTime.UtcNow
                    };
                    _context.AppMetrics.Add(metrics);
                }
                else
                {
                    metrics.AccountCount++;
                    metrics.LastUpdated = DateTime.UtcNow;
                    _context.AppMetrics.Update(metrics);
                }
                await _context.SaveChangesAsync();
                // --- Metrics logic ends here ---

                return Ok(new { message = "User registered successfully. Please check your email to verify your account." });
            }

            return BadRequest(result.Errors);
        }

        [HttpPost("admin/register")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> RegisterAdmin([FromBody] RegisterModel model)
        {
            // Check if the user already exists
            var existingUser = await _userManager.FindByEmailAsync(model.Email);
            if (existingUser != null)
            {
                return BadRequest(new { message = "A user with this email already exists." });
            }
            
            // Check if the role is valid
            var roleManager = HttpContext.RequestServices.GetService<RoleManager<IdentityRole>>();
            if (roleManager == null || !await roleManager.RoleExistsAsync(model.Role))
            {
                return BadRequest(new { message = "Invalid role specified" });
            }

            // Create the user
            var user = new ApplicationUser 
            { 
                UserName = model.Email, 
                Email = model.Email,
                CreatedOn = DateTime.UtcNow,
                LockoutEnabled = true
            };
            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                await _userManager.AddToRoleAsync(user, model.Role);

                // Generate email verification token
                var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
                var confirmationLink = $"http://localhost:5173/#/EmailVerified?userId={user.Id}&token={Uri.EscapeDataString(token)}";

                // Send verification email
                var subject = "Verify your account on ForteRez Online";
                var body = $"Please verify your email by clicking <a href='{confirmationLink}'>here</a>.";

                await _emailService!.SendEmailAsync(model.Email, subject, body);

                // --- Metrics logic starts here ---
                var metrics = await _context.AppMetrics.FirstOrDefaultAsync();
                if (metrics == null)
                {
                    metrics = new AppMetrics
                    {
                        UploadCount = 0,
                        AccountCount = 1,
                        ErrorCount = 0,
                        LastUpdated = DateTime.UtcNow
                    };
                    _context.AppMetrics.Add(metrics);
                }
                else
                {
                    metrics.AccountCount++;
                    metrics.LastUpdated = DateTime.UtcNow;
                    _context.AppMetrics.Update(metrics);
                }
                await _context.SaveChangesAsync();
                // --- Metrics logic ends here ---

                return Ok(new { message = "Admin/LabTechnician user registered successfully. Verification email sent" });
            }

            return BadRequest(result.Errors);
        }

        [HttpGet("verify-email")]
        public async Task<IActionResult> VerifyEmail(string userId, string token)
        {
            var user = await _userManager.FindByIdAsync(userId);
            if (user == null)
            {
                return BadRequest(new { message = "Invalid user." });
            }

            if (user.EmailConfirmed)
            {
                return BadRequest(new { message = "Email is already verified." });
            }


            var result = await _userManager.ConfirmEmailAsync(user, token);
            if (result.Succeeded)
            {
                return Ok(new { message = "Email verified successfully." });
            }

            return BadRequest(new { message = "Email verification failed." });
        }

        [HttpPost("resend-verification")]
        public async Task<IActionResult> ResendVerification([FromBody] ForgotPasswordModel model)
        {
            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            if (user.EmailConfirmed)
            {
                return BadRequest(new { message = "Email is already verified." });
            }

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
            var confirmationLink = $"http://localhost:5173/#/EmailVerified?userId={user.Id}&token={Uri.EscapeDataString(token)}";

            var subject = "Verify your account on ForteRez Online";
            var body = $"Please verify your email by clicking <a href='{confirmationLink}'>here</a>.";

            await _emailService!.SendEmailAsync(user.Email!, subject, body);

            return Ok(new { message = "Verification email resent. Please check your inbox." });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginModel model)
        {
            var user = await _userManager.FindByEmailAsync(model.Email!);

            // Check if user exists
            if (user == null)
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }

            // Check if the user is locked out
            if (await _userManager.IsLockedOutAsync(user))
            {
                return Unauthorized(new { message = "Your account is locked. Try again later or contact support." });
            }

            // Check if the email is confirmed
            if (!user.EmailConfirmed)
            {
                return Unauthorized(new { message = "Please verify your email before logging in." });
            }

            // Use SignInManager to handle password check and lockout (set to 5 fails in Program.cs)
            var signInResult = await _signInManager.PasswordSignInAsync(user.UserName!, model.Password, false, lockoutOnFailure: true);

            if (signInResult.IsLockedOut)
            {
                return Unauthorized(new { message = "Your account is locked due to too many failed login attempts. " +
                    "Please try again later or contact support." });
            }

            // Check if the password is correct
            if (!signInResult.Succeeded)
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }

            var roles = await _userManager.GetRolesAsync(user);

            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_config["Jwt:Key"]!);

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user.Id),
                new Claim(ClaimTypes.Email, user.Email!)
            };
            claims.AddRange(roles.Select(role => new Claim(ClaimTypes.Role, role)));

            // Configurate token
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddHours(1),
                Issuer = _config["Jwt:Issuer"],
                Audience = _config["Jwt:Audience"],
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);

            // Return token and role
            return Ok(new
            {
                token = tokenHandler.WriteToken(token),
                roles = roles.FirstOrDefault() 
            });
        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordModel model)
        {
            // Search and verify if user exists
            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            // Cooldown logic: 15 minutes
            var cooldownMinutes = 15;
            if (user.LastPasswordResetRequestUtc.HasValue &&
                user.LastPasswordResetRequestUtc.Value.AddMinutes(cooldownMinutes) > DateTime.UtcNow)
            {
                var waitTime = (user.LastPasswordResetRequestUtc.Value.AddMinutes(cooldownMinutes) - DateTime.UtcNow).Minutes;
                return BadRequest(new { message = $"Please wait {waitTime} more minute(s) before requesting another password reset email." });
            }

            // Generate a token for resetting the password
            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            var resetLink = $"http://localhost:5173/#/ResetPassword?email={user.Email}&token={Uri.EscapeDataString(token)}";

            var subject = "Reset Your Password";
            var body = $"Click <a href='{resetLink}'>here</a> to reset your password.";

            // Send the reset password email
            await _emailService!.SendEmailAsync(user.Email!, subject, body);

            // Update the last request time
            user.LastPasswordResetRequestUtc = DateTime.UtcNow;
            await _userManager.UpdateAsync(user);

            return Ok(new { message = "Password reset link has been sent to your email." });
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordModel model)
        {
            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            var result = await _userManager.ResetPasswordAsync(user, model.Token, model.NewPassword);
            if (result.Succeeded)
            {
                return Ok(new { message = "Password has been reset successfully." });
            }

            return BadRequest(new { message = "Failed to reset password.", errors = result.Errors });
        }

        [HttpDelete("delete-user/{email}")]
        public async Task<IActionResult> DeleteUserByEmail(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            var result = await _userManager.DeleteAsync(user);
            if (result.Succeeded)
            {
                return Ok(new { message = "User deleted successfully." });
            }

            return BadRequest(new { message = "Failed to delete user.", errors = result.Errors });
        }

        [HttpPost("lockout-user/{email}")]
        public async Task<IActionResult> LockoutUser(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
                return NotFound(new { message = "User not found." });

            // Set lockout end to a far future date (permanent lockout)
            user.LockoutEnd = DateTimeOffset.MaxValue;
            user.LockoutEnabled = true;

            var result = await _userManager.UpdateAsync(user);
            if (result.Succeeded)
                return Ok(new { message = "User has been locked out permanently." });

            return BadRequest(new { message = "Failed to lockout user.", errors = result.Errors });
        }

        [HttpPost("unlock-user/{email}")]
        public async Task<IActionResult> UnlockUser(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
                return NotFound(new { message = "User not found." });

            user.LockoutEnd = null;

            var result = await _userManager.UpdateAsync(user);
            if (result.Succeeded)
                return Ok(new { message = "User has been unlocked." });

            return BadRequest(new { message = "Failed to unlock user.", errors = result.Errors });
        }

        [HttpGet("lockout-state/{email}")]
        public async Task<IActionResult> GetLockoutState(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
                return NotFound(new { message = "User not found." });

            // User is locked out if LockoutEnd is in the future and LockoutEnabled is true
            var isLockedOut = user.LockoutEnabled && user.LockoutEnd.HasValue && user.LockoutEnd.Value > DateTimeOffset.UtcNow;

            return Ok(new { Email = user.Email, IsLockedOut = isLockedOut });
        }

        [HttpGet("me")]
        [Authorize]
        public async Task<IActionResult> Me()
        {
            // Get the user ID from the JWT claims
            var userId = User.FindFirstValue(ClaimTypes.Name);
            if (userId == null)
                return Unauthorized();

            // Find the user in the database
            var user = await _userManager.FindByIdAsync(userId);
            if (user == null)
                return Unauthorized();

            // Get the user's roles
            var roles = await _userManager.GetRolesAsync(user);

            // Return user info and the first role 
            return Ok(new
            {
                id = user.Id,
                email = user.Email,
                role = roles.FirstOrDefault() 
            });
        }


        // ERROR SIMULATION FOR THE MIDDLEWARE
        [HttpGet("simulate-notfound")]
        public IActionResult SimulateNotFound()
        {
            return NotFound(new { message = "Simulated NotFound response." });
        }

        [HttpGet("simulate-badrequest")]
        public IActionResult SimulateBadRequest()
        {
            return BadRequest(new { message = "Simulated BadRequest response." });
        }

        [HttpGet("simulate-forbidden")]
        public IActionResult SimulateForbidden()
        {
            return Forbid();
        }

        [HttpGet("simulate-unauthorized")]
        public IActionResult SimulateUnauthorized()
        {
            return Unauthorized(new { message = "Simulated Unauthorized response." });
        }

        [HttpGet("simulate-servererror")]
        public IActionResult SimulateServerError()
        {
            // This will throw an unhandled exception, resulting in a 500 Internal Server Error
            throw new Exception("Simulated server error for testing middleware.");
        }

    }
}
