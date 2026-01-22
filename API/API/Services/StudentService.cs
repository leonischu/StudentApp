using API.DTOs;
using API.Models;
using API.Repositories;
using AutoMapper;
using Microsoft.AspNetCore.Mvc.Infrastructure;

namespace API.Services
{
    public class StudentService : IStudentService
    {
        private readonly IStudentRepository _repo;
        private readonly IMapper _mapper;

        public StudentService(IStudentRepository repo,IMapper mapper)
        {

            _repo = repo;
            _mapper = mapper;
            
        }

        public async Task<IEnumerable<StudentReadDto>> GetAllAsync()
        {
            var students = await _repo.GetAllAsync();
            var data = _mapper.Map<IEnumerable<StudentReadDto>>(students);
            return data;
        }

        public async Task<StudentReadDto?> GetByIdAsync(int id)
        {
            var students = await _repo.GetByIdAsync(id);
            var data = _mapper.Map<StudentReadDto>(students);
            return data;
        }

        public async Task<int> CreateAsync(StudentCreateDto dto)
        {
            var students = _mapper.Map<Student>(dto); 
            return await _repo.CreateAsync(students);   

        }


        public async Task<bool> UpdateAsync(int id, StudentUpdateDto dto)
        {
            var student = _mapper.Map<Student>(dto);
            student.Id = id;
            return await _repo.UpdateAsync(student);
        }



        public async Task<bool> DeleteAsync(int id)
        {
            return await _repo.DeleteAsync(id);

        }




    }
    



}
