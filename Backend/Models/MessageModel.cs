namespace Backend.Models
{
    public class MessageModel
    {
        // ID-ul mesajului, folosit ca cheia primară a tabelului
        public int Id { get; set; }

        // Numele persoanei care a trimis mesajul
        public string? Name { get; set; }

        // Adresa de email a persoanei care a trimis mesajul
        public string? Email { get; set; }

        // Conținutul mesajului trimis de utilizator
        public string? Message { get; set; }

        // Data și ora la care a fost trimis mesajul
        public DateTime Timestamp { get; set; }

    }
}


