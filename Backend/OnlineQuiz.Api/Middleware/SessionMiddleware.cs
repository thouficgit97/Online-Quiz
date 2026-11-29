using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Authorization;
using NHibernate.Criterion;
using OnlineQuiz.Core.Entities;

public class SessionMiddleware
{
    private readonly RequestDelegate _next;

    public SessionMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(
        HttpContext context,
        DBService dbService)
    {
        // Allow endpoints marked AllowAnonymous
        var endpoint = context.GetEndpoint();

        if (endpoint?.Metadata.GetMetadata<IAllowAnonymous>() != null)
        {
            await _next(context);
            return;
        }

        // Read session ID from browser cookie
        string sessionId =
            context.Request.Cookies["SessionId"];

        if (string.IsNullOrEmpty(sessionId))
        {
            context.Response.StatusCode = 401;
            await context.Response.WriteAsync("Session not found");
            return;
        }

       
        var session = dbService.GetByCriteria<Session>(
            Restrictions.Eq(
                nameof(Session.Id),
                sessionId
            )
        );

        // Validate session
        if (session == null || session.ExpiresAt <= DateTime.UtcNow)
        {
            context.Response.StatusCode = 401;

            await context.Response.WriteAsync(
                "Invalid or expired session"
            );

            return;
        }

        // Store logged-in user ID for controller access
        context.Items["UserId"] = session.User.Id;

        // Continue to next middleware/controller
        await _next(context);
    }
}