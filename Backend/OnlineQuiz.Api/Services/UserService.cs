namespace OnlineQuiz.Api;

using Microsoft.AspNetCore.Http;
using NHibernate.Criterion;
using OnlineQuiz.Core.Entities;
public class UserService
{
    private readonly DBService _dbService;
    public UserService(DBService dBService)
    {
        _dbService = dBService;
    }
    public (bool, string) Register(string username, string hashedPassword)
    {
        var user = _dbService.GetByCriteria<AppUser>(Restrictions.Eq(nameof(AppUser.Username), username));
        if (user != null)
        {
            return (false, "Username already exists");
        }
        else
        {
            var newUser = new AppUser
            {
                Username = username,
                Password = hashedPassword,
                CreatedAt = DateTime.UtcNow
                // In a real application, make sure to hash the password before storing it
            };
            try
            {
                _dbService.Save<AppUser>(newUser);
            }
            catch (Exception ex)
            {
                return (false, ex.Message);
            }
        }
        return (true, "User registered successfully");
    }
    public (bool, string) Login(string username, string password,HttpContext httpContext)
    {
        var user = _dbService.GetByCriteria<AppUser>(Restrictions.Eq(nameof(AppUser.Username), username));
        if (user == null || !BCrypt.Net.BCrypt.Verify(password, user.Password))
        {
            Console.WriteLine("failed");
            return (false, "Invalid username or password");
        }
        Console.WriteLine("passed");
        // Implement session management logic here
        var session = new Session()
        {
            CreatedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddHours(24),
            User = user
        };
        httpContext.Response.Cookies.Append(
            "SessionId",
            session.Id.ToString(),
            new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Lax,
                Expires = session.ExpiresAt,
                Path = "/"
            }
        );
        _dbService.Save<Session>(session);
        return (true, "Login successful");
    }
}