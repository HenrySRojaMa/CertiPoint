using Application;
using CertiPoint.Middlewares;
using Infrastructure;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.Reflection;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.SaveToken = true;
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero,
            ValidateIssuer = false,
            ValidateAudience = false,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("SecurityKey")))
        };
    });

if (Environment.GetEnvironmentVariable("AddAuthorization") == "Y")
    builder.Services.AddAuthorization(options => { options.FallbackPolicy = new AuthorizationPolicyBuilder().RequireAuthenticatedUser().Build(); });

builder.Services.AddControllers(options =>
{
    if (Environment.GetEnvironmentVariable("AddExceptionLog") == "Y") options.Filters.Add<RequestResult>();
    options.SuppressImplicitRequiredAttributeForNonNullableReferenceTypes = true;
});

builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();

builder.Services.Scan(scan => scan
    .FromAssemblies(//Assembly.Load("Infrastructure"), Assembly.Load("Application")
    Assembly.GetAssembly(typeof(DataBase)),
    Assembly.GetAssembly(typeof(SystemBusiness))
    )
    .AddClasses()
    .AsImplementedInterfaces()
    .WithScopedLifetime());
//builder.Services.AddAutoMapper(typeof(InstitutionProfile).Assembly);
builder.Services.AddAutoMapper(typeof(SystemBusiness).Assembly);

builder.Services.AddCors(options => { 
    options.AddPolicy("AllowAllOrigins", policy => { policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod(); });
    //AllowCredentials to httpOnly cookies, can't use AllowAnyOrigin with it
    options.AddPolicy("AllowAngularApp", policy => { policy.WithOrigins(Environment.GetEnvironmentVariable("FrontEndHost")).AllowAnyHeader().AllowAnyMethod().AllowCredentials(); });

});

var app = builder.Build();

if (Environment.GetEnvironmentVariable("AddExceptionLog") == "Y") app.UseMiddleware<RequestLogger>();

//app.UseCors("AllowAllOrigins");
app.UseCors("AllowAngularApp");

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
