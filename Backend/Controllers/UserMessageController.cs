using Backend.Data;
using Microsoft.AspNetCore.Mvc;
using Backend.Models;

namespace Backend.Controllers
{
    [Route("api/message")]
    [ApiController]
    public class UserMessageController : Controller
    {
        private readonly ApplicationDbContext _context;

        public UserMessageController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> SetMessages([FromBody] MessageModel message)
        {
            if (message == null || string.IsNullOrWhiteSpace(message.Message))
            {
                return BadRequest("Invalid message data.");
            }

            try
            {
                _context.Messages.Add(message); // Add the message to your DbSet
                await _context.SaveChangesAsync(); // Save changes to the database

                return Ok(new { Message = "Message saved successfully!" });
            }
            catch (Exception ex)
            {
                // Handle exceptions (e.g., log the error)
                return StatusCode(500, new { Error = $"An error occurred: {ex.Message}" });
            }
        }
    }
}
