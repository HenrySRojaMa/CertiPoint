namespace EntitiesDomain.Queries
{
    public class SetUserRequest
    {
        public int? Id { get; set; }
        public string IdNumber { get; set; }
        public string Names { get; set; }
        public string LastNames { get; set; }
        public DateTime? DateBirth { get; set; }
        public int? IdCatCountry { get; set; }
        public int? IdCatState { get; set; }
        public int? IdCatCity { get; set; }
        public string PhoneNumber { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Salt { get; set; }
    }
    public class LoginQuery
    {
        public string IdNumber { get; set; }
        public string Password { get; set; }
    }
}
