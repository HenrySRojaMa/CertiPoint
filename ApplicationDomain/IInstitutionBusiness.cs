using EntitiesDomain.Queries;
using EntitiesDomain.Responses;
using System.Threading.Tasks;

namespace ApplicationDomain
{
    public interface IInstitutionBusiness
    {
        Task<Response<GetInstitutionResponse>> GetInstitutionByIdService(int id);
        Task<Response<int>> SetInstitutionService(SetInstitutionRequest request);
    }
}
