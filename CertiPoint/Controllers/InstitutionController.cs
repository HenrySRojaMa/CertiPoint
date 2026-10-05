using ApplicationDomain;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;
using EntitiesDomain.Utils;
using Microsoft.AspNetCore.Mvc;

namespace CertiPoint.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InstitutionController : ControllerBase
    {
        private readonly string currentClass = typeof(InstitutionController).FullName;
        private readonly IInstitutionBusiness _institution;
        public InstitutionController(IInstitutionBusiness institution)
        {
            _institution = institution;
        }

        [HttpPost()]
        public async Task<IActionResult> SetInstitutionController([FromBody] SetInstitutionRequest request)
        {
            Response<int> response = new();
            try
            {
                response = await _institution.SetInstitutionService(request);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(SetInstitutionController));
            }
            return Ok(response.Result());
        }

        [HttpGet()]
        public async Task<IActionResult> GetInstitutionByIdController(int id)
        {
            Response<GetInstitutionResponse> response = new();
            try
            {
                response = await _institution.GetInstitutionByIdService(id);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetInstitutionByIdController));
            }
            return Ok(response.Result());
        }

    }
}
