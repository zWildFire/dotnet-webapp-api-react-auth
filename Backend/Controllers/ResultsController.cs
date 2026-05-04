using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Backend.Models;

[Route("api/[controller]")]
[ApiController]
public class ResultsController : ControllerBase
{
    private readonly EmailService _emailService;

    public ResultsController(EmailService emailService)
    {
        _emailService = emailService;
    }

    [HttpPost("notify-user")]
    public async Task<IActionResult> NotifyUser([FromBody] EmailRequest request)
    {
        var subject = "Your Medical Results are Ready";
        var body = "<h1>Results Ready</h1><p>Your medical test results are now available on Forterez Online.</p>";

        await _emailService.SendEmailAsync(request.UserEmail!, subject, body);

        return Ok("Notification sent.");
    }
}
