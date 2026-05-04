using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public class UserDetails
    {
        // ID-ul detaliilor utilizatorului, folosit ca cheia primară a tabelului
        public int Id { get; set; }

        // UserId - cheia străină care leagă aceste detalii de un utilizator
        [Required]
        public string? UserId { get; set; }

        // Prenumele utilizatorului, cu o lungime maximă de 100 caractere
        [Required] // Asigură că acest câmp este obligatoriu
        [MaxLength(100)] // Limitează lungimea la 100 caractere
        public string? FirstName { get; set; }

        // Numele utilizatorului, cu o lungime maximă de 100 caractere
        [Required]
        [MaxLength(100)]
        public string? LastName { get; set; }

        // CNP-ul utilizatorului, cu o lungime maximă de 20 de caractere
        [Required]
        [MaxLength(20)]
        public string? CNP { get; set; }

        // Data nașterii utilizatorului
        [Required]
        public DateTime DateOfBirth { get; set; }

        // Proprietatea de navigare care leagă detaliile
        // utilizatorului de entitatea ApplicationUser
        [ForeignKey("UserId")]
        public ApplicationUser? User { get; set; }
    }

}
