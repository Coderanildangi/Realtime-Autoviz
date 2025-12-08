namespace OBD_API.Models
{
    public class VehicleTelemetry
    {
        // Note: C# properties are capitalized. SignalR often respects this,
        // but the React side must handle it (e.g., using 'Rpm' instead of 'rpm').
        public double Rpm { get; set; }
        public double VehicleSpeed { get; set; }
        public double CoolantTemp { get; set; }
        public double ThrottlePosition { get; set; }
        public double Torque { get; set; }
        public double Horsepower { get; set; }
        public double InstMpg { get; set; }
        public double FuelPressure { get; set; }
        public double IgnitionTiming { get; set; }
    }
}
