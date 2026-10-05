using EntitiesDomain.Entities;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;

namespace ApplicationDomain
{
    public interface IUserBusiness
    {
        Task<Response<int>> SetUserService(SetUserRequest request);
        Task<Response<LoggedInUser>> LoginService(LoginQuery query);
        Task<Response<User>> GetUserByIdService(int id);
        Task<Response<UserByIdNumber>> GetUserByIdNumberService(string idNumber);
    }
}
