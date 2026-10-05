using EntitiesDomain.Entities;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;

namespace InfrastructureDomain
{
    public interface IUserRepository
    {
        ITransaction Transaction { get; }

        Task<Response<int>> SetUserProcedure(SetUserRequest request);
        Task<Response<LoggedInUser>> LoginProcedure(LoginQuery query);
        Task<Response<User>> GetUserByIdProcedure(int id);
        Task<Response<UserByIdNumber>> GetUserByIdNumberProcedure(string idNumber);
    }
}
