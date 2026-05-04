namespace Backend.Models
{
    public class ErrorLog
    {
        // ID-ul erorii, folosit ca cheia primară a tabelului
        public int Id { get; set; }

        // Codul statusului HTTP al erorii (de exemplu, 404, 500)
        public int StatusCode { get; set; }

        // Numărul de apariții ale aceleași erori
        public int Count { get; set; }

        // Data și ora la care a avut loc ultima apariție a erorii
        public DateTime LastOccurred { get; set; }
    }

}
