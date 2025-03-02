using ProductPresentation.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProductPresentation.Application.Abstract;

public interface IService<T> where T : class
{
    Task<IEnumerable<T>> GetAllAsync();
    Task<T> GetByIdAsync(int id);
    Task<T> CreateAsync();
    Task<T> UpdateAsync(T entity);
    Task<bool> DeleteAsync(int id);
}
