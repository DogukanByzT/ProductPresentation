using ProductPresentation.Infrastructure.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProductPresentation.Infrastructure.Repositories
{
    public class CategoryRepository : GenericRepository
    {
        public CategoryRepository(AppDbContext context) : base(context)
        {
        }
    }
}
