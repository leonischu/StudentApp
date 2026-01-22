using API.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TestController : ControllerBase
    {


        private readonly DapperContext _context;
        public TestController(DapperContext dapperContext)
        {

            _context = dapperContext;

        }


        [HttpGet("db")]
        public IActionResult TestDb()
        {
            using var connection = _context.CreateConnection();
            // connection.Open();
            return Ok("Database Connected Sucessfully!");
        }


    }
}
