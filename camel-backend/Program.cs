using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Camels") ?? "Data Source=camels.db";
builder.Services.AddDbContext<CamelDb>(opt => opt.UseSqlite(connectionString));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
/* for testing with the frontend */
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAngular", policy => {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();
app.UseCors("AllowAngular");
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<CamelDb>();
    db.Database.EnsureCreated();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "v1");
    });
}
var camelsApi = app.MapGroup("/api/camels");
camelsApi.MapPost("/", async (Camel camel, CamelDb db) =>
{
    if (camel.HumpCount < 1 || camel.HumpCount > 2)
        return Results.BadRequest("HumpCount must be 1 or 2.");

    db.Camels.Add(camel);
    await db.SaveChangesAsync();
    return Results.Created($"/camels/{camel.Id}", camel);
})
.WithName("CreateCamel");

camelsApi.MapGet("/", async (CamelDb db) => 
    await db.Camels.ToListAsync())
.WithName("GetAllCamels");

camelsApi.MapGet("/{id}", async (int id, CamelDb db) =>
    await db.Camels.FindAsync(id) is Camel camel 
        ? Results.Ok(camel) 
        : Results.NotFound())
.WithName("GetCamelById");

camelsApi.MapPut("/{id}", async (int id, Camel inputCamel, CamelDb db) =>
{
    var camel = await db.Camels.FindAsync(id);
    if (camel is null) return Results.NotFound();

    camel.Name = inputCamel.Name;
    camel.Color = inputCamel.Color;
    camel.HumpCount = inputCamel.HumpCount;
    camel.LastFed = inputCamel.LastFed;

    await db.SaveChangesAsync();
    return Results.NoContent();
})
.WithName("UpdateCamel");

camelsApi.MapDelete("/{id}", async (int id, CamelDb db) =>
{
    if (await db.Camels.FindAsync(id) is Camel camel)
    {
        db.Camels.Remove(camel);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }
    return Results.NotFound();
})
.WithName("DeleteCamel");

app.Run();