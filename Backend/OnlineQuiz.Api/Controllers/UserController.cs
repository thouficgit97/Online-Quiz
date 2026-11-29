using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineQuiz.Api.DTO;

namespace OnlineQuiz.Api
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly UserService _userService;
        public UserController(UserService userService)
        {
            _userService = userService;
        }
        [AllowAnonymous]
        [HttpPost("register")]
        public ActionResult Register([FromBody] RegisterRequest request)
        {
            
            string username = request.Username;
            string hashedPassword = BCrypt.Net.BCrypt.HashPassword(request.Password);
            var (state, result) = _userService.Register(username, hashedPassword);
            return state ? Ok(result) : BadRequest(result);
            
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public ActionResult Login([FromBody] RegisterRequest request)
        {
            var (state, result) = _userService.Login(request.Username, request.Password,HttpContext);
            return state ? Ok(result) : BadRequest(result);
        }
    }
}