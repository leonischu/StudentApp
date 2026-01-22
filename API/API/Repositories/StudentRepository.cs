using API.Data;
using API.Models;
using Dapper;
using System.Data;

namespace API.Repositories
{
    public class StudentRepository : IStudentRepository
    {

        private readonly DapperContext _context;

        public StudentRepository(DapperContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Student>> GetAllAsync()
        {
            var sql = "SELECT * FROM Students";

            using var connection = _context.CreateConnection();
            return await connection.QueryAsync<Student>(sql);
        }

          public async Task<Student?> GetByIdAsync(int id)
        {
            var sql = "Select * FROM Students WHERE Id = @Id";
            using var connection = _context.CreateConnection();
            return await connection.QueryFirstOrDefaultAsync<Student>(sql, new { Id = id });

        }


        public async Task<int> CreateAsync(Student student)
        {
            var sql = @"
                INSERT INTO Students (Name, Address, PhoneNumber, Email)
                VALUES (@Name, @Address, @PhoneNumber, @Email);
               SELECT CAST(SCOPE_IDENTITY() AS INT);";
            using var connection = _context.CreateConnection();
            return await connection.ExecuteScalarAsync<int>(sql, student);
        }

        public async Task<bool> UpdateAsync(Student student)
        {
            var sql = @"
                UPDATE Students
                SET Name = @Name,
                    Address = @Address,
                    PhoneNumber = @PhoneNumber,
                    Email = @Email
                WHERE Id = @Id";
            using var connection = _context.CreateConnection();
            return await connection.ExecuteAsync(sql, student) > 0;
        }

        public async Task<bool>DeleteAsync(int id)
        {

            var sql = "DELETE FROM Students WHERE Id = @Id";
            using var connection = _context.CreateConnection();
            return await connection.ExecuteAsync(sql, new { Id = id }) > 0;

        }






    }
}
