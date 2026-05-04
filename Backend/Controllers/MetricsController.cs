using Backend.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MetricsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        public MetricsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet("error-counts")]
        public async Task<IActionResult> GetErrorCounts()
        {
            var errorCounts = await _context.ErrorLog
                .Select(e => new
                {
                    StatusCode = e.StatusCode,
                    Count = e.Count,
                    LastOccurred = e.LastOccurred
                })
                .OrderByDescending(e => e.Count)
                .ToListAsync();

            return Ok(errorCounts);
        }

        [HttpGet("upload-count")]
        public async Task<IActionResult> GetUploadCount()
        {
            // Total uploads
            var total = await _context.MedicalResultUploads.CountAsync();

            // Uploads today
            var today = DateTime.UtcNow.Date;
            var uploadsToday = await _context.MedicalResultUploads
                .CountAsync(u => u.UploadDate.Date == today);

            return Ok(new { total, today = uploadsToday });
        }

        [HttpGet("account-count")]
        public async Task<IActionResult> GetAccountCount()
        {
            // Total accounts
            var total = await _context.Users.CountAsync();

            // Accounts created today
            var today = DateTime.UtcNow.Date;
            var accountsToday = await _context.Users
                .CountAsync(u => u.CreatedOn.Date == today);

            return Ok(new { total, today = accountsToday });
        }
    }
}
