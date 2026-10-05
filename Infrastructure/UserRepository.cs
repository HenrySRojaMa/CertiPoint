using EntitiesDomain.Entities;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;
using EntitiesDomain.Utils;
using InfrastructureDomain;

namespace Infrastructure
{
    public class UserRepository : IUserRepository
    {
        public ITransaction Transaction { get; }
        private readonly string currentClass = typeof(UserRepository).FullName;
        private readonly IDataBase _dataBase;

        public UserRepository(IDataBase dataBase)
        {
            Transaction = _dataBase = dataBase;
        }

        public async Task<Response<int>> SetUserProcedure(SetUserRequest request)
        {
            Response<int> response = new();
            try
            {
                if (!string.IsNullOrEmpty(request.Password))
                {
                    string salt = null;
                    request.Password = EncryptionHandler.EncryptPassword(request.Password, ref salt);
                    request.Salt = salt;
                }
                response = await _dataBase.Execute("sp_SetUser", request);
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
                response.AddError(ex, currentClass, nameof(SetUserProcedure));
            }
            return response;
        }

        public async Task<Response<LoggedInUser>> LoginProcedure(LoginQuery query)
        {
            Response<LoggedInUser> response = new();
            try
            {
                Response<List<string>> querySalt = await _dataBase.Query<string>("sp_GetSalt", new { query.IdNumber });
                if (response.IsOk(querySalt))
                {
                    string salt = querySalt.Data.FirstOrDefault();
                    query.Password = EncryptionHandler.EncryptPassword(query.Password, ref salt);

                    Response<List<LoggedInUser>> loggedInUser = await _dataBase.Query<LoggedInUser>("sp_Login", query);
                    if (response.IsOk(loggedInUser))
                    {
                        if (loggedInUser.Data.Count == 0)
                        {
                            response.Code = System.Net.HttpStatusCode.BadRequest;
                            response.Message = "Login failed. Please check your id number and password.";
                        }
                        else
                        {
                            response.Data = loggedInUser.Data.First();
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(LoginProcedure));
            }
            return response;
        }

        public async Task<Response<User>> GetUserByIdProcedure(int id)
        {
            Response<User> response = new();
            try
            {
                Response<List<User>> user = await _dataBase.Query<User>("sp_GetUserById", new { id });
                if (response.IsOk(user))
                {
                    if (user.Data.Count == 0)
                    {
                        response.Code = System.Net.HttpStatusCode.NotFound;
                        response.Message = "The requested data does not exist";
                    }
                    else
                    {
                        response.Data = user.Data.First();
                    }
                }
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetUserByIdProcedure));
            }
            return response;
        }

        public async Task<Response<UserByIdNumber>> GetUserByIdNumberProcedure(string idNumber)
        {
            Response<UserByIdNumber> response = new();
            try
            {
                Response<List<UserByIdNumber>> user = await _dataBase.Query<UserByIdNumber>("sp_GetUserByNumberId", new { idNumber = idNumber });
                if (response.IsOk(user))
                {
                    if (user.Data.Count == 0)
                    {
                        response.Code = System.Net.HttpStatusCode.NotFound;
                        response.Message = "The requested data does not exist";
                    }
                    else
                    {
                        response.Data = user.Data.First();
                    }
                }
            }
            catch (Exception ex)
            {
                response.AddError(ex, currentClass, nameof(GetUserByIdNumberProcedure));
            }
            return response;
        }

    }
}
