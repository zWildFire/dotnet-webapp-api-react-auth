using Backend.Data;
using Backend.Models;
using Backend.Services;
using FluentEmail.Mailgun;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add Database Connection (Replace with your actual connection string)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(connectionString));

// Add Identity Services
builder.Services.AddIdentity<ApplicationUser, IdentityRole>(options =>
{
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15); // Lockout duration
    options.Lockout.MaxFailedAccessAttempts = 5; // Max failed attempts
    options.Lockout.AllowedForNewUsers = true;
})
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddDefaultTokenProviders();

// Get Mailgun settings from configuration
var mailgunSettings = builder.Configuration.GetSection("Mailgun");

// Register FluentEmail with Mailgun sender
builder.Services
    .AddFluentEmail(mailgunSettings["SenderEmail"], mailgunSettings["SenderName"])
    .AddRazorRenderer()
    .AddMailGunSender(mailgunSettings["Domain"], mailgunSettings["ApiKey"], MailGunRegion.EU);

var configuration = builder.Configuration;

//// Configure Authentication with JWT (Optional)
//builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
//    .AddJwtBearer(options =>
//    {
//        var key = Encoding.ASCII.GetBytes(configuration["Jwt:Key"]!);
//        options.TokenValidationParameters = new TokenValidationParameters
//        {
//            ValidateIssuerSigningKey = true,
//            IssuerSigningKey = new SymmetricSecurityKey(key),
//            ValidateIssuer = true,
//            ValidIssuer = configuration["Jwt:Issuer"],
//            ValidateAudience = true,
//            ValidAudience = configuration["Jwt:Audience"],
//            ValidateLifetime = true,
//            RoleClaimType = ClaimTypes.Role // This is important!
//        };
//    });

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    var key = Encoding.ASCII.GetBytes(configuration["Jwt:Key"]!);
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(key),
        ValidateIssuer = true,
        ValidIssuer = configuration["Jwt:Issuer"],
        ValidateAudience = true,
        ValidAudience = configuration["Jwt:Audience"],
        ValidateLifetime = true,
        RoleClaimType = ClaimTypes.Role
    };
});


// Add CORS to Allow Frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy => policy.WithOrigins("http://localhost:5173") 
                        .AllowAnyMethod()
                        .AllowAnyHeader());
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

builder.Services.AddAuthorization();
builder.Services.AddControllers();
builder.Services.AddScoped<EmailService>();


var app = builder.Build();

// Enable CORS
//app.UseCors("AllowFrontend");
app.UseCors("AllowAll");

// Serve files from a static location (wwwroot/uploads)
// For production, restrict "*" to your frontend domain for security.
app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = ctx =>
    {
        ctx.Context.Response.Headers.Append("Access-Control-Allow-Origin", "*");
    }
});

app.UseMiddleware<ErrorTrackingMiddleware>();

app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        // Get the DbContext from DI
        var db = context.RequestServices.GetRequiredService<ApplicationDbContext>();
        var metrics = await db.AppMetrics.FirstOrDefaultAsync();
        if (metrics == null)
        {
            metrics = new AppMetrics
            {
                UploadCount = 0,
                AccountCount = 0,
                ErrorCount = 1,
                LastUpdated = DateTime.UtcNow
            };
            db.AppMetrics.Add(metrics);
        }
        else
        {
            metrics.ErrorCount++;
            metrics.LastUpdated = DateTime.UtcNow;
            db.AppMetrics.Update(metrics);
        }
        await db.SaveChangesAsync();

        context.Response.StatusCode = 500;
        await context.Response.WriteAsync("An unexpected error occurred.");
    });
});


// Enable Authentication & Authorization
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.Run();

