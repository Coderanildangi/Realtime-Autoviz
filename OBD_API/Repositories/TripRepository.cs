using Microsoft.EntityFrameworkCore;
using OBD_API.Data;
using OBD_API.Models;

namespace OBD_API.Repositories
{
    public class TripRepository : ITripRepository
    {
        private readonly ApplicationDbContext _context;

        public TripRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<TripHistory>> GetRecentTripsAsync(int count)
        {
            // Simple mock data insertion for the prototype if the table is empty
            if (!_context.TripHistory.Any())
            {
                await SeedMockData();
            }

            return await _context.TripHistory
                                 .OrderByDescending(t => t.StartTime)
                                 .Take(count)
                                 .ToListAsync();
        }

        // Helper method to ensure the database has data for the chart
        private async Task SeedMockData()
        {
            _context.TripHistory.Add(new TripHistory { StartTime = DateTime.Now.AddDays(-3), EndTime = DateTime.Now.AddDays(-3).AddHours(1), DistanceKM = 50.5m, FuelConsumedLiters = 4.2m, AverageMPG = 12.0m, MaxSpeedKMH = 100, TotalFaults = 0, TripName = "Home-Office" });
            _context.TripHistory.Add(new TripHistory { StartTime = DateTime.Now.AddDays(-2), EndTime = DateTime.Now.AddDays(-2).AddHours(2), DistanceKM = 90.0m, FuelConsumedLiters = 7.5m, AverageMPG = 11.2m, MaxSpeedKMH = 120, TotalFaults = 1, TripName = "Weekend Getaway" });
            _context.TripHistory.Add(new TripHistory { StartTime = DateTime.Now.AddDays(-1), EndTime = DateTime.Now.AddDays(-1).AddHours(0.5), DistanceKM = 25.0m, FuelConsumedLiters = 2.0m, AverageMPG = 12.5m, MaxSpeedKMH = 80, TotalFaults = 0, TripName = "Grocery Run" });
            await _context.SaveChangesAsync();
        }
    }
}
