using EntitiesDomain.Queries;
using EntitiesDomain.Responses;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CertiPoint.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ValuesController : ControllerBase
    {
        [AllowAnonymous]
        [HttpPost]
        public void Post([FromBody] MenuOptionsQuery value)
        {
            var asdasd = null + "|";
            asdasd = asdasd;
        }

    }
}
