using FluentEmail.Core;
using System.Threading.Tasks;

public class EmailService
{
    private readonly IFluentEmail _fluentEmail;

    public EmailService(IFluentEmail fluentEmail)
    {
        _fluentEmail = fluentEmail;
    }

    public async Task SendEmailAsync(string recipientEmail, string subject, string body)
    {
        var response = await _fluentEmail
            .To(recipientEmail)
            .Subject(subject)
            .Body(body, isHtml: true)
            .SendAsync();

        if (!response.Successful)
        {
            throw new Exception($"Failed to send email: {string.Join(", ", response.ErrorMessages)}");
        }
    }
}
