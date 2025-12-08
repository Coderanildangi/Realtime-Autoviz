using Microsoft.AspNetCore.Mvc;
using OBD_API.Models;
using OBD_API.Repositories;

namespace OBD_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TripsController : Controller
    {
        private readonly ITripRepository _repository;

        public TripsController(ITripRepository repository)
        {
            _repository = repository;
        }

        // GET: api/trips/recent
        [HttpGet("recent")]
        public async Task<ActionResult<IEnumerable<TripHistory>>> GetRecentTrips()
        {
            var trips = await _repository.GetRecentTripsAsync(10);
            return Ok(trips);
        }
    }
}
