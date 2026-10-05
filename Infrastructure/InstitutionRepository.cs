using EntitiesDomain.Entities;
using EntitiesDomain.Responses;
using EntitiesDomain.Utils;
using InfrastructureDomain;

namespace Infrastructure
{
    public class InstitutionRepository : IInstitutionRepository
    {
        public ITransaction Transaction { get; }
        private readonly string currentClass = typeof(InstitutionRepository).FullName;
        private readonly IDataBase _dataBase;

        public InstitutionRepository(IDataBase dataBase)
        {
            Transaction = _dataBase = dataBase;
        }

        public async Task<Response<int>> SetInstitutionProcedure(Institution request)
        {
            Response<int> response = new();
            try
            {
                response = await _dataBase.Execute("sp_SetInstitution", request);
                if (response.IsOk())
                {
                    if (response.Data != 1)
                    {
                        response.Code = System.Net.HttpStatusCode.UnprocessableEntity;
                        response.Message = "Request completed with errors, contact to support";
                    }
                }
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(SetInstitutionProcedure));
            }
            return response;
        }

        public async Task<Response<Institution>> GetInstitutionByIdProcedure(int id)
        {
            Response<Institution> response = new();
            try
            {
                Response<List<Institution>> institution = await _dataBase.Query<Institution>("sp_GetInstitutionById", new { id = id });
                if (response.IsOk(institution))
                {
                    if (institution.Data.Count == 0)
                    {
                        response.Code = System.Net.HttpStatusCode.NotFound;
                        response.Message = "The requested data does not exist";
                    }
                    else
                    {
                        response.Data = institution.Data.First();
                    }
                }
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetInstitutionByIdProcedure));
            }
            return response;
        }
    }
}
