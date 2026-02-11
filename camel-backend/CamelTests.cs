using Xunit;
using Microsoft.EntityFrameworkCore;

public class CamelTests
{
    private CamelDb GetDbContext()
    {
        var options = new DbContextOptionsBuilder<CamelDb>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;
        return new CamelDb(options);
    }

    [Fact]
    public async Task CreateCamel_SavesToDatabase()
    {
        var db = GetDbContext();
        var newCamel = new Camel { Name = "Test1", HumpCount = 2 };

        db.Camels.Add(newCamel);
        await db.SaveChangesAsync();

        Assert.Equal(1, await db.Camels.CountAsync());
    }
}