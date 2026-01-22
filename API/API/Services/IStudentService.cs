using API.DTOs;

namespace API.Services
{
    public interface IStudentService
    {
        Task<IEnumerable<StudentReadDto>> GetAllAsync();
        Task<StudentReadDto?> GetByIdAsync(int id);
        Task<int> CreateAsync(StudentCreateDto dto);
        Task<bool> UpdateAsync(int id, StudentUpdateDto dto);
        Task<bool> DeleteAsync(int id);




    }
}
