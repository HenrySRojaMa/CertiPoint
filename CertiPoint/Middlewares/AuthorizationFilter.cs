using EntitiesDomain.Entities;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace CertiPoint.Middlewares
{
    public static class TokenHandler
    {
        public static string GetToken(LoggedInUser user)
        {
            JwtSecurityTokenHandler jwth = new JwtSecurityTokenHandler();
            byte[] key = Encoding.ASCII.GetBytes(Environment.GetEnvironmentVariable("SecurityKey"));
            SecurityTokenDescriptor tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(
                    new Claim[]
                    {
                        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                        new Claim(ClaimTypes.Name, user.Names+" "+user.LastNames),
                        new Claim(ClaimTypes.GivenName, user.Names)
                    }
                ),
                Expires = DateTime.UtcNow.AddHours(1),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            SecurityToken token = jwth.CreateToken(tokenDescriptor);
            return jwth.WriteToken(token);
        }
        public static LoggedInUser RefreshToken(string token)
        {
            LoggedInUser user = new();
            JwtSecurityTokenHandler handler = new();
            JwtSecurityToken jwt = handler.ReadJwtToken(token);
            user.Id = Convert.ToInt32(jwt.Claims.First(claim => claim.Type == "nameid").Value);
            user.Names = jwt.Claims.First(claim => claim.Type == "given_name").Value;
            user.LastNames = jwt.Claims.First(claim => claim.Type == "unique_name").Value.Replace(user.Names + " ", "");
            user.Token = GetToken(user);
            return user;
        }
    }
}
