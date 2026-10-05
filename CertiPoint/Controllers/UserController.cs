using ApplicationDomain;
using CertiPoint.Middlewares;
using EntitiesDomain.Entities;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;
using EntitiesDomain.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace CertiPoint.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly string currentClass = typeof(UserController).FullName;
        private readonly IUserBusiness _user;
        public UserController(IUserBusiness user)
        {
            _user = user;
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> LoginController([FromBody] LoginQuery query)
        {
            Response<LoggedInUser> response = new();
            try
            {
                response = await _user.LoginService(query);
                if (response.IsOk())
                {
                    response.Data.Token = TokenHandler.GetToken(response.Data);

                    Response.Cookies.Append("RefreshToken", response.Data.Token, new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = true,
                        SameSite = SameSiteMode.Strict,
                        Expires = DateTime.UtcNow.AddDays(30)
                    });
                }
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(LoginController));
            }
            return Ok(response.Result());
        }

        [AllowAnonymous]
        [HttpPost("register")]
        public async Task<IActionResult> RegisterUserController([FromBody] SetUserRequest request)
        {
            Response<int> response = new();
            try
            {
                request.Id = 0;
                response = await _user.SetUserService(request);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(SetUserController));
            }
            return Ok(response.Result());
        }

        [HttpPost]
        public async Task<IActionResult> SetUserController([FromBody] SetUserRequest request)
        {
            Response<int> response = new();
            try
            {
                int id = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");
                request.Id = id;
                response = await _user.SetUserService(request);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(SetUserController));
            }
            return Ok(response.Result());
        }

        [HttpGet]
        public async Task<IActionResult> GetUserByIdController(int id)
        {
            Response<User> response = new();
            try
            {
                id = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");
                response = await _user.GetUserByIdService(id);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetUserByIdController));
            }
            return Ok(response.Result());
        }

        [HttpGet("by_id_number")]
        public async Task<IActionResult> GetUserByIdNumberController(string idNumber)
        {
            Response<UserByIdNumber> response = new();
            try
            {
                response = await _user.GetUserByIdNumberService(idNumber);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetUserByIdNumberController));
            }
            return Ok(response.Result());
        }
    }
}
