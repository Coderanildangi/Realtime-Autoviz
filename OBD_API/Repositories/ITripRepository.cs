using OBD_API.Models;

namespace OBD_API.Repositories
{
    public interface ITripRepository
    {
        Task<List<TripHistory>> GetRecentTripsAsync(int count);
    }
}
