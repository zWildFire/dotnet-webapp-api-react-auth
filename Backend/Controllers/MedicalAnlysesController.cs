using Backend.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MedicalAnalysesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public MedicalAnalysesController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAnalyses()
        {
            var analyses = await _context.MedicalAnalyses
                .OrderBy(a => a.Name)
                .ToListAsync();

            return Ok(analyses);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetAnalysis(int id)
        {
            var analysis = await _context.MedicalAnalyses.FindAsync(id);
            if (analysis == null)
                return NotFound(new { message = "Medical analysis not found." });

            return Ok(analysis);
        }


        [HttpPut("{id}/price")]
        public async Task<IActionResult> UpdatePrice(int id, [FromBody] decimal newPrice)
        {
            // Find the medical analysis by ID
            var analysis = await _context.MedicalAnalyses.FindAsync(id);
            if (analysis == null)
                return NotFound(new { message = "Medical analysis not found." });

            // Update the price
            analysis.Price = newPrice;
            _context.MedicalAnalyses.Update(analysis);
            await _context.SaveChangesAsync();

            // Return the updated analysis
            return Ok(analysis);
        }

    }

}
