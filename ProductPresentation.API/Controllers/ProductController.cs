using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Nest;
using ProductPresentation.Application.Abstract;
using ProductPresentation.Domain.Entities;

namespace ProductPresentation.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]

    public class ProductController : ControllerBase
    {
        private readonly IGenericRepository<Product> _repository;
        public ProductController(IGenericRepository<Product> productRepo)
        {
            _repository = productRepo;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Product>>> GetAllProducts()
        {
            var list = await _repository.GetAllAsync();
            return Ok(list);
        }

        [HttpPost]
        public async Task<ActionResult<Product>> CreateProduct(Product product)
        {
            if (product == null)
            {
                return BadRequest("Bulunamadı");
            }
            var value = await _repository.CreateAsync(product);
            return Ok(value);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var value = await _repository.DeleteAsync(id);
            if(value == null)
            {
                return NotFound();
            }
            return Ok();
        }

        [HttpGet("{id}")]

        public async Task<IActionResult> UpdateProduct(int id, Product product)
        {
            if(id != product.Id)
            {
                return BadRequest("ID'ler eşleştirilemedi");
            }
            var value = await _repository.UpdateAsync(product);

            if(value == null)
            {
                return NotFound();
            }
            return Ok(value);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> GetById(int id)
        {
            var product = _repository.GetByIdAsync(id);
            if(product == null)
            {
                return NotFound(); 
            }
            return Ok(product);
        }
    }
}
