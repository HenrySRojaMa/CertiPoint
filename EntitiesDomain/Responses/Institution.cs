using EntitiesDomain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EntitiesDomain.Responses
{
    public class GetInstitutionResponse : Institution
    {
        public string MenuColor { get; set; }
        public string BackgroundColor { get; set; }
        public string InputColor { get; set; }
        public string TextColor { get; set; }
        public string OkButtonColor { get; set; }
        public string CancelButtonColor { get; set; }
    }
}
