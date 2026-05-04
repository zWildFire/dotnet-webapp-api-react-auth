using Backend.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public DbSet<Laboratory> Laboratories { get; set; }
        public DbSet<MessageModel> Messages { get; set; }
        public DbSet<MedicalAnalysis> MedicalAnalyses { get; set; }
        public DbSet<UserDetails> UserDetails { get; set; }
        public DbSet<MedicalResultUpload> MedicalResultUploads { get; set; }
        public DbSet<AppMetrics> AppMetrics { get; set; }
        public DbSet<ErrorLog> ErrorLog { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<IdentityRole>().HasData(
                new IdentityRole { Id = "91f03802-c83a-4dfb-aacd-5a305bbdfa1a", Name = "Admin", NormalizedName = "ADMIN" },
                new IdentityRole { Id = "0da93e78-136e-46f2-acdf-a7dacbc2fbad", Name = "LabTechnician", NormalizedName = "LABTECHNICIAN" },
                new IdentityRole { Id = "4e90d29e-be2f-4de2-b3dd-d96220ca5061", Name = "Patient", NormalizedName = "PATIENT" }
            );
        }

    }
}
