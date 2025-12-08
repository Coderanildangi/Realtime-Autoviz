namespace OBD_API.Models
{
    public class TripHistory
    {
        public int TripId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public decimal DistanceKM { get; set; }
        public decimal FuelConsumedLiters { get; set; }
        public decimal AverageMPG { get; set; }
        public int MaxSpeedKMH { get; set; }
        public int TotalFaults { get; set; }
        public string TripName { get; set; }
    }
}
