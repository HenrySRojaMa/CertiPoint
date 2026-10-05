using AutoMapper;
using EntitiesDomain.Entities;
using EntitiesDomain.Queries;
using EntitiesDomain.Responses;

namespace Application.DTOs
{
    public class InstitutionProfile : Profile
    {
        public InstitutionProfile()
        {
            CreateMap<Institution, GetInstitutionResponse>().AfterMap((src, dest) =>
            {
                var colors = (src.ColorPalette ?? "").Split('|');

                dest.MenuColor = GetColor(colors, 0);
                dest.BackgroundColor = GetColor(colors, 1);
                dest.InputColor = GetColor(colors, 2);
                dest.TextColor = GetColor(colors, 3);
                dest.OkButtonColor = GetColor(colors, 4);
                dest.CancelButtonColor = GetColor(colors, 5);
                dest.ColorPalette = null;
            });

            CreateMap<SetInstitutionRequest, Institution>().ForMember(dest => dest.ColorPalette, opt => opt.MapFrom(src =>
                string.Join("|", new[] {
                    src.MenuColor,
                    src.BackgroundColor,
                    src.InputColor,
                    src.TextColor,
                    src.OkButtonColor,
                    src.CancelButtonColor
                })
            ));
        }
        private string? GetColor(string[] colors, int index)
        {
            return (colors.Length > index) ? colors[index] : null;
        }
    }
}
