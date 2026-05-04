namespace Backend.Models
{
    public class AppMetrics
    {
        // ID-ul valorii, folosit ca cheia primară a tabelului
        public int Id { get; set; }

        // Numărul total de fișiere încărcate în aplicație
        public int UploadCount { get; set; }

        // Numărul total de conturi de utilizator create în aplicație
        public int AccountCount { get; set; }

        // Numărul total de erori întâlnite în aplicație
        public int ErrorCount { get; set; }

        // Data și ora la care au fost ultimele actualizări ale valorilor
        public DateTime LastUpdated { get; set; }
    }
}

