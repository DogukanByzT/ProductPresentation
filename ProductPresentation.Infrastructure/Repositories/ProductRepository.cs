using ProductPresentation.Infrastructure.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProductPresentation.Infrastructure.Repositories
{
    public class ProductRepository : GenericRepository
    {
        public ProductRepository(AppDbContext context) : base(context)
        {
        }
    }
}
