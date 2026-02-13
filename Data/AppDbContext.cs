using mcp_container_architecture.Models;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;


namespace mcp_container_architecture.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users => Set<User>();
    }
}

