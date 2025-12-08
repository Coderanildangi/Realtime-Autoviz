using Microsoft.EntityFrameworkCore;
using OBD_API.Models;

namespace OBD_API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<TripHistory> TripHistory { get; set; }
    }
}
