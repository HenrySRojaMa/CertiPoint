using ApplicationDomain;
using AutoMapper;
using EntitiesDomain.Entities;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;
using EntitiesDomain.Utils;
using InfrastructureDomain;

namespace Application
{
    public class InstitutionBusiness : IInstitutionBusiness
    {
        private readonly string currentClass = typeof(InstitutionBusiness).FullName;
        private readonly IInstitutionRepository _institution;
        private readonly IMapper _mapper;
        public InstitutionBusiness(IInstitutionRepository institution, IMapper mapper)
        {
            _institution = institution;
            _mapper = mapper;
        }

        public async Task<Response<int>> SetInstitutionService(SetInstitutionRequest request)
        {
            Response<int> response = new();
            try
            {
                response = await _institution.SetInstitutionProcedure(_mapper.Map<Institution>(request));
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(SetInstitutionService));
            }
            return response;
        }

        public async Task<Response<GetInstitutionResponse>> GetInstitutionByIdService(int id)
        {
            Response<GetInstitutionResponse> response = new();
            try
            {
                Response<Institution> institution = await _institution.GetInstitutionByIdProcedure(id);
                if (response.IsOk(institution))
                {
                    string[] palette = institution.Data.ColorPalette?.Split("|");
                    response.Data = _mapper.Map<GetInstitutionResponse>(institution.Data);
                }
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetInstitutionByIdService));
            }
            return response;
        }

    }
}
