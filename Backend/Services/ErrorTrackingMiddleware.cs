using Backend.Data;
using Backend.Models;
using Backend.Services;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services
{
    public class ErrorTrackingMiddleware
    {
        private readonly RequestDelegate _next;

        public ErrorTrackingMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task Invoke(HttpContext context, ApplicationDbContext db)
        {
            // Copy the original response body
            var originalBodyStream = context.Response.Body;
            using var responseBody = new MemoryStream();
            context.Response.Body = responseBody;

            await _next(context);

            // After the response is written
            context.Response.Body.Seek(0, SeekOrigin.Begin);
            var statusCode = context.Response.StatusCode;

            // Track all status codes
            var log = await db.ErrorLog.FirstOrDefaultAsync(e => e.StatusCode == statusCode);
            if (log == null)
            {
                log = new ErrorLog
                {
                    StatusCode = statusCode,
                    Count = 1,
                    LastOccurred = DateTime.UtcNow
                };
                db.ErrorLog.Add(log);
            }
            else
            {
                log.Count++;
                log.LastOccurred = DateTime.UtcNow;
                db.ErrorLog.Update(log);
            }
            await db.SaveChangesAsync();

            // Copy the response back to the original stream
            context.Response.Body.Seek(0, SeekOrigin.Begin);
            await responseBody.CopyToAsync(originalBodyStream);
        }
    }

}
