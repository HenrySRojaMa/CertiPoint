using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EntitiesDomain.Entities
{
    public class Institution
    {
        public int Id { get; set; }
        public string IdNumber { get; set; }
        public string BusinessName { get; set; }
        public string Ubication { get; set; }
        public int IdCatCountry { get; set; }
        public int IdCatState { get; set; }
        public int IdCatCity { get; set; }
        public string ContactNumber { get; set; }
        public string ContactEmail { get; set; }
        public DateTime? FormationDate { get; set; }
        public string Logo { get; set; }
        public string Iso { get; set; }
        public string ColorPalette { get; set; }
        public string Overview { get; set; }
    }
}
