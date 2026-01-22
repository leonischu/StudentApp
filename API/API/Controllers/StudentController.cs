using API.DTOs;
using API.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly IStudentService _service;
        public StudentController(IStudentService service)
        {

            _service = service;

        }



        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var response = await _service.GetAllAsync();
            return Ok(response);

        }

        [HttpGet("{id}")]

        public async Task<IActionResult>GetById(int id)
        {
            var response = await _service.GetByIdAsync(id);
            return Ok(response);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] StudentCreateDto dto)
        {
            var id = await _service.CreateAsync(dto);
            return Ok(id);  
        }
        [HttpDelete("{id}")]

        public async Task<IActionResult>Delete(int id)
        {
            var response = await _service.DeleteAsync(id);
            return Ok(response);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, StudentUpdateDto dto)
            => await _service.UpdateAsync(id, dto) ? NoContent() : NotFound();



    }
}
