using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportsWorldAPI.Contexts;
using SportsWorldAPI.Models;

namespace SportsWorldAPI.Controllers;

[ApiController]
[Route("api/[controller]")]

public class FinanceController(SportsWorldContext _sportsWorldContext) : ControllerBase
{

    [HttpGet("{id}")]
    public async Task<ActionResult<Finance>> Get(int id)
    {
        try
        {
            Finance? finance = await _sportsWorldContext.Finances.FindAsync(id);

            if(finance != null)
            {
                return Ok(finance);
            }
            else
            {
                return NotFound();
            }
        }
        catch
        {
            return StatusCode(500, "Server side error when getting id");
        }
    }

    [HttpPut]
    public async Task<IActionResult> Put(Finance editedFinance)
    {
        try
        {
            _sportsWorldContext.Finances.Entry(editedFinance).State = EntityState.Modified;
            await _sportsWorldContext.SaveChangesAsync();
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Server side error when editing finances");
        }
    }
}