using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EntitiesDomain.Entities
{
    public class User
    {
        public int Id { get; set; }
        public string IdNumber { get; set; }
        public string Names { get; set; }
        public string LastNames { get; set; }
        public DateTime? DateBirth { get; set; }
        public int IdCatCountry { get; set; }
        public int IdCatState { get; set; }
        public int IdCatCity { get; set; }
        public string? PhoneNumber { get; set; }
        public string Email { get; set; }
        public int IdCatStatus { get; set; }
    }
    public class LoggedInUser
    {
        public int Id { get; set; }
        public string Names { get; set; }
        public string LastNames { get; set; }
        public string Token { get; set; }
    }
}
