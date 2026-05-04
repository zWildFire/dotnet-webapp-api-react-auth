namespace Backend.Models
{
    public class MedicalResultUpload
    {
        // ID-ul încărcării rezultatului medical, folosit ca cheia primară
        public int Id { get; set; }

        // UserId este cheia străină care leagă
        // acest rezultat de un utilizator (ASP.NET Identity)
        public string? UserId { get; set; }

        // Numele fișierului încărcat
        public string? FileName { get; set; }

        // Data la care a fost încărcat rezultatul medical
        public DateTime UploadDate { get; set; }

        // Calea completă către fișierul rezultatului medical stocat pe server
        public string? FilePath { get; set; }

        // Proprietatea de navigare care leagă acest rezultat de un utilizator
        public ApplicationUser? User { get; set; }
    }
}

