using Microsoft.AspNetCore.Http.Features;
using Microsoft.EntityFrameworkCore;
using TigerViewAPI.Common.Dicom;
using TigerViewAPI.Data;
using TigerViewAPI.Repositories;
using TigerViewAPI.Repositories.Interfaces;
using TigerViewAPI.Seeders;
using TigerViewAPI.Services;
using TigerViewAPI.Services.Background;
using TigerViewAPI.Services.Interfaces;

namespace TigerViewAPI.Extensions
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddDatabase(this IServiceCollection services,IConfiguration configuration)
        {
            var connectionString = configuration.GetConnectionString("TigerView");
           
            services.AddDbContext<ApplicationDbContext>(options =>
            {
                options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString));
            });

            return services;
        }
        public static IServiceCollection AddSeeders(this IServiceCollection services)
        {
            services.AddScoped<DatabaseSeeder>();
            return services;
        }

        public static IServiceCollection AddDicomConfiguration(this IServiceCollection services,
           IConfiguration configuration)
        {
            services.Configure<DicomStorageOptions>(configuration.GetSection("DicomStorage"));

            var maxRequestSize = configuration.GetValue<long>("DicomStorage:MaxRequestSize");

            services.Configure<FormOptions>(options =>
            {
                options.MultipartBodyLengthLimit = maxRequestSize;
            });

            return services;
        }
        public static WebApplicationBuilder AddDicomConfiguration(this WebApplicationBuilder builder)
        {
            var configuration = builder.Configuration;

            builder.Services.Configure<DicomStorageOptions>(
                configuration.GetSection("DicomStorage"));

            var maxRequestSize = configuration.GetValue<long>(
                "DicomStorage:MaxRequestSize");

            builder.Services.Configure<FormOptions>(options =>
            {
                options.MultipartBodyLengthLimit = maxRequestSize;
            });

            builder.WebHost.ConfigureKestrel(options =>
            {
                options.Limits.MaxRequestBodySize = maxRequestSize;
            });

            return builder;
        }
        public static IServiceCollection AddRepositories(this IServiceCollection services)
        {
            services.AddScoped<IRefreshTokenRepository, RefreshTokenRepository>();
            services.AddScoped<IUserRepository, UserRepository>();
            services.AddScoped<IPatientRepository, PatientRepository>();
            services.AddScoped<IDicomRepository, DicomRepository>();
            return services;
        }
        public static IServiceCollection AddServices(this IServiceCollection services)
        {
            services.AddScoped<IRefreshTokenService, RefreshTokenService>();
            services.AddScoped<IAuthService, AuthService>();
            services.AddScoped<ICurrentUserService, CurrentUserService>();
            services.AddScoped<IUserService, UserService>();
            services.AddScoped<IPatientService, PatientService>();
            services.AddScoped<IDicomService, DicomService>();
            services.AddScoped<IDicomParserService, DicomParserService>();
            services.AddScoped<IDicomStorageService, DicomStorageService>();
            services.AddScoped<IDicomThumbnailService,DicomThumbnailService>();
            services.AddScoped<IDicomPacsService, DicomPacsService>();
            services.AddScoped<IDicomPacsJobRepository, DicomPacsJobRepository>();
            services.AddScoped<IPacsServerConfigRepository,PacsServerConfigRepository>();
            return services;
        }
        public static IServiceCollection AddBackgroundServices(this IServiceCollection services)
        {
           services.AddHostedService<PacsBackgroundService>();

            return services;
        }

    }
}
