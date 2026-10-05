using EntitiesDomain.Entities;
using EntitiesDomain.Responses;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace InfrastructureDomain
{
    public interface IInstitutionRepository
    {
        ITransaction Transaction { get; }

        Task<Response<Institution>> GetInstitutionByIdProcedure(int id);
        Task<Response<int>> SetInstitutionProcedure(Institution request);
    }
}
