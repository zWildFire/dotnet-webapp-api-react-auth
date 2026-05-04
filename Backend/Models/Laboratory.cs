namespace Backend.Models
{
    public class Laboratory
    {
        // ID-ul laboratorului, folosit ca cheia primară a tabelului
        public int Id { get; set; }

        // Numele laboratorului
        public string? Name { get; set; }

        // Adresa laboratorului
        public string? Address { get; set; }

        // Lățimea geografică (latitudine) a locației laboratorului
        public double Latitude { get; set; }

        // Lungimea geografică (longitudine) a locației laboratorului
        public double Longitude { get; set; }

        // URL-ul imaginii asociate laboratorului (ex: poza laboratorului)
        public string? ImageUrl { get; set; }
    }
}

