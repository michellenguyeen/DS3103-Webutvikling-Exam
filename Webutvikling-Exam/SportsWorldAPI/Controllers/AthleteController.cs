using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportsWorldAPI.Contexts;
using SportsWorldAPI.Models;

namespace SportsWorldAPI.Controllers;

[ApiController]
[Route("api/[controller]")]

public class AthleteController(SportsWorldContext _sportsWorldContext) : ControllerBase
{

    [HttpGet]
    public async Task<ActionResult<List<Athlete>>> Get()
    {
        try
        {
            List<Athlete> athletes = await _sportsWorldContext.Athletes.ToListAsync();
            return Ok(athletes); 
        }
        catch
        {
            return StatusCode(500, "Server side error when getting athletes");
        }
    }

    [HttpPost]
    public async Task<ActionResult> Post(Athlete newAthlete)
    {
        try
        {
            _sportsWorldContext.Athletes.Add(newAthlete);
            await _sportsWorldContext.SaveChangesAsync();
            return Created();
        }
        catch
        {
            return StatusCode(500, "Server side error when adding athlete");
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Athlete>> Get(int id)
    {
        try
        {
            Athlete? athlete = await _sportsWorldContext.Athletes.FindAsync(id);

            if(athlete != null)
            {
                return Ok(athlete);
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

    [HttpGet]
    [Route("[action]/{name}")]
    public async Task<ActionResult<List<Athlete>>> GetByName(string name)
    {
        try
        {
            List<Athlete> athletes = await _sportsWorldContext.Athletes
            .Where(athlete => athlete.Name.ToLower().Contains(name.ToLower()))
                .ToListAsync();

            if(athletes.Count > 0)
            {
                return Ok(athletes);
            }
            else
            {
                return NotFound();
            }
        }
        catch
        {
            return StatusCode(500, "Server side error when getting name");
        }
    }

    [HttpPut]
    public async Task<IActionResult> Put(Athlete editedAthlete)
    {
        try
        {
            _sportsWorldContext.Athletes.Entry(editedAthlete).State = EntityState.Modified;
            await _sportsWorldContext.SaveChangesAsync();
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Server side error when editing athlete");
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Athlete(int id)
    {
        try
        {
            Athlete? athlete = await _sportsWorldContext.Athletes.FindAsync(id);

            if (athlete != null)
            {
                _sportsWorldContext.Athletes.Remove(athlete);
                await _sportsWorldContext.SaveChangesAsync();
                return NoContent();
            }
            else
            {
                return NotFound();
            }
        }
        catch
        {
            return StatusCode(500, "Server side error when deleting athlete");
        }
    }

}