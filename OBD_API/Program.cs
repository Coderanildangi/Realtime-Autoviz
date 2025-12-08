using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.SqlServer; // Add this using directive
using OBD_API.Data;
using OBD_API.Hubs;
using OBD_API.Models;
using OBD_API.Repositories;
using Swashbuckle.AspNetCore.Swagger; // Add this using directive
using Swashbuckle.AspNetCore.SwaggerUI;  // Optional, for Swagger UI

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddSignalR();
builder.Services.AddControllers();
builder.Services.AddScoped<ITripRepository, TripRepository>();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var connectionString = "ConnectionString=\"Server=DESKTOP-9UFDCFP;Database=ObdIIDB;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=true;Integrated Security=True;\"";
// Configure EF Core with SQL Server
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString(connectionString)));

// Add Swagger services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// 2. Configure Middleware
// Enable Swagger UI only in Development environment
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Vehicle Telemetry API V1");
        c.RoutePrefix = "swagger"; // Access at /swagger
    });
}

app.UseCors();

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapHub<TelemetryHub>("/telemetryHub"); // SignalR Hub Mapping

// Start the Background Data Broadcaster (same as previous example)
var hubContext = app.Services.GetRequiredService<IHubContext<TelemetryHub>>();
Task.Run(() => StartDataBroadcasting(hubContext));

app.Run();

// --- Data Simulation Logic (Equivalent to the Node.js setInterval) ---
async Task StartDataBroadcasting(IHubContext<TelemetryHub> context)
{
    double lastRpm = 2500;

    while (true)
    {
        // 1. Simulate new real-time data (based on previous Node.js logic)
        var rpmChange = new Random().Next(-500, 500);
        lastRpm = Math.Clamp(lastRpm + rpmChange, 1000, 6500);

        var telemetry = new VehicleTelemetry
        {
            Rpm = lastRpm,
            VehicleSpeed = Math.Floor(lastRpm / 100) + new Random().Next(10, 20),
            CoolantTemp = 95 + new Random().NextDouble() * 10,
            ThrottlePosition = Math.Clamp(Math.Floor(lastRpm / 60), 0, 100),
            Torque = Math.Floor(lastRpm * 0.04) + 250,
            Horsepower = Math.Floor(lastRpm * 0.05) + 150,
            InstMpg = Math.Max(5, 50 - Math.Floor(lastRpm / 200)),
            FuelPressure = new Random().Next(40, 45) + new Random().NextDouble(),
            IgnitionTiming = new Random().Next(10, 40) + new Random().NextDouble()
        };

        // 2. Push the data to all connected clients
        await context.Clients.All.SendAsync("ReceiveTelemetry", telemetry);

        await Task.Delay(5000); // Wait 1 second before sending the next update
    }
}
