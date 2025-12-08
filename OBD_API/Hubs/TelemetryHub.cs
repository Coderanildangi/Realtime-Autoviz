using Microsoft.AspNetCore.SignalR;

namespace OBD_API.Hubs
{
    public class TelemetryHub : Hub
    {
        // This method can be called by a client if you needed two-way communication.
        // For this dashboard, we primarily use server-to-client push.
        public Task SendTelemetryMessage(string user, string message)
        {
            return Clients.All.SendAsync("ReceiveMessage", user, message);
        }
    }
}
