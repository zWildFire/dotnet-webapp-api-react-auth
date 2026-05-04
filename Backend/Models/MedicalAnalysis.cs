namespace Backend.Models
{
    public class MedicalAnalysis
    {
        // ID-ul analizei medicale, folosit ca cheia primara a tabelului
        public int Id { get; set; }

        // Numele analizei
        public string? Name { get; set; }

        // Tipul 'decimal' este folosit pentru a stoca valori cu zecimale
        public decimal Price { get; set; }

    }
}

