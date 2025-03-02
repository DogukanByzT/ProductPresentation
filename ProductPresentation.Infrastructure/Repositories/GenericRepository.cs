using AutoMapper.Configuration.Annotations;
using Microsoft.EntityFrameworkCore;
using ProductPresentation.Application.Abstract;
using ProductPresentation.Domain.Entities;
using ProductPresentation.Infrastructure.Data;

namespace ProductPresentation.Infrastructure.Repositories;

public class GenericRepository : IGenericRepository<Product>
{
    private readonly AppDbContext _context;
    public GenericRepository(AppDbContext context)
    {
     _context = context;
        
    }

    public async Task<Product> CreateAsync(Product entity)
    {
        await _context.AddAsync<Product>(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var value = await _context.Products.FindAsync(id);
        if(value == null)
        {
            return false;
        }
        _context.Remove(id);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<Product>> GetAllAsync()
    {
        var value = await _context.Products.ToListAsync();
        return value;
    }

    public async Task<Product> GetByIdAsync(int id)
    {
        var value = await _context.Products.FirstOrDefaultAsync(x=> x.Id == id);
        return value;
    }

    public async Task<Product> UpdateAsync(Product entity)
    {
        _context.Update(entity);
        await _context.SaveChangesAsync();
        return entity;
    }
}
