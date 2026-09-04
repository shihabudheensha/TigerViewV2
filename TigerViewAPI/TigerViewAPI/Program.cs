using FellowOakDicom;
using FellowOakDicom.Imaging;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;
using SharpGrip.FluentValidation.AutoValidation.Mvc.Extensions;
using TigerViewAPI.Common.Authentication;
using TigerViewAPI.Data;
using TigerViewAPI.Extensions;
using TigerViewAPI.Seeders;
using TigerViewAPI.Validators;
using TigerViewAPI.Validators.Common.TigerViewAPI.Validators.Common;

var builder = WebApplication.CreateBuilder(args);


// Framework Services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddHttpContextAccessor();

// Application Services
builder.Services.AddDatabase(builder.Configuration);
builder.Services.AddSeeders();
builder.Services.AddRepositories();
builder.Services.AddServices();
builder.Services.AddBackgroundServices();
builder.Services.AddAuthenticationServices(builder.Configuration);
builder.AddDicomConfiguration();

builder.Services.AddValidatorsFromAssemblyContaining<CreateUserRequestValidator>();
builder.Services.AddFluentValidationAutoValidation();

// Dicom Service
builder.Services.AddFellowOakDicom()
    .AddImageManager<ImageSharpImageManager>();

var app = builder.Build();

DicomSetupBuilder.UseServiceProvider(app.Services);

await app.SeedDatabaseAsync();

app.UseCors(opt =>
{
    opt.AllowAnyHeader()
    .AllowAnyMethod()
    .AllowCredentials()
    .WithOrigins("https://localhost:3000");
});

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseGlobalExceptionHandling();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
