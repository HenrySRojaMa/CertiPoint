using ApplicationDomain;
using EntitiesDomain.Entities;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;
using EntitiesDomain.Utils;
using InfrastructureDomain;

namespace Application
{
    public class UserBusiness : IUserBusiness
    {
        private readonly string currentClass = typeof(UserBusiness).FullName;
        private readonly IUserRepository _user;
        public UserBusiness(IUserRepository user)
        {
            _user = user;
        }

        public async Task<Response<int>> SetUserService(SetUserRequest request)
        {
            Response<int> response = new();
            try
            {
                response = await _user.SetUserProcedure(request);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(SetUserService));
            }
            return response;
        }

        public async Task<Response<LoggedInUser>> LoginService(LoginQuery query)
        {
            Response<LoggedInUser> response = new();
            try
            {
                response = await _user.LoginProcedure(query);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(LoginService));
            }
            return response;
        }

        public async Task<Response<User>> GetUserByIdService(int id)
        {
            Response<User> response = new();
            try
            {
                response = await _user.GetUserByIdProcedure(id);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetUserByIdService));
            }
            return response;
        }

        public async Task<Response<UserByIdNumber>> GetUserByIdNumberService(string idNumber)
        {
            Response<UserByIdNumber> response = new();
            try
            {
                response = await _user.GetUserByIdNumberProcedure(idNumber);
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetUserByIdNumberService));
            }
            return response;
        }
    }
}
