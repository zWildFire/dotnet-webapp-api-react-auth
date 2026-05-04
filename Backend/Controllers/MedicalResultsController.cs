using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MedicalResultsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IWebHostEnvironment _env;

        public MedicalResultsController(ApplicationDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        [HttpPost("upload")]
        public async Task<IActionResult> Upload([FromForm] IFormFile file, [FromForm] string userId)
        {
            // Validate that a file was provided and it is a PDF
            if (file == null || file.ContentType != "application/pdf")
                return BadRequest("Only PDF files are allowed.");

            // Determine the uploads folder path and create it if it doesn't exist
            var uploadsFolder = Path.Combine(_env.WebRootPath, "uploads");
            if (!Directory.Exists(uploadsFolder)) Directory.CreateDirectory(uploadsFolder);

            // Generate a unique file name to avoid collisions
            var uniqueFileName = $"{Guid.NewGuid()}_{file.FileName}";
            var filePath = Path.Combine(uploadsFolder, uniqueFileName);

            // Save the uploaded file to the server
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            // Create a new MedicalResultUpload record for the database
            var upload = new MedicalResultUpload
            {
                UserId = userId,
                FileName = file.FileName,
                FilePath = $"/uploads/{uniqueFileName}",
                UploadDate = DateTime.Now,
            };

            // Add the upload record to the database and save changes
            _context.MedicalResultUploads.Add(upload);
            await _context.SaveChangesAsync();

            // --- Metrics logic starts here ---
            var metrics = await _context.AppMetrics.FirstOrDefaultAsync();
            if (metrics == null)
            {
                metrics = new AppMetrics
                {
                    UploadCount = 1,
                    AccountCount = 0,
                    ErrorCount = 0,
                    LastUpdated = DateTime.UtcNow
                };
                _context.AppMetrics.Add(metrics);
            }
            else
            {
                metrics.UploadCount++;
                metrics.LastUpdated = DateTime.UtcNow;
                _context.AppMetrics.Update(metrics);
            }
            await _context.SaveChangesAsync();
            // --- Metrics logic ends here ---

            return Ok();
        }

        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetUserUploads(string userId)
        {
            var results = await _context.MedicalResultUploads
                .Where(r => r.UserId == userId)
                .OrderByDescending(r => r.UploadDate)
                .ToListAsync();

            return Ok(results);
        }

        [HttpGet("latest")]
        public async Task<IActionResult> GetLatestResult([FromQuery] string userId)
        {
            if (string.IsNullOrEmpty(userId))
                return BadRequest("UserId is required.");

            var latestResult = await _context.MedicalResultUploads
                .Where(r => r.UserId == userId)
                .OrderByDescending(r => r.UploadDate)
                .FirstOrDefaultAsync();

            if (latestResult == null)
                return NotFound("No results found for this user.");

            return Ok(latestResult);
        }

        [HttpGet("file/{id}")]
        public async Task<IActionResult> DownloadResult(int id)
        {
            // Retrieve the MedicalResultUpload record from the database by ID
            var result = await _context.MedicalResultUploads.FindAsync(id);

            // If the record does not exist or the file path is missing, return 404
            if (result == null || string.IsNullOrEmpty(result.FilePath))
                return NotFound();

            // Build the absolute path to the file on the server
            var fullPath = Path.Combine(_env.WebRootPath, result.FilePath.TrimStart('/'));

            // If the file does not exist on disk, return 404
            if (!System.IO.File.Exists(fullPath))
                return NotFound();

            // Read the file into a memory stream for download
            var memory = new MemoryStream();
            using (var stream = new FileStream(fullPath, FileMode.Open, FileAccess.Read))
            {
                await stream.CopyToAsync(memory);
            }
            memory.Position = 0; // Reset stream position to the beginning

            // Return the file as a PDF download with the original file name (or a default name)
            return File(memory, "application/pdf", result.FileName ?? "medical-result.pdf");
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _context.MedicalResultUploads.FindAsync(id);
            if (result == null) return NotFound();

            var fullPath = Path.Combine(_env.WebRootPath, result!.FilePath!.TrimStart('/'));
            if (System.IO.File.Exists(fullPath)) System.IO.File.Delete(fullPath);

            _context.MedicalResultUploads.Remove(result);
            await _context.SaveChangesAsync();
            return Ok();
        }
    }

}
