using API.DTOs;
using API.Models;
using AutoMapper;

namespace API.AutoMapper
{
    public class StudentProfile:Profile
    {
        public StudentProfile()
        {
            CreateMap<Student, StudentReadDto>().ReverseMap();
            CreateMap<StudentCreateDto, Student>().ReverseMap();
            CreateMap<StudentUpdateDto, Student>().ReverseMap();

        }
    }
}
